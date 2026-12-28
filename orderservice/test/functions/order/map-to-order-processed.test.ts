import assert from "node:assert/strict";
import test from "node:test";

import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";

import type { OrderProcessed } from "@gorundebug/model";
import { MapToOrderProcessed } from "#internal/functions/order/map-to-order-processed.js";
import { TestStream } from "../../support/stream.js";

void test("MapToOrderProcessed preserves state and counts reserved items", async () => {
  const function_ = new MapToOrderProcessed();
  const events: OrderProcessed[] = [];
  const processedAt = new Date("2026-08-16T12:30:00.000Z");

  await function_.map(
    new MessageContext(),
    new TestStream(),
    {
      orderId: "order-123",
      status: "PARTIALLY_CONFIRMED",
      processedAt,
      totalAmount: 10,
      confirmedItems: [
        {
          orderId: "order-123",
          itemId: "one",
          sku: "A",
          requestedQty: 1,
          availableQty: 1,
          reserved: true,
          status: "CONFIRMED",
          unitPrice: 5,
          error: ""
        },
        {
          orderId: "order-123",
          itemId: "two",
          sku: "B",
          requestedQty: 1,
          availableQty: 0,
          reserved: false,
          status: "OUT_OF_STOCK",
          unitPrice: 5,
          error: ""
        }
      ]
    },
    new FunctionCollector((_context, value) => {
      events.push(value);
    })
  );

  assert.deepEqual(events, [
    {
      orderId: "order-123",
      eventId: "9:order-1235:items3:one3:two",
      status: "PARTIALLY_CONFIRMED",
      processedAt,
      totalItems: 2,
      confirmedItems: 1,
      failureReason: "PARTIALLY_CONFIRMED"
    }
  ]);
});

async function eventOf(status: string, itemIds: readonly string[]): Promise<OrderProcessed> {
  const events: OrderProcessed[] = [];
  await new MapToOrderProcessed().map(
    new MessageContext(),
    new TestStream(),
    {
      orderId: "order-1",
      status,
      processedAt: new Date("2026-08-16T12:30:00.000Z"),
      totalAmount: 0,
      confirmedItems: itemIds.map((itemId) => ({
        orderId: "order-1",
        itemId,
        sku: "SKU-001",
        requestedQty: 1,
        availableQty: 1,
        reserved: true,
        status: "CONFIRMED",
        unitPrice: 5,
        error: ""
      }))
    },
    new FunctionCollector((_context, value) => {
      events.push(value);
    })
  );
  const event = events.at(0);
  assert.ok(event !== undefined);
  assert.equal(events.length, 1);
  return event;
}

void test("MapToOrderProcessed keeps the event ID of a confirmed order on replay", async () => {
  const event = await eventOf("CONFIRMED", ["item-2", "item-1"]);
  const replay = await eventOf("CONFIRMED", ["item-1", "item-2"]);
  assert.equal(event.eventId, "7:order-15:items6:item-16:item-2");
  assert.equal(replay.eventId, event.eventId);
  assert.equal(event.confirmedItems, 2);
  assert.equal(event.failureReason, "");
});

void test("MapToOrderProcessed gives a timeout its own event ID", async () => {
  const event = await eventOf("TIMED_OUT", []);
  assert.equal(event.eventId, "7:order-17:timeout");
  assert.deepEqual(event.processedAt, new Date("2026-08-16T12:30:00.000Z"));
  assert.equal(event.totalItems, 0);
  assert.equal(event.failureReason, "TIMED_OUT");
});
