import { supportsKvCas, type HostKvApi, type HostSlackClient } from "@grok/agent-sdk";
import { draftFromKnowledge, type DraftReplyResult } from "./knowledge.js";
import type { TicketComment } from "./ticket-comments.js";

export const DRAFT_CHANNEL_NAME = "support-drafts";

const TICKET_KEY = /^SRV-\d+$/;

export type SlackPoster = {
  chat: {
    postMessage: (args: { channel: string; text: string }) => Promise<{
      ok?: boolean;
      ts?: string;
      channel?: string;
      error?: string;
    }>;
  };
};

export type DraftPostResult = {
  ticketKey: string | null;
  retailer: string | null;
  symptom: string;
  issueKeys: string[];
  fixUnconfirmed: boolean;
  draftReply: string;
  channel: string;
  posted: boolean;
  alreadyPosted: boolean;
  slackError: string | null;
};

type Claim = {
  status: "posting" | "posted";
  channel?: string;
  ts?: string;
};

export function normalizeTicketKey(value: string): string | null {
  const key = value.trim().toUpperCase();
  return TICKET_KEY.test(key) ? key : null;
}

export function draftChannelName(): string {
  const configured = process.env.SUPPORT_DESK_DRAFT_CHANNEL?.trim();
  return configured && configured.length > 0 ? configured : DRAFT_CHANNEL_NAME;
}

export function ticketLink(ticketKey: string): string {
  return `https://mishipay.atlassian.net/browse/${ticketKey}`;
}

export function formatDraftMessage(input: {
  ticketKey: string;
  draftReply: string;
}): string {
  return [input.ticketKey, ticketLink(input.ticketKey), "", input.draftReply].join("\n");
}

function claimKey(ticketKey: string): string {
  return `support-draft:${ticketKey}`;
}

function postedRecord(value: unknown): { postedAt: string | null } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (record.status !== "posted") return null;
  return { postedAt: typeof record.postedAt === "string" ? record.postedAt : null };
}

export async function draftWasPosted(kv: HostKvApi, ticketKey: string): Promise<boolean> {
  const key = normalizeTicketKey(ticketKey);
  if (!key) return false;
  return postedRecord(await kv.get(claimKey(key))) !== null;
}

export async function draftPostedAt(kv: HostKvApi, ticketKey: string): Promise<number | null> {
  const key = normalizeTicketKey(ticketKey);
  if (!key) return null;
  const posted = postedRecord(await kv.get(claimKey(key)));
  if (!posted?.postedAt) return null;
  const parsed = Date.parse(posted.postedAt);
  return Number.isFinite(parsed) ? parsed : null;
}

function fromDraft(draft: DraftReplyResult, extra: Partial<DraftPostResult>): DraftPostResult {
  return {
    ticketKey: extra.ticketKey ?? null,
    retailer: extra.retailer !== undefined ? extra.retailer : draft.retailer,
    symptom: extra.symptom ?? draft.symptom,
    issueKeys: extra.issueKeys ?? draft.issueKeys,
    fixUnconfirmed: extra.fixUnconfirmed ?? draft.fixUnconfirmed,
    draftReply: extra.draftReply ?? draft.draftReply,
    channel: extra.channel ?? draftChannelName(),
    posted: extra.posted ?? false,
    alreadyPosted: extra.alreadyPosted ?? false,
    slackError: extra.slackError ?? null,
  };
}

async function readClaim(kv: HostKvApi, ticketKey: string): Promise<Claim | undefined> {
  const value = await kv.get(claimKey(ticketKey));
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const status = value.status;
  if (status !== "posting" && status !== "posted") return undefined;
  return value as Claim;
}

export async function publishDraft(args: {
  ticketKey: string;
  retailer: string;
  symptom: string;
  slack: HostSlackClient;
  kv: HostKvApi;
  poster?: SlackPoster;
  loadComments?: (ticketKey: string) => Promise<TicketComment[]>;
}): Promise<DraftPostResult> {
  const ticketKey = normalizeTicketKey(args.ticketKey);
  const channel = draftChannelName();
  if (!ticketKey) {
    const draft = draftFromKnowledge(args.retailer, args.symptom);
    return fromDraft(draft, {
      channel,
      draftReply: "The ticket key must be an SRV issue key such as SRV-124749. Nothing was posted. This draft does not invent a fix.",
      issueKeys: [],
      fixUnconfirmed: true,
      retailer: null,
      slackError: "invalid_ticket_key",
    });
  }

  const existing = await readClaim(args.kv, ticketKey);
  if (existing?.status === "posted") {
    const draft = draftFromKnowledge(args.retailer, args.symptom);
    return fromDraft(draft, {
      ticketKey,
      channel: existing.channel ?? channel,
      alreadyPosted: true,
    });
  }

  if (supportsKvCas(args.kv)) {
    const claim = await args.kv.putIfAbsent(claimKey(ticketKey), { status: "posting", channel });
    if (!claim.ok) {
      const draft = draftFromKnowledge(args.retailer, args.symptom);
      return fromDraft(draft, { ticketKey, channel, alreadyPosted: true });
    }
  } else {
    await args.kv.put(claimKey(ticketKey), { status: "posting", channel });
  }

  let comments: TicketComment[] | undefined;
  if (args.loadComments) {
    try {
      comments = await args.loadComments(ticketKey);
    } catch {
      await args.kv.delete(claimKey(ticketKey));
      const unread = draftFromKnowledge(args.retailer, args.symptom);
      return fromDraft(unread, {
        ticketKey,
        channel,
        slackError: "comment_read_failed",
        draftReply: `${unread.draftReply}\n\nTicket comments could not be read, so nothing was posted.`,
      });
    }
  }
  const draft = draftFromKnowledge(args.retailer, args.symptom, comments);
  const text = formatDraftMessage({
    ticketKey,
    draftReply: draft.draftReply,
  });

  try {
    const poster = args.poster ?? ((await args.slack.getClient()) as SlackPoster);
    const posted = await poster.chat.postMessage({ channel, text });
    if (posted.ok === false || posted.error) {
      await args.kv.delete(claimKey(ticketKey));
      return fromDraft(draft, {
        ticketKey,
        channel,
        slackError: posted.error ?? "slack_post_failed",
      });
    }
    await args.kv.put(claimKey(ticketKey), {
      status: "posted",
      channel: posted.channel ?? channel,
      ts: posted.ts ?? "",
      postedAt: new Date().toISOString(),
    });
    return fromDraft(draft, {
      ticketKey,
      channel: posted.channel ?? channel,
      posted: true,
    });
  } catch {
    await args.kv.delete(claimKey(ticketKey));
    return fromDraft(draft, {
      ticketKey,
      channel,
      slackError: "slack_unavailable",
    });
  }
}
