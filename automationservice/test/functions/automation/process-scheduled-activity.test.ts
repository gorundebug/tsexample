import assert from "node:assert/strict";
import test from "node:test";
import {
  DurableCallContext,
  FunctionCollector,
  MessageContext
} from "@gorundebug/tsservicelib/runtime";
import { ProcessScheduledActivity } from "#internal/functions/automation/process-scheduled-activity.js";

void test("Records heartbeat and emits processed result", async () => {
  const heartbeats: unknown[] = [];
  const collected: string[] = [];
  const context = new MessageContext().withDurableCallContext(
    new DurableCallContext("activity-1", "Activity", {
      heartbeat: (value) => heartbeats.push(value)
    })
  );
  await new ProcessScheduledActivity().map(
    context,
    undefined as never,
    "job-1",
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(heartbeats, ["processing:job-1"]);
  assert.deepEqual(collected, ["activity:processed:job-1"]);
});
