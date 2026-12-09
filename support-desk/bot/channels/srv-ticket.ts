import { defineChannel, POST } from "@grok/agent-sdk/channels";
import * as z from "zod/v4";
import { publishDraft } from "../lib/draft-post.js";
import { fetchTicketComments } from "../lib/jira-comments.js";
import { jiraReadCaller } from "../lib/jira-mcp.js";

const bodySchema = z.object({
  ticketKey: z.string().trim().min(4).max(20),
  retailer: z.string().trim().min(2).max(120),
  symptom: z.string().trim().min(3).max(500),
});

export default defineChannel({
  routes: [
    POST("/ticket", {
      bodySchema,
      handler: async (_request, { body, host }) => {
        const result = await publishDraft({
          ticketKey: body.ticketKey,
          retailer: body.retailer,
          symptom: body.symptom,
          slack: host.slack,
          kv: host.kv,
          loadComments: (ticketKey) =>
            fetchTicketComments(jiraReadCaller(host.mcp), ticketKey),
        });
        return Response.json(result, { status: 202 });
      },
    }),
  ],
});
