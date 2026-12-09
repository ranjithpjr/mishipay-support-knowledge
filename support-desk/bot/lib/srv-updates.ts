import { supportsKvCas, type HostKvApi, type JsonValue } from "@grok/agent-sdk";
import { draftPostedAt, draftWasPosted } from "./draft-post.js";
import type { FieldChange } from "./jira-changelog.js";
import type { SlackProfile } from "./slack-match.js";
import { matchSlackUser } from "./slack-match.js";
import { jqlUpdatedSince, WATCH_LIMIT, type WatchedTicket } from "./srv-watch.js";
import type { TicketComment } from "./ticket-comments.js";
import { formatUpdateMessage, personToNotify } from "./update-alert.js";

export const UPDATE_STATE_KEY = "srv-update:state";

const TRACK_LIMIT = 300;

export type UpdateCursor = {
  commentIds: string[];
  changeKeys: string[];
  retailer: string;
  symptom: string;
};

export type UpdateOutcome = {
  initialized: boolean;
  posted: string[];
  skipped: string[];
  failed: string[];
  highWaterMs: number;
  error: string | null;
};

type UpdateState = {
  highWaterMs: number;
  initializedAt: string;
  lastRunAt: string | null;
  lastError: string | null;
};

type Detail = {
  comments: TicketComment[];
  changes: FieldChange[];
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function stringList(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) return null;
  return value;
}

function isState(value: JsonValue | undefined): value is UpdateState {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return typeof value.highWaterMs === "number" && Number.isFinite(value.highWaterMs);
}

function readCursor(value: JsonValue | undefined): UpdateCursor | null {
  const record = asRecord(value);
  if (!record) return null;
  const commentIds = stringList(record.commentIds);
  const changeKeys = stringList(record.changeKeys);
  if (!commentIds || !changeKeys) return null;
  const retailer = typeof record.retailer === "string" ? record.retailer : "";
  const symptom = typeof record.symptom === "string" ? record.symptom : "";
  return { commentIds, changeKeys, retailer, symptom };
}

function trackKey(ticketKey: string): string {
  return `srv-track:${ticketKey}`;
}

function alertKey(ticketKey: string, parts: string[]): string {
  const text = parts.slice().sort().join("\n");
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `srv-update:${ticketKey}:${(hash >>> 0).toString(16)}`;
}

function keepRecent(values: string[]): string[] {
  return [...new Set(values)].slice(-TRACK_LIMIT);
}

function safeError(error: unknown): string {
  const message = error instanceof Error ? error.message : "update_read_failed";
  return message.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[redacted]").slice(0, 300);
}

export function commentsAfter(
  comments: TicketComment[],
  seen: string[],
  sinceMs: number | null,
  strict: boolean,
): TicketComment[] {
  const known = new Set(seen);
  return comments.filter((comment) => {
    if (known.has(comment.id)) return false;
    if (sinceMs === null) return true;
    if (comment.createdMs === null) return false;
    return strict ? comment.createdMs > sinceMs : comment.createdMs >= sinceMs;
  });
}

export function changesAfter(
  changes: FieldChange[],
  seen: string[],
  sinceMs: number | null,
  strict: boolean,
): FieldChange[] {
  const known = new Set(seen);
  return changes.filter((change) => {
    if (known.has(change.key)) return false;
    if (sinceMs === null) return true;
    if (change.createdMs === null) return false;
    return strict ? change.createdMs > sinceMs : change.createdMs >= sinceMs;
  });
}

async function saveCursor(kv: HostKvApi, ticket: WatchedTicket, previous: UpdateCursor | null, detail: Detail): Promise<void> {
  const cursor: UpdateCursor = {
    commentIds: keepRecent([...(previous?.commentIds ?? []), ...detail.comments.map((comment) => comment.id)]),
    changeKeys: keepRecent([...(previous?.changeKeys ?? []), ...detail.changes.map((change) => change.key)]),
    retailer: ticket.retailer || previous?.retailer || "Unknown organization",
    symptom: ticket.symptom || previous?.symptom || "No summary was set",
  };
  await kv.put(trackKey(ticket.key), cursor);
}

async function claimAlert(kv: HostKvApi, ticketKey: string, parts: string[]): Promise<"new" | "sent"> {
  const key = alertKey(ticketKey, parts);
  if (supportsKvCas(kv)) {
    const claim = await kv.putIfAbsent(key, { status: "posted" });
    return claim.ok ? "new" : "sent";
  }
  const existing = await kv.get(key);
  if (existing) return "sent";
  await kv.put(key, { status: "posted" });
  return "new";
}

export async function watchTicketUpdates(args: {
  kv: HostKvApi;
  now?: Date;
  justPosted: WatchedTicket[];
  search: (jql: string) => Promise<WatchedTicket[]>;
  loadDetail: (ticketKey: string) => Promise<Detail>;
  directory: () => Promise<SlackProfile[] | null>;
  post: (alert: { ticketKey: string; text: string; mentionUserId: string | null }) => Promise<{ ok: boolean; error: string | null }>;
}): Promise<UpdateOutcome> {
  const now = args.now ?? new Date();
  const nowMs = now.getTime();
  const posted: string[] = [];
  const skipped: string[] = [];
  const failed: string[] = [];
  const justPosted = new Map(args.justPosted.map((ticket) => [ticket.key, ticket]));

  const stored = await args.kv.get(UPDATE_STATE_KEY);
  let state = isState(stored) ? stored : undefined;
  if (!state) {
    let error: string | null = null;
    for (const ticket of args.justPosted) {
      try {
        if (readCursor(await args.kv.get(trackKey(ticket.key)))) continue;
        await saveCursor(args.kv, ticket, null, await args.loadDetail(ticket.key));
      } catch (caught) {
        error = safeError(caught);
        failed.push(ticket.key);
      }
    }
    const initial: UpdateState = {
      highWaterMs: nowMs,
      initializedAt: now.toISOString(),
      lastRunAt: now.toISOString(),
      lastError: error,
    };
    if (supportsKvCas(args.kv)) {
      const claim = await args.kv.putIfAbsent(UPDATE_STATE_KEY, initial);
      if (!claim.ok && isState(claim.current?.value)) state = claim.current.value;
      else return { initialized: true, posted, skipped, failed, highWaterMs: initial.highWaterMs, error };
    } else {
      await args.kv.put(UPDATE_STATE_KEY, initial);
      return { initialized: true, posted, skipped, failed, highWaterMs: initial.highWaterMs, error };
    }
  }

  let highWaterMs = state.highWaterMs;
  let error: string | null = null;
  let profiles: SlackProfile[] | null = null;
  let directoryRead = false;

  try {
    const found = await args.search(jqlUpdatedSince(state.highWaterMs, nowMs));
    const page = found.filter((ticket) => ticket.updatedMs >= state.highWaterMs).slice(0, WATCH_LIMIT);
    for (const ticket of page) {
      const cursor = readCursor(await args.kv.get(trackKey(ticket.key)));
      const draftedNow = justPosted.has(ticket.key);
      const tracked = draftedNow || cursor !== null || (await draftWasPosted(args.kv, ticket.key));
      if (!tracked) {
        skipped.push(ticket.key);
        highWaterMs = Math.max(highWaterMs, ticket.updatedMs);
        continue;
      }

      let detail: Detail;
      try {
        detail = await args.loadDetail(ticket.key);
      } catch (caught) {
        failed.push(ticket.key);
        error = safeError(caught);
        break;
      }

      if (!cursor && draftedNow) {
        await saveCursor(args.kv, ticket, null, detail);
        skipped.push(ticket.key);
        highWaterMs = Math.max(highWaterMs, ticket.updatedMs);
        continue;
      }

      const postedAt = cursor ? null : await draftPostedAt(args.kv, ticket.key);
      const since = cursor ? null : (postedAt ?? state.highWaterMs);
      const strict = cursor ? false : postedAt !== null;
      const seenComments = cursor?.commentIds ?? [];
      const seenChanges = cursor?.changeKeys ?? [];
      const newComments = commentsAfter(detail.comments, seenComments, since, strict);
      const newChanges = changesAfter(detail.changes, seenChanges, since, strict).filter(
        (change) => change.quiet === false || change.field.toLowerCase() === "description" || change.field.toLowerCase() === "environment",
      );
      const visibleChanges = newChanges.filter((change) => {
        if (!change.quiet) return true;
        const field = change.field.toLowerCase();
        return field === "description" || field === "environment";
      });

      if (newComments.length === 0 && visibleChanges.length === 0) {
        await saveCursor(args.kv, ticket, cursor, detail);
        skipped.push(ticket.key);
        highWaterMs = Math.max(highWaterMs, ticket.updatedMs);
        continue;
      }

      const parts = [...newComments.map((comment) => comment.id), ...visibleChanges.map((change) => change.key)];
      const claim = await claimAlert(args.kv, ticket.key, parts);
      if (claim === "sent") {
        await saveCursor(args.kv, ticket, cursor, detail);
        skipped.push(ticket.key);
        highWaterMs = Math.max(highWaterMs, ticket.updatedMs);
        continue;
      }

      if (!directoryRead) {
        try {
          profiles = await args.directory();
        } catch {
          profiles = null;
        }
        directoryRead = true;
      }
      const person = personToNotify({ assignee: ticket.assignee, comments: newComments, changes: visibleChanges });
      const match = matchSlackUser(person, ticket.assigneeEmail, profiles);
      const retailer = ticket.retailer || cursor?.retailer || "Unknown organization";
      const symptom = ticket.symptom || cursor?.symptom || "No summary was set";
      const text = formatUpdateMessage({
        ticketKey: ticket.key,
        person,
        match,
        comments: newComments,
        changes: visibleChanges,
        retailer,
        symptom,
      });
      const result = await args.post({ ticketKey: ticket.key, text, mentionUserId: match.userId });
      if (!result.ok) {
        await args.kv.delete(alertKey(ticket.key, parts));
        failed.push(ticket.key);
        error = result.error ?? "slack_post_failed";
        break;
      }
      await saveCursor(args.kv, ticket, cursor, detail);
      posted.push(ticket.key);
      highWaterMs = Math.max(highWaterMs, ticket.updatedMs);
    }
    if (!error && page.length < WATCH_LIMIT) highWaterMs = Math.max(highWaterMs, nowMs);
  } catch (caught) {
    error = safeError(caught);
  }

  await args.kv.put(UPDATE_STATE_KEY, {
    highWaterMs,
    initializedAt: state.initializedAt,
    lastRunAt: now.toISOString(),
    lastError: error,
  });

  return { initialized: false, posted, skipped, failed, highWaterMs, error };
}
