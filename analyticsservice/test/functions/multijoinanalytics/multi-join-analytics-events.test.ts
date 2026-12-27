import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";
import { MultiJoinAnalyticsEvents } from "#internal/functions/multijoinanalytics/multi-join-analytics-events.js";

void test("Waits for three matching event groups", async () => {
  const fn = new MultiJoinAnalyticsEvents();
  const context = new MessageContext();
  const collected: AnalyticsResult[] = [];
  const out = new FunctionCollector<AnalyticsResult>((actualContext, value) => {
    assert.equal(actualContext, context);
    collected.push(value);
  });
  const orders: AnalyticsEvent[] = [{ key: "order-1", value: 10, kind: "order" }];
  const payments: AnalyticsEvent[] = [{ key: "order-1", value: 20, kind: "payment" }];
  const shipments: AnalyticsEvent[] = [{ key: "order-1", value: 30, kind: "shipment" }];
  assert.equal(
    await fn.multiJoin(context, undefined!, "order-1", [orders, payments], out, undefined),
    false
  );
  assert.equal(
    await fn.multiJoin(context, undefined!, "order-1", [orders, payments, []], out, undefined),
    false
  );
  assert.deepEqual(collected, []);
  assert.equal(
    await fn.multiJoin(
      context,
      undefined!,
      "order-1",
      [orders, payments, shipments],
      out,
      undefined
    ),
    true
  );
  assert.deepEqual(collected, [{ key: "order-1", total: 60, kind: "multi" }]);
});
