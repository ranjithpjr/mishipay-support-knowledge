import { defineSchedule } from "@grok/agent-sdk/schedules";
import { publishDraft } from "../lib/draft-post.js";
import { WATCH_LIMIT, watchNewSrvTickets } from "../lib/srv-watch.js";

const SITE = "mishipay.atlassian.net";

function searchText(result: {
  content: Array<{ type: string; text?: string }>;
  isError?: boolean;
  structuredContent?: Record<string, unknown>;
}): unknown {
  if (result.isError) {
    const text = result.content.map((item) => item.text ?? "").join(" ").trim();
    throw new Error(text.slice(0, 300) || "jira_search_failed");
  }
  if (result.structuredContent) return result.structuredContent;
  const text = result.content.find((item) => item.type === "text" && item.text)?.text;
  if (!text) return { issues: [] };
  return JSON.parse(text) as unknown;
}

export default defineSchedule({
  cron: "*/5 * * * *",
  async run({ host }) {
    const outcome = await watchNewSrvTickets({
      kv: host.kv,
      search: async (jql) => {
        const result = await host.mcp.callTool("jira", "searchJiraIssuesUsingJql", {
          cloudId: SITE,
          jql,
          maxResults: WATCH_LIMIT,
          fields: ["summary", "created", "customfield_10004"],
          view: "full",
        });
        return searchText(result);
      },
      publish: (ticket) =>
        publishDraft({
          ticketKey: ticket.ticketKey,
          retailer: ticket.retailer,
          symptom: ticket.symptom,
          slack: host.slack,
          kv: host.kv,
        }),
    });
    console.log(
      `srv-watch initialized=${outcome.initialized} posted=${outcome.posted.length} skipped=${outcome.skipped.length} failed=${outcome.failed.length} error=${outcome.error ?? "none"}`,
    );
  },
});
