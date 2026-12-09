import type { HostSlackClient } from "@grok/agent-sdk";
import { draftChannelName } from "./draft-post.js";
import type { SlackProfile } from "./slack-match.js";

type SlackMember = {
  id?: string;
  deleted?: boolean;
  is_bot?: boolean;
  real_name?: string;
  profile?: { real_name?: string; display_name?: string; email?: string };
};

type SlackClient = {
  users: {
    list: (args: { limit?: number; cursor?: string }) => Promise<{
      ok?: boolean;
      error?: string;
      members?: SlackMember[];
      response_metadata?: { next_cursor?: string };
    }>;
  };
  conversations: {
    list: (args: { types?: string; limit?: number; cursor?: string }) => Promise<{
      ok?: boolean;
      channels?: Array<{ id?: string; name?: string }>;
      response_metadata?: { next_cursor?: string };
    }>;
    invite: (args: { channel: string; users: string }) => Promise<{ ok?: boolean; error?: string }>;
  };
  chat: {
    postMessage: (args: { channel: string; text: string }) => Promise<{ ok?: boolean; error?: string }>;
  };
};

function clientOf(slack: HostSlackClient): Promise<SlackClient> {
  return slack.getClient() as Promise<SlackClient>;
}

export async function loadSlackDirectory(slack: HostSlackClient): Promise<SlackProfile[]> {
  const client = await clientOf(slack);
  const profiles: SlackProfile[] = [];
  let cursor = "";
  for (let page = 0; page < 15; page += 1) {
    const listed = await client.users.list({ limit: 200, cursor: cursor || undefined });
    if (listed.ok === false || listed.error) throw new Error(listed.error ?? "slack_users_unavailable");
    for (const member of listed.members ?? []) {
      if (!member.id || member.deleted || member.is_bot) continue;
      const names = [member.real_name, member.profile?.real_name, member.profile?.display_name].filter(
        (name): name is string => typeof name === "string" && name.trim().length > 0,
      );
      const email = member.profile?.email?.trim().toLowerCase() ?? "";
      profiles.push({ id: member.id, names, email: email.includes("@") ? email : null });
    }
    cursor = listed.response_metadata?.next_cursor ?? "";
    if (!cursor) break;
  }
  return profiles;
}

async function channelId(client: SlackClient, name: string): Promise<string | null> {
  let cursor = "";
  for (let page = 0; page < 5; page += 1) {
    const listed = await client.conversations.list({
      types: "private_channel",
      limit: 200,
      cursor: cursor || undefined,
    });
    const found = (listed.channels ?? []).find((channel) => channel.name === name && channel.id);
    if (found?.id) return found.id;
    cursor = listed.response_metadata?.next_cursor ?? "";
    if (!cursor) break;
  }
  return null;
}

export async function postUpdateAlert(
  slack: HostSlackClient,
  alert: { text: string; mentionUserId: string | null },
): Promise<{ ok: boolean; error: string | null }> {
  try {
    const client = await clientOf(slack);
    if (alert.mentionUserId) {
      const id = await channelId(client, draftChannelName());
      if (id) {
        try {
          await client.conversations.invite({ channel: id, users: alert.mentionUserId });
        } catch {
          // The mention still names the person when they are already in the channel or cannot be invited.
        }
      }
    }
    const posted = await client.chat.postMessage({ channel: draftChannelName(), text: alert.text });
    if (posted.ok === false || posted.error) return { ok: false, error: posted.error ?? "slack_post_failed" };
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: "slack_unavailable" };
  }
}
