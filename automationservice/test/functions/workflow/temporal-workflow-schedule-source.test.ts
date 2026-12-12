import { makeTestStreamContext } from "../../support/stream.js";
import assert from "node:assert/strict";
import test from "node:test";

import {
  MessageContext,
  ScheduleBackend,
  makeScheduleTrigger
} from "@gorundebug/tsservicelib/runtime";

import { TemporalWorkflowScheduleSource } from "#internal/functions/workflow/temporal-workflow-schedule-source.js";

void test("TemporalWorkflowScheduleSource converts the trigger to a Workflow input", async (t) => {
  const function_ = new TemporalWorkflowScheduleSource();
  const collected: string[] = [];
  const trigger = makeScheduleTrigger(
    2,
    "workflow-schedule",
    "2026-08-25T00:00:00Z",
    "2026-08-25T00:00:01Z",
    ScheduleBackend.Temporal
  );

  const context = new MessageContext(t.signal);
  const sc = makeTestStreamContext<string, string, Error>(collected, []);
  const begun = function_.beginRequest(context, sc);
  await function_.consumeMessage(begun.context, sc, begun.state, trigger);
  function_.endRequest(begun.context, sc, undefined, begun.state);

  assert.deepEqual(collected, [`scheduled-workflow:workflow-schedule:${trigger.triggerId}`]);
});
