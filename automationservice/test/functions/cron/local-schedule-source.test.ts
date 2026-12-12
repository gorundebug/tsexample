import { makeTestStreamContext } from "../../support/stream.js";
import assert from "node:assert/strict";
import test from "node:test";

import {
  MessageContext,
  ScheduleBackend,
  makeScheduleTrigger
} from "@gorundebug/tsservicelib/runtime";

import { LocalScheduleSource } from "#internal/functions/cron/local-schedule-source.js";

void test("LocalScheduleSource converts the trigger to the input value", async (t) => {
  const function_ = new LocalScheduleSource();
  const collected: string[] = [];
  const trigger = makeScheduleTrigger(
    1,
    "local-cleanup",
    "2026-08-24T00:00:00Z",
    "2026-08-24T00:00:01Z",
    ScheduleBackend.Local
  );

  const context = new MessageContext(t.signal);
  const sc = makeTestStreamContext<string, string, Error>(collected, []);
  const begun = function_.beginRequest(context, sc);
  await function_.consumeMessage(begun.context, sc, begun.state, trigger);
  function_.endRequest(begun.context, sc, undefined, begun.state);

  assert.deepEqual(collected, ["local:local-cleanup:" + trigger.triggerId]);
});
