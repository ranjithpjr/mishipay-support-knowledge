import { defineConnection } from "@grok/agent-sdk/connections";

// Read-only host connection. The model does not see it. The personal
// Atlassian connector's identifier is user-Atlassian; asking for Atlassian
// returns the same account with that server label. The bridge prefixes every
// tool, so the allowlist names both forms. jira-mcp.ts refuses every other
// tool, including comment, transition, and edit.
export default defineConnection({
  cursorAccount: true,
  servers: ["Atlassian", "user-Atlassian"],
  tools: [
    "searchJiraIssuesUsingJql",
    "Atlassian-searchJiraIssuesUsingJql",
    "user-Atlassian-searchJiraIssuesUsingJql",
    "listJiraIssueComments",
    "Atlassian-listJiraIssueComments",
    "user-Atlassian-listJiraIssueComments",
    "executeRead",
    "Atlassian-executeRead",
    "user-Atlassian-executeRead",
  ],
});
