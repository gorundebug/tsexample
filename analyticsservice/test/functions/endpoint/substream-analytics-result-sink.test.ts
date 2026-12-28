import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsResult } from "#internal/types/index.generated.js";
import { SubstreamAnalyticsResultSink } from "#internal/functions/endpoint/substream-analytics-result-sink.js";

void test("Accepts correct business results and rejects a wrong result", () => {
  const fn = new SubstreamAnalyticsResultSink();
  const context = new MessageContext();
  const good: AnalyticsResult = { key: "substream", total: 14, kind: "substream" };
  const bad: AnalyticsResult = { key: "substream", total: 13, kind: "substream" };
  const result = new FunctionCollector<Error>((_context, error) => {
    throw error;
  });
  const begin = fn.beginRequest(context, undefined as never);
  assert.equal(begin.context, context);
  assert.doesNotThrow(() =>
    { fn.consumeMessage(begin.context, undefined as never, begin.state, good, result); }
  );
  assert.throws(
    () => { fn.consumeMessage(begin.context, undefined as never, begin.state, bad, result); },
    /unexpected/
  );
  fn.endRequest(begin.context, undefined as never, undefined, begin.state);
});
