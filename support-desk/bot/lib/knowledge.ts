import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  commentSection,
  latestNextStep,
  type CommentNextStep,
  type TicketComment,
} from "./ticket-comments.js";

export type ReliedOnItem = {
  issueKeys: string[];
  excerpt: string;
  fixUnconfirmed: boolean;
};

export type DraftReplyResult = {
  retailer: string | null;
  product: string;
  page: string | null;
  symptom: string;
  issueKeys: string[];
  fixUnconfirmed: boolean;
  matchedSection: "fixes" | "repeated" | "none";
  candidates: string[];
  draftReply: string;
  reliedOn: ReliedOnItem[];
};

const STOP = new Set([
  "a", "an", "the", "and", "or", "to", "of", "for", "in", "on", "at", "with",
  "from", "by", "is", "are", "was", "were", "be", "it", "this", "that", "as",
  "if", "not", "but", "then", "its", "into", "over", "after", "before", "only",
  "no", "nor", "so", "than", "too", "very", "can", "had", "has", "have", "been",
  "their", "there", "when", "what", "which", "who", "how", "out", "up", "do",
  "did", "does", "our", "your", "they", "them", "also", "than",
]);

const GENERIC = new Set([
  "issue", "problem", "ticket", "error", "help", "broken", "fail", "failed",
  "failure", "working", "work", "device", "store", "support", "retailer",
  "customer", "please", "need", "needs", "request",
]);

const UNCONFIRMED =
  /unconfirmed|no fix is written|no written fix|steps are not written|steps not written|fix not written|no comment was stored|not an automation source/i;

const KEY = /\b[A-Z][A-Z0-9]{1,9}-\d+\b/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE = /(?:\+\d{1,3}[\s.-])?(?:\(?\d{3}\)?[\s.-])\d{3}[\s.-]\d{4}\b/g;

type Page = {
  file: string;
  title: string;
  aliases: string[];
  body: string;
};

type ScoredBullet = {
  index: number;
  text: string;
  hits: number;
};

function norm(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function stem(token: string): string {
  if (token.length > 4 && token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.length > 4 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function contentTokens(value: string): string[] {
  const tokens = norm(value)
    .split(" ")
    .filter((token) => token.length > 2 && !STOP.has(token))
    .map(stem);
  return [...new Set(tokens)];
}

function redact(value: string): string {
  return value.replace(EMAIL, "[redacted]").replace(PHONE, "[redacted]").replace(/[ \t]+/g, " ").trim();
}

function cleanExcerpt(raw: string): string {
  const text = raw
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[-*]\s+/, "")
    .replace(/^\d+\.\s+/, "")
    .replace(/\[([A-Z][A-Z0-9]{1,9}-\d+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
  return redact(text);
}

function keysIn(text: string): string[] {
  return [...new Set(text.match(KEY) ?? [])];
}

function aliasVariants(label: string): string[] {
  const trimmed = label.trim();
  const withoutParen = trimmed.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const variants = [trimmed, withoutParen].filter((value) => {
    const normalized = norm(value);
    return normalized.length >= 2 && normalized !== "empty";
  });
  return [...new Set(variants)];
}

function aliasScore(query: string, alias: string): number {
  const q = norm(query);
  const a = norm(alias);
  if (q.length < 2 || a.length < 2) return 0;
  if (q === a) return 1000;
  if (q.replace(/ /g, "").length >= 3 && q.replace(/ /g, "") === a.replace(/ /g, "")) return 950;
  const qt = q.split(" ");
  const at = a.split(" ");
  if (!qt.every((token) => at.includes(token))) return 0;
  const extra = at.filter((token) => !qt.includes(token)).length;
  if (extra === 0) return 1000;
  if (extra > 2) return 0;
  return 500 - extra * 100;
}

function findKnowledgeRoot(): string {
  const starts = [process.env.SUPPORT_DESK_KNOWLEDGE_ROOT, process.cwd(), path.dirname(fileURLToPath(import.meta.url))]
    .filter((value): value is string => Boolean(value));
  const seen = new Set<string>();
  for (const start of starts) {
    let dir = path.resolve(start);
    for (let depth = 0; depth < 8; depth += 1) {
      if (seen.has(dir)) break;
      seen.add(dir);
      if (fs.existsSync(path.join(dir, "mishipay-knowledge.md")) && fs.existsSync(path.join(dir, "retailers"))) {
        return dir;
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  throw new Error("knowledge root not found");
}

function readmeAliases(root: string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const readmePath = path.join(root, "README.md");
  if (!fs.existsSync(readmePath)) return map;
  const readme = fs.readFileSync(readmePath, "utf8");
  const row = /^\| (.+?) \| [^|\n]* \| [^|\n]* \| \[[^\]]+\]\(retailers\/([^)\s]+)\) \|$/gm;
  for (const match of readme.matchAll(row)) {
    const file = match[2].trim();
    const labels = map.get(file) ?? [];
    labels.push(...aliasVariants(match[1]));
    map.set(file, labels);
  }
  return map;
}

function loadPages(root: string): Page[] {
  const aliases = readmeAliases(root);
  const dir = path.join(root, "retailers");
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => {
      const body = fs.readFileSync(path.join(dir, name), "utf8");
      const title = body.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? name.replace(/\.md$/, "");
      const organization = body.match(/^Jira organization:\s+`([^`]+)`/m)?.[1]?.trim() ?? "";
      const slug = name.replace(/\.md$/, "").replace(/-/g, " ");
      const pageAliases = [
        ...aliasVariants(title),
        ...aliasVariants(organization),
        ...aliasVariants(slug),
        ...(aliases.get(name) ?? []),
      ];
      return {
        file: `retailers/${name}`,
        title,
        aliases: [...new Set(pageAliases)],
        body,
      };
    });
}

function matchRetailer(pages: Page[], query: string): { status: "one"; page: Page } | { status: "none" } | { status: "many"; pages: Page[] } {
  const ranked = pages
    .map((page) => ({
      page,
      score: page.aliases.reduce((best, alias) => Math.max(best, aliasScore(query, alias)), 0),
    }))
    .filter((row) => row.score >= 300)
    .sort((a, b) => b.score - a.score || a.page.file.localeCompare(b.page.file));
  if (ranked.length === 0) return { status: "none" };
  const exact = ranked.filter((row) => row.score >= 950);
  const top = ranked[0].score;
  const pool = exact.length > 0 ? exact : ranked.filter((row) => top - row.score <= 50);
  const unique = [...new Map(pool.map((row) => [row.page.file, row.page])).values()];
  if (unique.length > 1) return { status: "many", pages: unique };
  return { status: "one", page: unique[0] };
}

function sectionBody(markdown: string, prefix: string): string {
  const chunks = markdown.split(/^## /m).slice(1);
  const bodies: string[] = [];
  for (const chunk of chunks) {
    const breakAt = chunk.indexOf("\n");
    const title = (breakAt === -1 ? chunk : chunk.slice(0, breakAt)).trim().toLowerCase();
    if (!title.startsWith(prefix)) continue;
    bodies.push(breakAt === -1 ? "" : chunk.slice(breakAt + 1));
  }
  return bodies.join("\n");
}

function bullets(section: string): string[] {
  return section
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => /^(- |\d+\.\s)/.test(line));
}

function symptomTokens(symptom: string): string[] {
  const withoutRedacted = symptom.replace(/\[redacted\]/gi, " ");
  return contentTokens(withoutRedacted).filter((token) => !GENERIC.has(token) && token !== "redacted");
}

function tokenHits(tokens: string[], text: string): number {
  const hay = new Set(contentTokens(text));
  return tokens.filter((token) => hay.has(token)).length;
}

function covers(hits: number, total: number): boolean {
  return total > 0 && hits * 10 >= total * 6;
}

function pickBullets(lines: string[], tokens: string[], limit: number): ScoredBullet[] {
  const total = tokens.length;
  const scored = lines.map((text, index) => ({ index, text, hits: tokenHits(tokens, text) }));
  const bestHits = scored.reduce((max, item) => Math.max(max, item.hits), 0);
  if (!covers(bestHits, total)) return [];
  const minHits = bestHits >= 4 ? bestHits - 1 : bestHits;
  return scored
    .filter((item) => item.hits >= minHits && (covers(item.hits, total) || bestHits >= 4))
    .sort((a, b) => a.index - b.index)
    .slice(0, limit);
}

function withoutKeyParens(excerpt: string, keys: string[]): string {
  let text = excerpt;
  for (const key of keys) text = text.replaceAll(`(${key})`, "");
  return text.replace(/\s{2,}/g, " ").replace(/\s+([:,.])/g, "$1").trim();
}

function toReliedOn(items: ScoredBullet[], forceUnconfirmed: boolean): ReliedOnItem[] {
  return items.map((item) => {
    const issueKeys = keysIn(item.text);
    const excerpt = withoutKeyParens(cleanExcerpt(item.text), issueKeys);
    return {
      issueKeys,
      excerpt,
      fixUnconfirmed: forceUnconfirmed || UNCONFIRMED.test(excerpt),
    };
  });
}

function uniqueKeys(items: ReliedOnItem[]): string[] {
  const keys: string[] = [];
  for (const item of items) {
    for (const key of item.issueKeys) {
      if (!keys.includes(key)) keys.push(key);
    }
  }
  return keys;
}

function baseResult(symptom: string, draftReply: string, extra: Partial<DraftReplyResult> = {}): DraftReplyResult {
  return {
    retailer: null,
    product: "Not stated on the page",
    page: null,
    symptom,
    issueKeys: [],
    fixUnconfirmed: true,
    matchedSection: "none",
    candidates: [],
    draftReply,
    reliedOn: [],
    ...extra,
  };
}

const PRODUCT_GENERIC = new Set(["payment", "payments", "card", "terminal", "issue", "product"]);

function productNames(body: string): string[] {
  const names: string[] = [];
  for (const line of sectionBody(body, "product").split("\n")) {
    const trimmed = line.trim();
    const table = trimmed.match(/^\|\s*([^|]+?)\s*\|/);
    if (table) {
      const cell = table[1].trim();
      if (!cell || /^issue category$/i.test(cell) || /^-+$/.test(cell.replace(/[:| ]/g, ""))) continue;
      names.push(cell);
      continue;
    }
    const bullet = trimmed.match(/^[-*]\s+([^:]{2,80})/);
    if (!bullet) continue;
    const name = bullet[1].replace(/\*\*/g, "").trim();
    if (name && !/^not set$/i.test(name)) names.push(name);
  }
  return [...new Set(names)];
}

export function productForSymptom(body: string, symptom: string): string {
  const symptomNorm = norm(symptom);
  const symptomTokens = new Set(contentTokens(symptom));
  const matched = productNames(body).filter((name) => {
    const label = norm(name);
    if (label.length >= 3 && symptomNorm.includes(label)) return true;
    const tokens = contentTokens(name).filter((token) => !PRODUCT_GENERIC.has(token));
    return tokens.length > 0 && tokens.every((token) => symptomTokens.has(token));
  });
  return matched.length > 0 ? matched.join(", ") : "Not stated on the page";
}

function customerDraft(
  symptom: string,
  fixUnconfirmed: boolean,
  reliedOn: ReliedOnItem[],
  nextStep: CommentNextStep | null,
): string {
  const reported = `Hello, thank you for reporting this: ${symptom.replace(/[.]+$/, "")}.`;
  const step =
    nextStep && !nextStep.internal
      ? ` The next step written in the ticket comment is: ${nextStep.step}.`
      : "";
  if (fixUnconfirmed) {
    return `${reported} We do not have a confirmed fix, so this reply does not include repair steps.${step}`;
  }
  const written = reliedOn.find((item) => !item.fixUnconfirmed);
  if (!written) {
    return `${reported} We do not have a confirmed fix, so this reply does not include repair steps.${step}`;
  }
  return `${reported} The note we can repeat is: ${written.excerpt}${step}`;
}

function actionSentence(excerpt: string): string {
  const sentences = excerpt
    .split(/(?<=\.)\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
  const action = /asked|restart|reseat|reship|updated|forwarded|close the|click/i;
  const chosen = sentences.find((sentence) => action.test(sentence)) ?? sentences[0] ?? excerpt;
  const clause = chosen
    .split(":")
    .map((part) => part.trim())
    .find((part) => action.test(part));
  return (clause ?? chosen).replace(/[.]+$/, "");
}

function checkFirst(reliedOn: ReliedOnItem[], warning: string | null, nextStep: CommentNextStep | null): string {
  const fromComment = nextStep
    ? `${nextStep.author}'s comment states the next step: ${nextStep.step}. `
    : "";
  if (reliedOn.length === 0) {
    return `${fromComment}The page does not state a check for this symptom.`.trim();
  }
  const action = /asked|restart|reseat|reship|updated|forwarded|close the|click/i;
  const source = reliedOn.find((item) => action.test(item.excerpt)) ?? reliedOn[0];
  const keys = source.issueKeys.length > 0 ? `${source.issueKeys.join(", ")}: ` : "";
  const confirmed = source.fixUnconfirmed ? " The page does not confirm this as the fix." : "";
  const closed = warning ? ` ${warning}` : "";
  const lead = reliedOn.every((item) => item.fixUnconfirmed)
    ? "No confirmed check is written on the page. "
    : "";
  return `${fromComment}${lead}${keys}${actionSentence(source.excerpt)}.${confirmed}${closed}`.replace(/\.\./g, ".");
}

function buildDraft(args: {
  retailer: string;
  product: string;
  symptom: string;
  reliedOn: ReliedOnItem[];
  matchedSection: "fixes" | "repeated" | "none";
  warning: string | null;
  comments: TicketComment[] | undefined;
}): string {
  const issueKeys = uniqueKeys(args.reliedOn);
  const fixUnconfirmed = args.reliedOn.length === 0 || args.reliedOn.every((item) => item.fixUnconfirmed);
  const nextStep = args.comments ? latestNextStep(args.comments) : null;
  const lines = [
    `Retailer: ${args.retailer}`,
    `Product: ${args.product}`,
    `Symptom: ${args.symptom}`,
    `Fix unconfirmed: ${fixUnconfirmed ? "yes" : "no"}`,
    "",
    "Cited issues:",
    issueKeys.length > 0 ? issueKeys.join(", ") : "none",
    "",
  ];
  if (args.comments) {
    lines.push("Ticket comments:", commentSection(args.comments), "");
  }
  lines.push(
    "Draft:",
    customerDraft(args.symptom, fixUnconfirmed, args.reliedOn, nextStep),
    "",
    "What to check first:",
    checkFirst(args.reliedOn, args.warning, nextStep),
  );
  if (args.matchedSection === "repeated") {
    lines.push("These issue keys are examples from the page, not a remedy.");
  }
  if (args.reliedOn.some((item) => /not an automation source/i.test(item.excerpt))) {
    lines.push("The page says this is not an automation source. No steps are included.");
  }
  return lines.join("\n");
}

export function draftFromKnowledge(
  retailer: string,
  symptom: string,
  comments?: TicketComment[],
): DraftReplyResult {
  const safeSymptom = redact(symptom);
  const safeRetailer = redact(retailer);
  let root: string;
  try {
    root = findKnowledgeRoot();
  } catch {
    return baseResult(
      safeSymptom,
      "The retailer pages are not available from this run. The fix is unconfirmed. This draft does not invent a fix.",
    );
  }

  const specificTokens = symptomTokens(safeSymptom);
  if (specificTokens.length === 0) {
    return baseResult(
      safeSymptom,
      "The request did not include a symptom this draft can match. The fix is unconfirmed. This draft does not invent a fix and does not include customer personal data.",
    );
  }

  const matched = matchRetailer(loadPages(root), safeRetailer);
  if (matched.status === "none") {
    return baseResult(
      safeSymptom,
      `No retailer page matches "${safeRetailer}". The fix is unconfirmed. This draft does not invent a fix.`,
    );
  }
  if (matched.status === "many") {
    const candidates = matched.pages.map((page) => page.file);
    const listed = matched.pages.map((page) => `- ${page.title} (${page.file})`).join("\n");
    return baseResult(
      safeSymptom,
      `More than one retailer page matches "${safeRetailer}". Name one retailer. This draft does not invent a fix.\n${listed}`,
      { candidates },
    );
  }

  const page = matched.page;
  const tokens = symptomTokens(safeSymptom);
  const fixesBody = sectionBody(page.body, "fixes written");
  const repeatedBody = sectionBody(page.body, "repeated issues");
  const fixMatches = pickBullets(bullets(fixesBody), tokens, 6);
  const usedFixes = fixMatches.length > 0;
  const chosen = usedFixes ? fixMatches : pickBullets(bullets(repeatedBody), tokens, 3);
  const matchedSection = usedFixes ? "fixes" : chosen.length > 0 ? "repeated" : "none";
  const reliedOn = toReliedOn(chosen, matchedSection === "repeated");
  const warning = /do not treat a closed status as the remedy/i.test(fixesBody)
    ? "The page says: Do not treat a closed status as the remedy."
    : null;
  const product = productForSymptom(page.body, safeSymptom);
  const fixUnconfirmed = reliedOn.length === 0 || reliedOn.every((item) => item.fixUnconfirmed);
  const draftReply = buildDraft({
    retailer: page.title,
    product,
    symptom: safeSymptom,
    reliedOn,
    matchedSection,
    warning,
    comments,
  });
  return {
    retailer: page.title,
    product,
    page: page.file,
    symptom: safeSymptom,
    issueKeys: uniqueKeys(reliedOn),
    fixUnconfirmed,
    matchedSection,
    candidates: [],
    draftReply,
    reliedOn,
  };
}

export function pageCheck(retailer: string, symptom: string): string {
  const draft = draftFromKnowledge(retailer, symptom);
  const marker = "What to check first:\n";
  const index = draft.draftReply.indexOf(marker);
  return index >= 0 ? draft.draftReply.slice(index + marker.length).trim() : draft.draftReply;
}
