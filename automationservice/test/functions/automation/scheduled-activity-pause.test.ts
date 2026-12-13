import assert from "node:assert/strict";
import test from "node:test";

import { ScheduledActivityPause } from "#internal/functions/automation/scheduled-activity-pause.js";

void test("ScheduledActivityPause exposes its canonical function contract", () => {
  const function_ = new ScheduledActivityPause(100);
  assert.equal(typeof function_.duration, "function");
  assert.equal(typeof function_.delayError, "function");
});
