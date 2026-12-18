import assert from "node:assert/strict";
import test from "node:test";
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ActivityJobEndpointSink } from "#internal/functions/activity/activity-job-endpoint-sink.js";

void test("Correlates durable invocation with stream identity", async () => {
  const fn = new ActivityJobEndpointSink();
  const context = new MessageContext().withStreamId("job-1");
  const state = await fn.beginRequest(context, undefined!);
  assert.equal(fn.getMessageId(context, undefined!, state, "payload"), "job-1");
  assert.equal(fn.getMessageId(new MessageContext(), undefined!, state, "payload"), "");
  await fn.endRequest(context, undefined!, undefined, state);
});
