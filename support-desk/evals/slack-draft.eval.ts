import { defineEval, includes, satisfies } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A new SRV ticket is drafted from the retailer page and handed to the Slack post.",
  async test(t) {
    await t.send(
      "A new SRV ticket arrived. Ticket key SRV-124749. Retailer: Flying Tiger. Symptom: kiosk card terminal not taking payment. Post the draft to Slack.",
    );
    t.succeeded();
    t.calledTool("post-draft");
    t.notCalledTool("draft-reply");
    t.check(t.reply, includes(/unconfirmed/i));
    t.check(t.reply, includes(/SRV-124749/));
    t.check(
      t.reply,
      satisfies((value) => typeof value === "string" && !value.includes("@"), "no email address"),
    );
  },
});
