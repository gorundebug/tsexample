import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext, noopLogger } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";
import { JoinOrderPaymentAnalytics } from "#internal/functions/joinanalytics/join-order-payment-analytics.js";
import { RecordingLogger } from "../../support/logger.js";

void test("Waits for both sides and combines matching events", async () => {
  const fn = new JoinOrderPaymentAnalytics(noopLogger);
  const context = new MessageContext();
  const collected: AnalyticsResult[] = [];
  const out = new FunctionCollector<AnalyticsResult>((actualContext, value) => {
    assert.equal(actualContext, context);
    collected.push(value);
  });
  const orders: AnalyticsEvent[] = [{ key: "order-1", value: 10, kind: "order" }];
  const payments: AnalyticsEvent[] = [{ key: "order-1", value: 20, kind: "payment" }];
  assert.equal(await fn.join(context, undefined as never, "order-1", orders, [], out, undefined), false);
  assert.equal(await fn.join(context, undefined as never, "order-1", [], payments, out, undefined), false);
  assert.deepEqual(collected, []);
  assert.equal(
    await fn.join(context, undefined as never, "order-1", orders, payments, out, undefined),
    true
  );
  assert.deepEqual(collected, [{ key: "order-1", total: 30, kind: "join" }]);
});

void test("Logs a storage failure and emits nothing", async () => {
  const logger = new RecordingLogger();
  const failure = new Error("join storage is unavailable");
  const collected: AnalyticsResult[] = [];
  const out = new FunctionCollector<AnalyticsResult>((_context, value) => {
    collected.push(value);
  });
  assert.equal(
    await new JoinOrderPaymentAnalytics(logger).join(new MessageContext(), undefined as never, "order-1", [], [], out, failure),
    false
  );
  assert.deepEqual(collected, []);
  assert.deepEqual(logger.errors, [failure]);
});
