import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ProcessFanoutActivityA } from "#internal/functions/automation/process-fanout-activity-a.js";

void test("Returns expected typed job result", async () => {
  const context = new MessageContext();
  const collected: string[] = [];
  await new ProcessFanoutActivityA().map(
    context,
    undefined as never,
    "job-1",
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(collected, ["fanout:a:job-1"]);
});
