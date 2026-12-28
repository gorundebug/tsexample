import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { KeyValue } from "@gorundebug/tsservicelib/runtime/graph";
import type { AnalyticsEvent } from "#internal/types/index.generated.js";
import { KeyShipmentsForMultiJoin } from "#internal/functions/multijoinanalytics/key-shipments-for-multi-join.js";

void test("Preserves the input and projects its correlation key", async () => {
  const context = new MessageContext();
  const value: AnalyticsEvent = { key: "order-1", value: 12, kind: "event" };
  const collected: KeyValue<string, AnalyticsEvent>[] = [];
  await new KeyShipmentsForMultiJoin().keyBy(
    context,
    undefined as never,
    value,
    new FunctionCollector((actualContext, result) => {
      assert.equal(actualContext, context);
      collected.push(result);
    })
  );
  assert.deepEqual(collected, [{ key: "order-1", value }]);
  assert.equal(collected[0]?.value, value);
});
