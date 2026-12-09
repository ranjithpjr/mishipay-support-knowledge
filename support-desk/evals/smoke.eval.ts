import { defineEval, includes, satisfies } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "Flying Tiger card-terminal draft cites the page and says the fix is unconfirmed.",
  async test(t) {
    await t.send("Retailer: Flying Tiger. Symptom: kiosk card terminal not taking payment. Draft a reply.");
    t.succeeded();
    t.calledTool("draft-reply");
    t.notCalledTool("post-draft");
    t.check(t.reply, includes(/unconfirmed/i));
    t.check(t.reply, includes(/SRV-124749[\s\S]*SRV-124648[\s\S]*SRV-124623/));
    t.check(
      t.reply,
      satisfies((value) => typeof value === "string" && !value.includes("@"), "no email address"),
    );
  },
});
