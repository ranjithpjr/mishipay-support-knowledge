import { commentPageDone, parseTicketComments, type TicketComment } from "./ticket-comments.js";

const SITE = "mishipay.atlassian.net";

type McpResult = {
  content: Array<{ type: string; text?: string }>;
  isError?: boolean;
  structuredContent?: Record<string, unknown>;
};

export function mcpPayload(result: McpResult): unknown {
  if (result.isError) {
    const text = result.content.map((item) => item.text ?? "").join(" ").trim();
    throw new Error(text.slice(0, 300) || "jira_read_failed");
  }
  if (result.structuredContent) return result.structuredContent;
  const text = result.content.find((item) => item.type === "text" && item.text)?.text;
  if (!text) return {};
  return JSON.parse(text) as unknown;
}

export async function fetchTicketComments(
  callTool: (toolName: string, args: Record<string, unknown>) => Promise<McpResult>,
  ticketKey: string,
): Promise<TicketComment[]> {
  const comments: TicketComment[] = [];
  let startAt = 0;
  for (let page = 0; page < 5; page += 1) {
    const payload = mcpPayload(
      await callTool("listJiraIssueComments", {
        cloudId: SITE,
        issueIdOrKey: ticketKey,
        startAt,
        maxResults: 20,
        orderBy: "created",
        responseContentFormat: "markdown",
        view: "evidence",
      }),
    );
    const batch = parseTicketComments(payload);
    comments.push(...batch);
    if (commentPageDone(payload) || batch.length === 0) break;
    startAt += batch.length;
  }
  return comments;
}
