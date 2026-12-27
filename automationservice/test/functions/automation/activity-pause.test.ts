import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ActivityPause } from "#internal/functions/automation/activity-pause.js";

void test("Uses configured delay and discards failed work", async () => {
  const fn = new ActivityPause(250);
  const context = new MessageContext();
  assert.equal(fn.duration(context, undefined!, "job-1"), 250);
  const collected: string[] = [];
  fn.delayError(
    context,
    undefined!,
    "job-1",
    new Error("failed"),
    new FunctionCollector((_context, value) => {
      collected.push(value);
    })
  );
  assert.deepEqual(collected, []);
});
