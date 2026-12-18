import assert from "node:assert/strict";
import test from "node:test";
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import { SequentialActivityBEndpointSink } from "#internal/functions/activity/sequential-activity-b-endpoint-sink.js";

void test("Correlates durable invocation with stream identity", async () => {
  const fn = new SequentialActivityBEndpointSink();
  const context = new MessageContext().withStreamId("job-1");
  const state = await fn.beginRequest(context, undefined!);
  assert.equal(fn.getMessageId(context, undefined!, state, "payload"), "job-1");
  assert.equal(fn.getMessageId(new MessageContext(), undefined!, state, "payload"), "");
  await fn.endRequest(context, undefined!, undefined, state);
});
