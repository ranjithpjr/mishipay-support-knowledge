import { defineSchedule } from "@grok/agent-sdk/schedules";
import { publishDraft } from "../lib/draft-post.js";
import { fetchFieldChanges } from "../lib/jira-changelog.js";
import { fetchTicketComments, mcpPayload } from "../lib/jira-comments.js";
import { loadSlackDirectory, postUpdateAlert } from "../lib/slack-directory.js";
import { watchTicketUpdates } from "../lib/srv-updates.js";
import { WATCH_LIMIT, parseSrvSearch, watchNewSrvTickets, type WatchedTicket } from "../lib/srv-watch.js";

const SITE = "mishipay.atlassian.net";

export default defineSchedule({
  cron: "*/5 * * * *",
  async run({ host }) {
    const callTool = (toolName: string, args: Record<string, unknown>) => host.mcp.callTool("jira", toolName, args);
    const justPosted: WatchedTicket[] = [];
    const outcome = await watchNewSrvTickets({
      kv: host.kv,
      search: async (jql) => {
        const result = await host.mcp.callTool("jira", "searchJiraIssuesUsingJql", {
          cloudId: SITE,
          jql,
          maxResults: WATCH_LIMIT,
          fields: ["summary", "created", "updated", "assignee", "customfield_10004"],
          view: "full",
        });
        return mcpPayload(result);
      },
      publish: async (ticket) => {
        const result = await publishDraft({
          ticketKey: ticket.ticketKey,
          retailer: ticket.retailer,
          symptom: ticket.symptom,
          slack: host.slack,
          kv: host.kv,
          loadComments: (ticketKey) => fetchTicketComments(callTool, ticketKey),
        });
        if (result.posted) {
          justPosted.push({
            key: ticket.ticketKey,
            retailer: ticket.retailer,
            symptom: ticket.symptom,
            createdMs: 0,
            updatedMs: 0,
            assignee: null,
            assigneeEmail: null,
          });
        }
        return result;
      },
    });
    const updates = await watchTicketUpdates({
      kv: host.kv,
      justPosted,
      search: async (jql) => {
        const result = await host.mcp.callTool("jira", "searchJiraIssuesUsingJql", {
          cloudId: SITE,
          jql,
          maxResults: WATCH_LIMIT,
          fields: ["summary", "created", "updated", "assignee", "customfield_10004"],
          view: "full",
        });
        return parseSrvSearch(mcpPayload(result));
      },
      loadDetail: async (ticketKey) => ({
        comments: await fetchTicketComments(callTool, ticketKey),
        changes: await fetchFieldChanges(callTool, ticketKey),
      }),
      directory: () => loadSlackDirectory(host.slack),
      post: (alert) => postUpdateAlert(host.slack, alert),
    });
    console.log(
      `srv-watch initialized=${outcome.initialized} posted=${outcome.posted.length} skipped=${outcome.skipped.length} failed=${outcome.failed.length} error=${outcome.error ?? "none"}`,
    );
    console.log(
      `srv-updates initialized=${updates.initialized} posted=${updates.posted.length} skipped=${updates.skipped.length} failed=${updates.failed.length} error=${updates.error ?? "none"}`,
    );
  },
});
