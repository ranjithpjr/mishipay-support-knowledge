import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "MishiPay Support Desk",
  description:
    "Reads new SRV tickets and later comments or field changes, without commenting, transitioning, or editing them. Drafts from the comments and the retailer page, and posts drafts and update alerts to Slack. Does not invent a fix or send email.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
