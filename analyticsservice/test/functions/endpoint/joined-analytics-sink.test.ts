import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsResult } from "#internal/types/index.generated.js";
import { JoinedAnalyticsSink } from "#internal/functions/endpoint/joined-analytics-sink.js";

void test("Accepts correct business results and rejects a wrong result", () => {
  const fn = new JoinedAnalyticsSink();
  const context = new MessageContext();
  const accepted: AnalyticsResult[] = [
    { key: "high-value", total: 30, kind: "join" },
    { key: "standard", total: 3, kind: "join" }
  ];
  const rejected: AnalyticsResult[] = [
    { key: "high-value", total: 31, kind: "join" },
    { key: "standard", total: 30, kind: "join" },
    { key: "other", total: 3, kind: "join" },
    { key: "standard", total: 3, kind: "multi" }
  ];
  const result = new FunctionCollector<Error>((_context, error) => {
    throw error;
  });
  const begin = fn.beginRequest(context, undefined as never);
  assert.equal(begin.context, context);
  for (const good of accepted) {
    fn.consumeMessage(begin.context, undefined as never, begin.state, good, result);
  }
  for (const bad of rejected) {
    assert.throws(() => {
      fn.consumeMessage(begin.context, undefined as never, begin.state, bad, result);
    }, /unexpected/);
  }
  fn.endRequest(begin.context, undefined as never, undefined, begin.state);
});
