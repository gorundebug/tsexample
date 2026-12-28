import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ProcessFanoutActivityC } from "#internal/functions/automation/process-fanout-activity-c.js";

void test("Returns expected typed job result", async () => {
  const context = new MessageContext();
  const collected: string[] = [];
  await new ProcessFanoutActivityC().map(
    context,
    undefined as never,
    "job-1",
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(collected, ["fanout:c:job-1"]);
});
