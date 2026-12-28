import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ProcessSequentialActivityB } from "#internal/functions/automation/process-sequential-activity-b.js";

void test("Returns expected typed job result", async () => {
  const context = new MessageContext();
  const collected: string[] = [];
  await new ProcessSequentialActivityB().map(
    context,
    undefined as never,
    "job-1",
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(collected, ["sequential:b:job-1"]);
});
