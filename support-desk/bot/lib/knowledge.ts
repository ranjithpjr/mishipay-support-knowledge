import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type ReliedOnItem = {
  issueKeys: string[];
  excerpt: string;
  fixUnconfirmed: boolean;
};

export type DraftReplyResult = {
  retailer: string | null;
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

function buildDraft(args: {
  retailer: string;
  page: string;
  symptom: string;
  reliedOn: ReliedOnItem[];
  matchedSection: "fixes" | "repeated" | "none";
  warning: string | null;
}): string {
  const issueKeys = uniqueKeys(args.reliedOn);
  const allUnconfirmed = args.reliedOn.length === 0 || args.reliedOn.every((item) => item.fixUnconfirmed);
  const notAutomationSource = args.reliedOn.some((item) => /not an automation source/i.test(item.excerpt));
  const lines = [
    `Draft reply for ${args.retailer}.`,
    `Symptom: ${args.symptom}.`,
    `Source: ${args.page}. This draft uses only that page.`,
    "",
  ];
  if (args.matchedSection === "none" || args.reliedOn.length === 0) {
    lines.push("No written fix on this page matches this symptom. The fix is unconfirmed. This draft does not invent a fix.");
  } else if (args.matchedSection === "repeated") {
    lines.push("The page lists repeated tickets for this symptom and does not record a written fix for it. The fix is unconfirmed. This draft does not invent a fix. The issue keys below are examples from those summaries, not a remedy.");
  } else if (allUnconfirmed) {
    lines.push("The fix is unconfirmed. This draft does not invent a fix.");
  } else if (args.reliedOn.some((item) => item.fixUnconfirmed)) {
    lines.push("Part of what the page records is unconfirmed. This draft does not invent a fix, and it does not treat an unconfirmed note as the remedy.");
  } else {
    lines.push("The page records a written fix. This draft does not add steps the page does not state.");
  }
  if (notAutomationSource) {
    lines.push("The page says this is not an automation source. No steps are included.");
  }
  if (args.reliedOn.length > 0) {
    lines.push("", "What the page records:");
    for (const item of args.reliedOn) {
      const keys = item.issueKeys.length > 0 ? item.issueKeys.join(", ") : "no issue key";
      const flag = item.fixUnconfirmed ? " Unconfirmed on the page." : "";
      lines.push(`- ${keys}: ${item.excerpt}${flag}`);
    }
  }
  if (args.warning && args.matchedSection === "fixes") {
    lines.push("", args.warning);
  }
  lines.push("", `Issue keys this draft relied on: ${issueKeys.length > 0 ? issueKeys.join(", ") : "none"}.`);
  if (issueKeys.length > 0) {
    lines.push("Open those issues before treating a fix as known. This draft did not call Jira, post a comment, or send email.");
  } else {
    lines.push("This draft did not call Jira, post a comment, or send email.");
  }
  return lines.join("\n");
}

export function draftFromKnowledge(retailer: string, symptom: string): DraftReplyResult {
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
  const draftReply = buildDraft({
    retailer: page.title,
    page: page.file,
    symptom: safeSymptom,
    reliedOn,
    matchedSection,
    warning,
  });
  return {
    retailer: page.title,
    page: page.file,
    symptom: safeSymptom,
    issueKeys: uniqueKeys(reliedOn),
    fixUnconfirmed: reliedOn.length === 0 || reliedOn.every((item) => item.fixUnconfirmed),
    matchedSection,
    candidates: [],
    draftReply,
    reliedOn,
  };
}
