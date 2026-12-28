import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { StreamContext } from "@gorundebug/tsservicelib/runtime/graph";
import type { AnalyticsEvent } from "#internal/types/index.generated.js";
import { AnalyticsShipmentsSource } from "#internal/functions/endpoint/analytics-shipments-source.js";

void test("Produces expected events and finishes after downstream delivery", async () => {
  const fn = new AnalyticsShipmentsSource();
  const context = new MessageContext();
  const produced: AnalyticsEvent[] = [];
  await fn.start(context, {
    consume: async (_context, value) => {
      await Promise.resolve();
      produced.push(value);
    }
  });
  assert.deepEqual(produced, [
    { key: "high-value", value: 30, kind: "shipment" },
    { key: "standard", value: 3, kind: "shipment" }
  ]);
  await fn.stop(context);
  const collected: AnalyticsEvent[] = [];
  let done = false;
  const stream = new StreamContext<AnalyticsEvent, AnalyticsEvent, Error>(
    undefined as never,
    undefined,
    undefined as never,
    new FunctionCollector(async (actualContext, value) => {
      assert.equal(actualContext, context);
      assert.equal(done, false);
      await Promise.resolve();
      collected.push(value);
    }),
    new FunctionCollector((_context, error) => {
      throw error;
    })
  );
  const begin = fn.beginRequest(context, stream);
  assert.equal(begin.context, context);
  const value: AnalyticsEvent = { key: "sample", value: 42, kind: "event" };
  await fn.consumeMessage(begin.context, stream, begin.state, value, {
    setResultCallback: () => {
      throw new Error("unexpected result callback");
    },
    done: () => {
      done = true;
    }
  });
  assert.deepEqual(collected, [value]);
  assert.equal(done, true);
  fn.endRequest(begin.context, stream, undefined, begin.state);
});
