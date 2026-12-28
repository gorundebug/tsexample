import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { StreamContext } from "@gorundebug/tsservicelib/runtime/graph";
import { SequentialActivityBEndpointSource } from "#internal/functions/activity/sequential-activity-b-endpoint-source.js";

void test("Preserves the request context and payload", async () => {
  const fn = new SequentialActivityBEndpointSource();
  const context = new MessageContext();
  const collected: string[] = [];
  const stream = new StreamContext<string, string, Error>(
    undefined as never,
    undefined,
    undefined as never,
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    }),
    new FunctionCollector((_context, error) => {
      throw error;
    })
  );
  const begin = fn.beginRequest(context, stream);
  assert.equal(begin.context, context);
  await fn.consumeMessage(begin.context, stream, begin.state, "job-1");
  assert.deepEqual(collected, ["job-1"]);
  fn.endRequest(begin.context, stream, undefined, begin.state);
});
