import assert from "node:assert/strict";
import test from "node:test";
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import { FanoutActivityBEndpointSink } from "#internal/functions/activity/fanout-activity-b-endpoint-sink.js";

void test("Correlates durable invocation with stream identity", async () => {
  const fn = new FanoutActivityBEndpointSink();
  const context = new MessageContext().withStreamId("job-1");
  await fn.beginRequest(context, undefined as never);
  assert.equal(fn.getMessageId(context, undefined as never, undefined, "payload"), "job-1");
  assert.equal(fn.getMessageId(new MessageContext(), undefined as never, undefined, "payload"), "");
  await fn.endRequest(context, undefined as never, undefined, undefined);
});
