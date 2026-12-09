import { supportsKvCas, type HostKvApi, type JsonValue } from "@grok/agent-sdk";

export const WATCH_STATE_KEY = "srv-watch:state";
export const WATCH_LIMIT = 20;

const TICKET_KEY = /^SRV-\d+$/;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE = /(?:\+\d{1,3}[\s.-])?(?:\(?\d{3}\)?[\s.-])\d{3}[\s.-]\d{4}\b/g;

export type WatchedTicket = {
  key: string;
  retailer: string;
  symptom: string;
  createdMs: number;
  updatedMs: number;
  assignee: string | null;
  assigneeEmail: string | null;
};

export type WatchState = {
  highWaterMs: number;
  initializedAt: string;
  lastRunAt: string | null;
  lastError: string | null;
  lastPostedKeys: string[];
};

export type WatchOutcome = {
  initialized: boolean;
  posted: string[];
  skipped: string[];
  failed: string[];
  highWaterMs: number;
  error: string | null;
};

type PublishResult = {
  posted: boolean;
  alreadyPosted: boolean;
  slackError: string | null;
  ticketKey: string | null;
};

function redact(value: string): string {
  return value.replace(EMAIL, "[redacted]").replace(PHONE, "[redacted]").replace(/\s+/g, " ").trim();
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function isState(value: JsonValue | undefined): value is WatchState {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return typeof value.highWaterMs === "number" && Number.isFinite(value.highWaterMs);
}

export function jqlSince(highWaterMs: number, nowMs: number): string {
  const overlapMs = 2 * 60 * 1000;
  const span = Math.min(Math.max(nowMs - highWaterMs + overlapMs, 5 * 60 * 1000), 7 * 24 * 60 * 60 * 1000);
  const minutes = Math.max(1, Math.ceil(span / 60_000));
  return `project = SRV AND created >= -${minutes}m ORDER BY created ASC`;
}

export function jqlUpdatedSince(highWaterMs: number, nowMs: number): string {
  const overlapMs = 2 * 60 * 1000;
  const span = Math.min(Math.max(nowMs - highWaterMs + overlapMs, 5 * 60 * 1000), 7 * 24 * 60 * 60 * 1000);
  const minutes = Math.max(1, Math.ceil(span / 60_000));
  return `project = SRV AND updated >= -${minutes}m ORDER BY updated ASC`;
}

function createdMs(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string") return null;
  const normalized = value.trim().replace(/([+-]\d{2})(\d{2})$/, "$1:$2");
  const parsed = Date.parse(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function organizationName(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (Array.isArray(value)) {
    for (const item of value) {
      const named = organizationName(item);
      if (named) return named;
    }
    return null;
  }
  const record = asRecord(value);
  if (!record) return null;
  if (typeof record.name === "string" && record.name.trim()) return record.name.trim();
  if ("value" in record) return organizationName(record.value);
  return null;
}

function issueFields(issue: Record<string, unknown>): Record<string, unknown> {
  return asRecord(issue.fields) ?? {};
}

function collectIssues(payload: unknown): Record<string, unknown>[] {
  const root = asRecord(payload);
  if (!root) return [];
  const direct = root.issues;
  if (Array.isArray(direct)) {
    return direct.map(asRecord).filter((issue): issue is Record<string, unknown> => issue !== null);
  }
  if (root.data) return collectIssues(root.data);
  if (root.structuredContent) return collectIssues(root.structuredContent);
  return [];
}

export function parseSrvSearch(payload: unknown): WatchedTicket[] {
  const tickets: WatchedTicket[] = [];
  for (const issue of collectIssues(payload)) {
    const key = typeof issue.key === "string" ? issue.key.trim().toUpperCase() : "";
    if (!TICKET_KEY.test(key)) continue;
    const fields = issueFields(issue);
    const created = createdMs(fields.created);
    if (created === null) continue;
    const custom = asRecord(fields.customFields);
    const retailerName =
      organizationName(custom?.Organizations) ?? organizationName(fields.customfield_10004);
    const summary = typeof fields.summary === "string" ? fields.summary : "";
    const symptom = redact(summary).slice(0, 500) || "No summary was set";
    const retailer = redact(retailerName ?? "Unknown organization").slice(0, 120) || "Unknown organization";
    const assigneeRecord = asRecord(fields.assignee);
    const assigneeName = typeof assigneeRecord?.displayName === "string" ? redact(assigneeRecord.displayName) : "";
    const assigneeEmail = typeof assigneeRecord?.emailAddress === "string" ? assigneeRecord.emailAddress.trim().toLowerCase() : "";
    tickets.push({
      key,
      retailer,
      symptom,
      createdMs: created,
      updatedMs: createdMs(fields.updated) ?? created,
      assignee: assigneeName && !assigneeName.includes("[redacted]") ? assigneeName.slice(0, 120) : null,
      assigneeEmail: assigneeEmail.includes("@") ? assigneeEmail : null,
    });
  }
  tickets.sort((left, right) => left.createdMs - right.createdMs || left.key.localeCompare(right.key));
  return tickets;
}

function safeError(error: unknown): string {
  const message = error instanceof Error ? error.message : "jira_search_failed";
  return redact(message).slice(0, 300) || "jira_search_failed";
}

async function saveState(kv: HostKvApi, state: WatchState): Promise<void> {
  await kv.put(WATCH_STATE_KEY, state);
}

function emptyOutcome(highWaterMs: number, initialized: boolean): WatchOutcome {
  return { initialized, posted: [], skipped: [], failed: [], highWaterMs, error: null };
}

export async function watchNewSrvTickets(args: {
  kv: HostKvApi;
  now?: Date;
  search: (jql: string) => Promise<unknown>;
  publish: (ticket: { ticketKey: string; retailer: string; symptom: string }) => Promise<PublishResult>;
}): Promise<WatchOutcome> {
  const now = args.now ?? new Date();
  const nowMs = now.getTime();
  const stored = await args.kv.get(WATCH_STATE_KEY);
  let state = isState(stored) ? stored : undefined;
  if (!state) {
    const initial: WatchState = {
      highWaterMs: nowMs,
      initializedAt: now.toISOString(),
      lastRunAt: now.toISOString(),
      lastError: null,
      lastPostedKeys: [],
    };
    if (supportsKvCas(args.kv)) {
      const claim = await args.kv.putIfAbsent(WATCH_STATE_KEY, initial);
      if (claim.ok) return emptyOutcome(initial.highWaterMs, true);
      state = isState(claim.current?.value) ? claim.current.value : undefined;
      if (!state) return emptyOutcome(initial.highWaterMs, true);
    } else {
      await saveState(args.kv, initial);
      return emptyOutcome(initial.highWaterMs, true);
    }
  }

  const posted: string[] = [];
  const skipped: string[] = [];
  const failed: string[] = [];
  let error: string | null = null;
  let highWaterMs = state.highWaterMs;

  try {
    const payload = await args.search(jqlSince(state.highWaterMs, nowMs));
    const tickets = parseSrvSearch(payload).filter((ticket) => ticket.createdMs >= state.highWaterMs);
    const page = tickets.slice(0, WATCH_LIMIT);
    for (const ticket of page) {
      const result = await args.publish({
        ticketKey: ticket.key,
        retailer: ticket.retailer,
        symptom: ticket.symptom,
      });
      if (result.posted) posted.push(ticket.key);
      else if (result.alreadyPosted) skipped.push(ticket.key);
      else {
        failed.push(ticket.key);
        error = result.slackError ?? "slack_post_failed";
        break;
      }
      highWaterMs = Math.max(highWaterMs, ticket.createdMs);
    }
    const capped = page.length >= WATCH_LIMIT;
    if (capped && failed.length === 0 && posted.length === 0) {
      highWaterMs = page[page.length - 1].createdMs + 1;
    }
    if (page.length === 0) highWaterMs = Math.max(highWaterMs, nowMs);
  } catch (caught) {
    error = safeError(caught);
  }

  await saveState(args.kv, {
    highWaterMs,
    initializedAt: state.initializedAt,
    lastRunAt: now.toISOString(),
    lastError: error,
    lastPostedKeys: posted,
  });

  return { initialized: false, posted, skipped, failed, highWaterMs, error };
}
