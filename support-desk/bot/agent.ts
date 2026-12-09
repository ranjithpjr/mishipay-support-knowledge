import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "MishiPay Support Desk",
  description:
    "Drafts a Support Desk reply from a retailer page and the issue keys that page cites. Does not invent a fix, call Jira, post a comment, or send email.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
