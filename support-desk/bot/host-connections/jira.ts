import { defineConnection } from "@grok/agent-sdk/connections";

// Read-only. The model does not see this connection. Search finds new
// tickets and comment reads supply the next step. Nothing here can
// comment, transition, or edit a ticket.
export default defineConnection({
  cursorAccount: true,
  servers: ["Atlassian"],
  tools: ["searchJiraIssuesUsingJql", "listJiraIssueComments"],
});
