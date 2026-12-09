import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { publishDraft } from "../lib/draft-post.js";
import { fetchTicketComments } from "../lib/jira-comments.js";
import { jiraReadCaller } from "../lib/jira-mcp.js";

export default defineTool({
  description:
    "Draft a reply for a new SRV ticket from the ticket comments and the retailer page, then post that draft to the private Slack channel support-drafts. Reads comments only. Does not post a Jira comment, transition a ticket, or send email. Says when a comment states the next step and when the fix is unconfirmed. Does not invent a fix. Posting the same ticket key again does not send a second Slack message.",
  effect: "idempotent",
  execution: "server",
  inputSchema: z.object({
    ticketKey: z.string().trim().min(4).max(20).describe("SRV issue key, such as SRV-124749."),
    retailer: z.string().trim().min(2).max(120).describe("Retailer or Jira organization name."),
    symptom: z.string().trim().min(3).max(500).describe("Ticket symptom, with no customer personal data."),
  }),
  async execute({ ticketKey, retailer, symptom }, ctx) {
    return publishDraft({
      ticketKey,
      retailer,
      symptom,
      slack: ctx.host.slack,
      kv: ctx.host.kv,
      loadComments: (key) =>
        fetchTicketComments(jiraReadCaller(ctx.host.mcp), key),
    });
  },
});
