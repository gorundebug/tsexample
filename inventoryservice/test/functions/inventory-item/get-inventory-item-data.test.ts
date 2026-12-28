import assert from "node:assert/strict";
import test from "node:test";

import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";

import type { InventoryFailure } from "../../../src/internal/types/inventory-failure.js";
import type { OrderItemResult } from "@gorundebug/model";
import { GetInventoryItemData } from "#internal/functions/inventory-item/get-inventory-item-data.js";
import { TestTypedStream } from "../../support/stream.js";

void test("GetInventoryItemData reserves available stock", async () => {
  const function_ = new GetInventoryItemData({ "SKU-001": 10 });
  const results: OrderItemResult[] = [];
  const errors: InventoryFailure[] = [];

  await function_.process(
    new MessageContext(),
    new TestTypedStream(),
    { orderId: "order-1", itemId: "item-1", sku: "SKU-001", quantity: 3, unitPrice: 12.5 },
    new FunctionCollector((_context, value) => {
      results.push(value);
    }),
    new FunctionCollector((_context, value) => {
      errors.push(value);
    })
  );

  assert.deepEqual(errors, []);
  assert.deepEqual(results, [
    {
      orderId: "order-1",
      itemId: "item-1",
      sku: "SKU-001",
      requestedQty: 3,
      availableQty: 3,
      reserved: true,
      status: "CONFIRMED",
      unitPrice: 12.5,
      error: ""
    }
  ]);
});

void test("GetInventoryItemData reports current stock without overdrawing it", async () => {
  const function_ = new GetInventoryItemData({ "SKU-001": 2 });
  const results: OrderItemResult[] = [];
  const errors: InventoryFailure[] = [];
  const out = new FunctionCollector<OrderItemResult>((_context, value) => {
    results.push(value);
  });
  const errorOut = new FunctionCollector<InventoryFailure>((_context, value) => {
    errors.push(value);
  });

  await function_.process(
    new MessageContext(),
    new TestTypedStream(),
    { orderId: "order-1", itemId: "item-1", sku: "SKU-001", quantity: 3, unitPrice: 2 },
    out,
    errorOut
  );
  await function_.process(
    new MessageContext(),
    new TestTypedStream(),
    { orderId: "order-2", itemId: "item-2", sku: "SKU-001", quantity: 2, unitPrice: 2 },
    out,
    errorOut
  );

  assert.equal(errors.length, 1);
  const rejected = errors.at(0);
  assert.ok(rejected !== undefined);
  assert.equal(rejected.availableQty, 2);
  assert.deepEqual(rejected.item, {
    orderId: "order-1",
    itemId: "item-1",
    sku: "SKU-001",
    quantity: 3,
    unitPrice: 2
  });
  assert.equal(results.length, 1);
  const accepted = results.at(0);
  assert.ok(accepted !== undefined);
  assert.equal(accepted.reserved, true);
});

for (const [sku, stock] of [
  ["SKU-001", 100],
  ["SKU-002", 50],
  ["SKU-003", 25],
  ["UNKNOWN", 0]
] as const) {
  void test(`GetInventoryItemData starts with ${String(stock)} units of ${sku}`, async () => {
    const results: OrderItemResult[] = [];
    const errors: InventoryFailure[] = [];
    await new GetInventoryItemData().process(
      new MessageContext(),
      new TestTypedStream(),
      { orderId: "order-1", itemId: "item-1", sku, quantity: stock + 1, unitPrice: 1 },
      new FunctionCollector((_context, value) => {
        results.push(value);
      }),
      new FunctionCollector((_context, value) => {
        errors.push(value);
      })
    );
    assert.deepEqual(results, []);
    assert.deepEqual(
      errors.map((error) => error.availableQty),
      [stock]
    );
  });
}

void test("GetInventoryItemData does not overdraw stock for concurrent orders", async () => {
  const function_ = new GetInventoryItemData({ "SKU-001": 25 });
  const results: OrderItemResult[] = [];
  const errors: InventoryFailure[] = [];
  const out = new FunctionCollector<OrderItemResult>((_context, value) => {
    results.push(value);
  });
  const errorOut = new FunctionCollector<InventoryFailure>((_context, value) => {
    errors.push(value);
  });
  await Promise.all(
    Array.from({ length: 40 }, async (_, index) => {
      await function_.process(
        new MessageContext(),
        new TestTypedStream(),
        {
          orderId: "order-1",
          itemId: `item-${String(index)}`,
          sku: "SKU-001",
          quantity: 1,
          unitPrice: 1
        },
        out,
        errorOut
      );
    })
  );
  assert.equal(results.length, 25);
  assert.equal(errors.length, 15);
});
