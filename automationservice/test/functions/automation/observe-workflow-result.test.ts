import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ObserveWorkflowResult } from "#internal/functions/automation/observe-workflow-result.js";

void test("Returns expected typed job result", async () => {
  const context = new MessageContext();
  const collected: string[] = [];
  await new ObserveWorkflowResult().map(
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
