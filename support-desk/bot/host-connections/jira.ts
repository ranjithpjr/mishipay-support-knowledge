import { defineConnection } from "@grok/agent-sdk/connections";

// Read-only. The model does not see this connection. Search finds new
// tickets, comment reads supply the next step, and executeRead is limited
// by the schedule to listJiraIssueChangelogs. Nothing here can comment,
// transition, or edit a ticket.
export default defineConnection({
  cursorAccount: true,
  servers: ["Atlassian"],
  tools: ["searchJiraIssuesUsingJql", "listJiraIssueComments", "executeRead"],
});
