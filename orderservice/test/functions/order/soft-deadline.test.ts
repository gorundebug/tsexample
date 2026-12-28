import assert from "node:assert/strict";
import test from "node:test";
import type {
  ConfigListener,
  DelayStreamConfig,
  RuntimeConfig,
  ServiceEnvironment
} from "@gorundebug/tsservicelib/runtime";

import { FunctionCollector, MessageContext, noopLogger } from "@gorundebug/tsservicelib/runtime";

import { SoftDeadline, makeSoftDeadline } from "#internal/functions/order/soft-deadline.js";
import type { Order } from "#internal/types/index.generated.js";
import { RecordingLogger } from "../../support/logger.js";
import { delayStream } from "../../support/stream.js";

const order = {
  id: "order-1",
  customerId: "customer-1",
  items: [],
  totalAmount: 0,
  createdAt: new Date(),
  traceId: ""
};

void test("SoftDeadline reserves the configured response margin", () => {
  const function_ = new SoftDeadline(200, noopLogger);
  const duration = function_.duration(new MessageContext().bounded(1_000), delayStream(200), order);
  assert.ok(duration >= 700 && duration <= 900, `unexpected duration ${String(duration)}ms`);
});

void test("SoftDeadline uses the configured duration without a request deadline", () => {
  assert.equal(new SoftDeadline(300, noopLogger).duration(new MessageContext(), delayStream(300), order), 300);
});

void test("SoftDeadline clamps a margin beyond the request deadline to zero", () => {
  assert.equal(
    new SoftDeadline(5000, noopLogger).duration(new MessageContext().bounded(100), delayStream(5_000), order),
    0
  );
});

void test("SoftDeadline logs a failed delay and emits nothing", () => {
  const logger = new RecordingLogger();
  const failure = new Error("timer failed");
  const collected: Order[] = [];
  new SoftDeadline(200, logger).delayError(
    new MessageContext(),
    delayStream(200),
    order,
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
  const fn = await makeSoftDeadline(new MessageContext(), config(250), environment, undefined);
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
