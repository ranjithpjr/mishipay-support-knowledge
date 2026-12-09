import { mcpPayload } from "./jira-comments.js";

const SITE = "mishipay.atlassian.net";
const QUIET_FIELDS = new Set([
  "description",
  "environment",
  "comment",
  "attachment",
  "rank",
  "watches",
  "worklog",
  "lastviewed",
  "thumbnail",
  "timeoriginalestimate",
  "timeestimate",
  "timespent",
  "aggregatetimeoriginalestimate",
  "aggregatetimeestimate",
  "aggregatetimespent",
]);

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE = /(?:\+\d{1,3}[\s.-])?(?:\(?\d{3}\)?[\s.-])\d{3}[\s.-]\d{4}\b/g;

type McpResult = {
  content: Array<{ type: string; text?: string }>;
  isError?: boolean;
  structuredContent?: Record<string, unknown>;
};

export type FieldChange = {
  key: string;
  createdMs: number | null;
  author: string;
  field: string;
  from: string;
  to: string;
  quiet: boolean;
};

function redact(value: string): string {
  return value.replace(EMAIL, "[redacted]").replace(PHONE, "[redacted]").replace(/\s+/g, " ").trim();
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function createdMs(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const parsed = Date.parse(value.trim().replace(/([+-]\d{2})(\d{2})$/, "$1:$2"));
  return Number.isFinite(parsed) ? parsed : null;
}

function clip(value: unknown): string {
  const text = redact(typeof value === "string" ? value : "");
  if (text.length <= 180) return text;
  return `${text.slice(0, 180)}...`;
}

function changelogValues(payload: unknown): unknown[] {
  const root = asRecord(payload);
  if (!root) return [];
  if (Array.isArray(root.values)) return root.values;
  if (root.data) return changelogValues(root.data);
  if (root.structuredContent) return changelogValues(root.structuredContent);
  return [];
}

function changelogTotal(payload: unknown): number | null {
  const root = asRecord(payload);
  const data = root && asRecord(root.data);
  const source = data ?? root;
  const total = source?.total;
  return typeof total === "number" && Number.isFinite(total) ? total : null;
}

export function parseFieldChanges(payload: unknown): FieldChange[] {
  const changes: FieldChange[] = [];
  for (const item of changelogValues(payload)) {
    const entry = asRecord(item);
    if (!entry) continue;
    const when = createdMs(entry.created);
    const authorRecord = asRecord(entry.author);
    const authorName = typeof authorRecord?.displayName === "string" ? redact(authorRecord.displayName) : "";
    const author = authorName && !authorName.includes("[redacted]") ? authorName : "A commenter";
    const rawItems = Array.isArray(entry.items) ? entry.items : [];
    for (const raw of rawItems) {
      const fieldItem = asRecord(raw);
      if (!fieldItem) continue;
      const field = typeof fieldItem.field === "string" ? fieldItem.field.trim() : "";
      if (!field) continue;
      const quiet = QUIET_FIELDS.has(field.toLowerCase());
      const from = quiet ? "" : clip(fieldItem.fromString);
      const to = quiet ? "" : clip(fieldItem.toString);
      const key = quiet ? `${entry.created ?? ""}|${field}|quiet` : `${entry.created ?? ""}|${field}|${from}|${to}`;
      changes.push({ key, createdMs: when, author, field, from, to, quiet });
    }
  }
  return changes;
}

export function formatFieldChange(change: FieldChange): string | null {
  const field = change.field.toLowerCase();
  if (change.quiet) {
    if (field === "description" || field === "environment") {
      const label = change.field.charAt(0).toUpperCase() + change.field.slice(1);
      return `${label} changed. The text is not included.`;
    }
    return null;
  }
  if (!change.from && !change.to) return `${change.field} changed.`;
  if (!change.from) return `${change.field}: set to ${change.to}`;
  if (!change.to) return `${change.field}: ${change.from} cleared`;
  return `${change.field}: ${change.from} → ${change.to}`;
}

async function readChangelog(
  callTool: (toolName: string, args: Record<string, unknown>) => Promise<McpResult>,
  ticketKey: string,
  startAt: number,
  maxResults: number,
): Promise<unknown> {
  return mcpPayload(
    await callTool("executeRead", {
      cloudId: SITE,
      name: "listJiraIssueChangelogs",
      inputs: { issueIdOrKey: ticketKey, startAt, maxResults },
      view: "evidence",
    }),
  );
}

export async function fetchFieldChanges(
  callTool: (toolName: string, args: Record<string, unknown>) => Promise<McpResult>,
  ticketKey: string,
): Promise<FieldChange[]> {
  const probe = await readChangelog(callTool, ticketKey, 0, 1);
  const total = changelogTotal(probe) ?? changelogValues(probe).length;
  if (total <= 0) return [];
  const pageSize = 20;
  const pages: FieldChange[][] = [];
  let startAt = Math.max(0, total - pageSize);
  for (let page = 0; page < 3; page += 1) {
    const payload = await readChangelog(callTool, ticketKey, startAt, pageSize);
    pages.unshift(parseFieldChanges(payload));
    if (startAt === 0) break;
    startAt = Math.max(0, startAt - pageSize);
  }
  const seen = new Set<string>();
  const changes: FieldChange[] = [];
  for (const change of pages.flat()) {
    if (seen.has(change.key)) continue;
    seen.add(change.key);
    changes.push(change);
  }
  return changes;
}
