import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { draftFromKnowledge } from "../lib/knowledge.js";

export default defineTool({
  description:
    "Find the retailer page for a symptom and return a draft reply plus the issue keys it used. Reads local markdown only. Does not call Jira, post a comment, or send email. Says when the fix is unconfirmed and does not invent a fix.",
  effect: "read",
  execution: "server",
  inputSchema: z.object({
    retailer: z.string().trim().min(2).max(120).describe("Retailer or Jira organization name."),
    symptom: z.string().trim().min(3).max(500).describe("Ticket symptom, with no customer personal data."),
  }),
  execute({ retailer, symptom }) {
    return draftFromKnowledge(retailer, symptom);
  },
});
