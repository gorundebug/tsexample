import assert from "node:assert/strict";
import test from "node:test";
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import { CompleteCycleAnalytics } from "#internal/functions/cycleanalytics/complete-cycle-analytics.js";

void test("Respects cycle termination boundary", () => {
  const fn = new CompleteCycleAnalytics();
  const context = new MessageContext();
  assert.equal(fn.filter(context, undefined as never, { key: "cycle", value: 2, kind: "cycle" }), false);
  assert.equal(fn.filter(context, undefined as never, { key: "cycle", value: 3, kind: "cycle" }), true);
});
