export type TicketComment = {
  id: string;
  author: string;
  body: string;
  internal: boolean;
  createdMs: number | null;
};

export type CommentNextStep = {
  author: string;
  quote: string;
  step: string;
  internal: boolean;
};

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE = /(?:\+\d{1,3}[\s.-])?(?:\(?\d{3}\)?[\s.-])\d{3}[\s.-]\d{4}\b/g;
const NEXT_STEP = /could we|can we|please|let'?s|we should|need to|request|connect to troubleshoot|troubleshoot/i;

function redact(value: string): string {
  return value.replace(EMAIL, "[redacted]").replace(PHONE, "[redacted]").replace(/\s+/g, " ").trim();
}

export function plainComment(value: string): string {
  return redact(
    value
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/p>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  );
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function commentList(payload: unknown): unknown[] {
  const root = asRecord(payload);
  if (!root) return [];
  if (Array.isArray(root.comments)) return root.comments;
  if (root.data) return commentList(root.data);
  if (root.structuredContent) return commentList(root.structuredContent);
  return [];
}

function authorName(comment: Record<string, unknown>): string {
  const author = asRecord(comment.author);
  const name = typeof author?.displayName === "string" ? author.displayName : "";
  const safe = redact(name);
  return safe && !safe.includes("[redacted]") ? safe : "A commenter";
}

function commentCreatedMs(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const parsed = Date.parse(value.trim().replace(/([+-]\d{2})(\d{2})$/, "$1:$2"));
  return Number.isFinite(parsed) ? parsed : null;
}

function commentId(comment: Record<string, unknown>, author: string, body: string, createdMs: number | null): string {
  if (typeof comment.id === "string" && comment.id.trim()) return comment.id.trim();
  if (typeof comment.id === "number" && Number.isFinite(comment.id)) return String(comment.id);
  let hash = 2166136261;
  const text = `${createdMs ?? ""}|${author}|${body}`;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `h:${(hash >>> 0).toString(16)}`;
}

export function parseTicketComments(payload: unknown): TicketComment[] {
  const comments: TicketComment[] = [];
  for (const item of commentList(payload)) {
    const comment = asRecord(item);
    if (!comment) continue;
    const body = plainComment(typeof comment.body === "string" ? comment.body : "");
    if (!body || body === "[redacted]") continue;
    const visibility = comment.visibility;
    const internal = comment.jsdPublic === false || (visibility !== undefined && visibility !== null);
    const author = authorName(comment);
    const createdMs = commentCreatedMs(comment.created);
    comments.push({
      id: commentId(comment, author, body, createdMs),
      author,
      body,
      internal,
      createdMs,
    });
  }
  return comments;
}

export function commentPageDone(payload: unknown): boolean {
  const root = asRecord(payload);
  const data = root && asRecord(root.data);
  const source = data ?? root;
  return source?.isLast === true;
}

function statedStep(quote: string): string {
  if (/connect to troubleshoot/i.test(quote)) return "connect to troubleshoot";
  return quote.replace(/[.?!]+$/, "");
}

export function latestNextStep(comments: TicketComment[]): CommentNextStep | null {
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const comment = comments[index];
    if (!NEXT_STEP.test(comment.body)) continue;
    const quote = comment.body.replace(/[.?!]+$/, "");
    return { author: comment.author, quote, step: statedStep(quote), internal: comment.internal };
  }
  return null;
}

export function commentSection(comments: TicketComment[]): string {
  if (comments.length === 0) return "No comments on this ticket.";
  const shown = comments.slice(-3);
  const lines = shown.map((comment) => {
    const label = comment.internal ? "Internal comment" : comment.author;
    return `${label}: ${comment.body}`;
  });
  const next = latestNextStep(comments);
  if (next) {
    const where = next.internal ? "An internal comment states the next step" : "This comment states the next step";
    lines.push(`${where}: ${next.step}. It does not state a confirmed fix.`);
  } else {
    lines.push("No comment states a next step.");
  }
  return lines.join("\n");
}
