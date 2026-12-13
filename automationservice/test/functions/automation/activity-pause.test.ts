import assert from "node:assert/strict";
import test from "node:test";

import { ActivityPause } from "#internal/functions/automation/activity-pause.js";

void test("ActivityPause exposes its canonical function contract", () => {
  const function_ = new ActivityPause(100);
  assert.equal(typeof function_.duration, "function");
  assert.equal(typeof function_.delayError, "function");
});
