import assert from "node:assert/strict";
import test from "node:test";
import {
  MessageContext,
  ScheduleBackend,
  makeScheduleTrigger
} from "@gorundebug/tsservicelib/runtime";
import { makeTestStreamContext } from "../../support/stream.js";
import { AnalyticsScheduleSource } from "#internal/functions/cron/analytics-schedule-source.js";

void test("AnalyticsScheduleSource maps the trigger through the ordinary source context", async (t) => {
  const function_ = new AnalyticsScheduleSource();
  const collected: string[] = [];
  const context = new MessageContext(t.signal);
  const sc = makeTestStreamContext<string, string, Error>(collected, []);
  const trigger = makeScheduleTrigger(
    1,
    "analytics",
    "2026-12-12T00:00:00Z",
    "2026-12-12T00:00:00Z",
    ScheduleBackend.Local
  );
  const begun = function_.beginRequest(context, sc);
  await function_.consumeMessage(begun.context, sc, begun.state, trigger);
  function_.endRequest(begun.context, sc, undefined, begun.state);
  assert.deepEqual(collected, [`analytics:analytics:${trigger.triggerId}`]);
});
