import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";
import { BuildSubstreamAnalyticsResult } from "#internal/functions/substreamanalytics/build-substream-analytics-result.js";

void test("Doubles the value and preserves identity", async () => {
  const context = new MessageContext();
  const value: AnalyticsEvent = { key: "substream", value: 7, kind: "input" };
  const collected: AnalyticsResult[] = [];
  await new BuildSubstreamAnalyticsResult().map(
    context,
    undefined as never,
    value,
    new FunctionCollector((actualContext, result) => {
      assert.equal(actualContext, context);
      collected.push(result);
    })
  );
  assert.deepEqual(collected, [{ key: "substream", total: 14, kind: "substream" }]);
  assert.equal(value.value, 7);
});
