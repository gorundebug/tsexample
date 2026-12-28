import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ObserveActivityResult } from "#internal/functions/automation/observe-activity-result.js";

void test("Returns expected typed job result", async () => {
  const context = new MessageContext();
  const collected: string[] = [];
  await new ObserveActivityResult().map(
    context,
    undefined as never,
    "job-1",
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(collected, ["job-1"]);
});
