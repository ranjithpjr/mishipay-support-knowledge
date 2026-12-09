import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "MishiPay Support Desk",
  description:
    "Reads new SRV tickets, including comments, without commenting, transitioning, or editing them, drafts a reply from those comments and the retailer page, and posts it to Slack. Does not invent a fix or send email.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
