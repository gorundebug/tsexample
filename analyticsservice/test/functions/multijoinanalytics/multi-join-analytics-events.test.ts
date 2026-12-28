import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext, noopLogger } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";
import { MultiJoinAnalyticsEvents } from "#internal/functions/multijoinanalytics/multi-join-analytics-events.js";
import { RecordingLogger } from "../../support/logger.js";

void test("Waits for three matching event groups", async () => {
  const fn = new MultiJoinAnalyticsEvents(noopLogger);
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
    await fn.multiJoin(context, undefined as never, "order-1", [orders, payments], out, undefined),
    false
  );
  assert.equal(
    await fn.multiJoin(context, undefined as never, "order-1", [orders, payments, []], out, undefined),
    false
  );
  assert.deepEqual(collected, []);
  assert.equal(
    await fn.multiJoin(
      context,
      undefined as never,
      "order-1",
      [orders, payments, shipments],
      out,
      undefined
    ),
    true
  );
  assert.deepEqual(collected, [{ key: "order-1", total: 60, kind: "multi" }]);
});

void test("Logs a storage failure and emits nothing", async () => {
  const logger = new RecordingLogger();
  const failure = new Error("join storage is unavailable");
  const collected: AnalyticsResult[] = [];
  const out = new FunctionCollector<AnalyticsResult>((_context, value) => {
    collected.push(value);
  });
  assert.equal(
    await new MultiJoinAnalyticsEvents(logger).multiJoin(new MessageContext(), undefined as never, "order-1", [[]], out, failure),
    false
  );
  assert.deepEqual(collected, []);
  assert.deepEqual(logger.errors, [failure]);
});
