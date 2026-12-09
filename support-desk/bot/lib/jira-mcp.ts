// The Cursor account bridge exposes Atlassian tools as
// `<serverIdentifier>-<toolName>`. A personal connector is `user-Atlassian-…`
// and the same connector filtered as "Atlassian" is `Atlassian-…`. Calling the
// bare Atlassian MCP name fails even when the tool is present.

const READ_ONLY_TOOLS = ["searchJiraIssuesUsingJql", "listJiraIssueComments", "executeRead"] as const;

type ReadOnlyTool = (typeof READ_ONLY_TOOLS)[number];

type McpResult = {
  content: Array<{ type: string; text?: string }>;
  isError?: boolean;
  structuredContent?: Record<string, unknown>;
};

type JiraMcp = {
  listTools(connectionName: string): Promise<Array<{ name: string }>>;
  callTool(
    connectionName: string,
    toolName: string,
    args?: Record<string, unknown>,
  ): Promise<McpResult>;
};

export function pickJiraTool(available: readonly string[], baseName: string): string {
  if (!READ_ONLY_TOOLS.includes(baseName as ReadOnlyTool)) {
    throw new Error("jira_write_refused");
  }
  if (available.includes(baseName)) return baseName;
  const prefixed = available.filter(
    (name) => name.endsWith(`-${baseName}`) || name.endsWith(`_${baseName}`),
  );
  const preferred =
    prefixed.find((name) => name === `user-Atlassian-${baseName}`) ??
    prefixed.find((name) => name === `Atlassian-${baseName}`) ??
    prefixed[0];
  if (preferred !== undefined) return preferred;
  throw new Error(`Unknown tool "${baseName}". Available: ${available.join(", ") || "(none)"}.`);
}

export function jiraReadCaller(mcp: JiraMcp): (toolName: string, args: Record<string, unknown>) => Promise<McpResult> {
  let listed: string[] | undefined;
  return async (toolName, args) => {
    listed ??= (await mcp.listTools("jira")).map((tool) => tool.name);
    const exposed = pickJiraTool(listed, toolName);
    return mcp.callTool("jira", exposed, args);
  };
}
