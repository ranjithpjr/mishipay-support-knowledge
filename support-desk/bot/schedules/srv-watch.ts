import { defineSchedule } from "@grok/agent-sdk/schedules";
import { publishDraft } from "../lib/draft-post.js";
import { fetchTicketComments, mcpPayload } from "../lib/jira-comments.js";
import { WATCH_LIMIT, watchNewSrvTickets } from "../lib/srv-watch.js";

const SITE = "mishipay.atlassian.net";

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
        return mcpPayload(result);
      },
      publish: (ticket) =>
        publishDraft({
          ticketKey: ticket.ticketKey,
          retailer: ticket.retailer,
          symptom: ticket.symptom,
          slack: host.slack,
          kv: host.kv,
          loadComments: (ticketKey) =>
            fetchTicketComments(
              (toolName, args) => host.mcp.callTool("jira", toolName, args),
              ticketKey,
            ),
        }),
    });
    console.log(
      `srv-watch initialized=${outcome.initialized} posted=${outcome.posted.length} skipped=${outcome.skipped.length} failed=${outcome.failed.length} error=${outcome.error ?? "none"}`,
    );
  },
});
