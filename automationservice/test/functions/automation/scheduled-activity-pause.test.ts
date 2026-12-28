import assert from "node:assert/strict";
import test from "node:test";
import type {
  ConfigListener,
  DelayStreamConfig,
  RuntimeConfig,
  ServiceEnvironment
} from "@gorundebug/tsservicelib/runtime";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import { ScheduledActivityPause, makeScheduledActivityPause } from "#internal/functions/automation/scheduled-activity-pause.js";
import { RecordingLogger } from "../../support/logger.js";

void test("Uses configured delay and logs failed work", () => {
  const logger = new RecordingLogger();
  const fn = new ScheduledActivityPause(250, logger);
  const context = new MessageContext();
  assert.equal(fn.duration(context, undefined as never, "job-1"), 250);
  const collected: string[] = [];
  const failure = new Error("failed");
  fn.delayError(
    context,
    undefined as never,
    "job-1",
    failure,
    new FunctionCollector((_context, value) => {
      collected.push(value);
    })
  );
  assert.deepEqual(collected, []);
  assert.deepEqual(logger.errors, [failure]);
});

void test("Configuration reload changes the duration only after verification", async () => {
  const config = (duration: number) =>
    ({ id: 7, name: "delay", type: "Delay", duration }) as unknown as DelayStreamConfig;
  const snapshot = (stream: unknown) =>
    ({ streamById: (id: number) => (id === 7 ? stream : undefined) }) as unknown as RuntimeConfig;
  const listeners: ConfigListener[] = [];
  const environment = {
    log: () => new RecordingLogger(),
    registerConfigListener: (listener: ConfigListener) => {
      listeners.push(listener);
    }
  } as unknown as ServiceEnvironment;
  const fn = await makeScheduledActivityPause(new MessageContext(), config(250), environment, undefined);
  const listener = listeners.at(0);
  assert.ok(listener !== undefined);

  assert.equal(listener.verifyConfig(snapshot(config(400))), undefined);
  assert.equal(fn.delayMs, 250);
  listener.applyConfig(snapshot(config(400)));
  assert.equal(fn.delayMs, 400);

  assert.ok(listener.verifyConfig(snapshot(undefined)) instanceof Error);
  assert.ok(listener.verifyConfig(snapshot({ id: 7, name: "delay", type: "Map" })) instanceof Error);
  assert.equal(fn.delayMs, 400);
});
