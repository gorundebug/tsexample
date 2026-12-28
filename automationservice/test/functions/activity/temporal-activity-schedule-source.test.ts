import { makeTestStreamContext } from "../../support/stream.js";
import assert from "node:assert/strict";
import test from "node:test";

import {
  DurableCallContext,
  MessageContext,
  ScheduleBackend,
  makeScheduleTrigger
} from "@gorundebug/tsservicelib/runtime";

import { TemporalActivityScheduleSource } from "#internal/functions/activity/temporal-activity-schedule-source.js";

void test("TemporalActivityScheduleSource converts the trigger to an Activity input", async (t) => {
  const function_ = new TemporalActivityScheduleSource();
  const collected: string[] = [];
  const trigger = makeScheduleTrigger(
    1,
    "activity-schedule",
    "2026-08-25T00:00:00Z",
    "2026-08-25T00:00:01Z",
    ScheduleBackend.Temporal
  );

  const heartbeats: unknown[] = [];
  const context = new MessageContext(t.signal).withDurableCallContext(
    new DurableCallContext("activity-1", "Activity", {
      heartbeat: (value) => heartbeats.push(value)
    })
  );
  const sc = makeTestStreamContext<string, string, Error>(collected, []);
  const begun = function_.beginRequest(context, sc);
  await function_.consumeMessage(begun.context, sc, begun.state, trigger);
  function_.endRequest(begun.context, sc, undefined, begun.state);

  assert.deepEqual(heartbeats, [`scheduled:${trigger.triggerId}`]);
  assert.deepEqual(collected, [`scheduled-activity:activity-schedule:${trigger.triggerId}`]);
});
