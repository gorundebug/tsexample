import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ScheduledWorkflowPause } from "#internal/functions/automation/scheduled-workflow-pause.js";
import { RecordingLogger } from "../../support/logger.js";

void test("Uses configured delay and logs failed work", () => {
  const logger = new RecordingLogger();
  const fn = new ScheduledWorkflowPause(250, logger);
  const context = new MessageContext();
  assert.equal(fn.duration(context, undefined as never, "job-1"), 250);
  const collected: string[] = [];
  const failure = new Error("failed");
  fn.delayError(
    context,
    undefined as never,
    "job-1",
    failure,
    new FunctionCollector((_context, value) => {
      collected.push(value);
    })
  );
  assert.deepEqual(collected, []);
  assert.deepEqual(logger.errors, [failure]);
});
