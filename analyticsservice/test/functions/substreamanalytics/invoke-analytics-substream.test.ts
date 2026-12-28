import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";
import type { SubStream } from "@gorundebug/tsservicelib/runtime/graph";
import {
  InvokeAnalyticsSubstreamDependencies,
  makeInvokeAnalyticsSubstream
} from "#internal/functions/substreamanalytics/invoke-analytics-substream.js";

void test("Invokes the typed dependency and forwards the returned result", async () => {
  const context = new MessageContext();
  const value: AnalyticsEvent = { key: "substream", value: 7, kind: "input" };
  const result: AnalyticsResult = { key: "substream", total: 14, kind: "substream" };
  const collected: AnalyticsResult[] = [];
  const substream: SubStream<AnalyticsEvent, AnalyticsResult> = {
    async consume(actualContext, actualValue, out) {
      assert.equal(actualContext, context);
      assert.equal(actualValue, value);
      assert.equal(await out.out(actualContext, result), true);
    }
  };
  await assert.rejects(
    makeInvokeAnalyticsSubstream(context, undefined as never, undefined as never, undefined),
    /required/
  );
  const fn = await makeInvokeAnalyticsSubstream(
    context,
    undefined as never,
    undefined as never,
    new InvokeAnalyticsSubstreamDependencies(substream)
  );
  await fn.map(
    context,
    undefined as never,
    value,
    new FunctionCollector((actualContext, actual) => {
      assert.equal(actualContext, context);
      collected.push(actual);
    })
  );
  assert.deepEqual(collected, [result]);
});

void test("A SubStream failure reaches the caller", async () => {
  const context = new MessageContext();
  const failure = new Error("substream unavailable");
  const fn = await makeInvokeAnalyticsSubstream(
    context,
    undefined as never,
    undefined as never,
    new InvokeAnalyticsSubstreamDependencies({ consume: () => Promise.reject(failure) })
  );
  const collected: AnalyticsResult[] = [];
  await assert.rejects(
    async () =>
      fn.map(
        context,
        undefined as never,
        { key: "substream", value: 7, kind: "input" },
        new FunctionCollector((_context, actual) => {
          collected.push(actual);
        })
      ),
    (error: unknown) => error === failure
  );
  assert.deepEqual(collected, []);
});
