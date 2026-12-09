import { slackChannel } from "@grok/agent-sdk/channels/slack";

export default slackChannel({
  envPrefix: "SUPPORT_DESK",
  suggestedPrompts: [
    {
      title: "New SRV ticket",
      message: "A new SRV ticket arrived. Draft a reply and post it to the private drafts channel.",
    },
  ],
});
