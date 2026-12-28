import assert from "node:assert/strict";
import test from "node:test";
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ContinueCycleAnalytics } from "#internal/functions/cycleanalytics/continue-cycle-analytics.js";

void test("Respects cycle termination boundary", () => {
  const fn = new ContinueCycleAnalytics();
  const context = new MessageContext();
  assert.equal(fn.filter(context, undefined as never, { key: "cycle", value: 2, kind: "cycle" }), true);
  assert.equal(fn.filter(context, undefined as never, { key: "cycle", value: 3, kind: "cycle" }), false);
});
