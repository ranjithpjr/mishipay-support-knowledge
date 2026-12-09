import { defineConnection } from "@grok/agent-sdk/connections";

// Read-only. The model does not see this connection, and the only tool
// kept is Jira search. The schedule must not comment, transition, or edit.
export default defineConnection({
  cursorAccount: true,
  servers: ["Atlassian"],
  tools: ["searchJiraIssuesUsingJql"],
});
