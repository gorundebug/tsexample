import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent } from "#internal/types/index.generated.js";
import { AdvanceCycleAnalytics } from "#internal/functions/cycleanalytics/advance-cycle-analytics.js";

void test("Increments without mutating input", async () => {
  const context = new MessageContext();
  const value: AnalyticsEvent = { key: "cycle", value: 1, kind: "cycle" };
  const collected: AnalyticsEvent[] = [];
  await new AdvanceCycleAnalytics().map(
    context,
    undefined as never,
    value,
    new FunctionCollector((actualContext, result) => {
      assert.equal(actualContext, context);
      collected.push(result);
    })
  );
  assert.deepEqual(collected, [{ key: "cycle", value: 2, kind: "cycle" }]);
  assert.equal(value.value, 1);
});
