import assert from "node:assert/strict";
import test from "node:test";
import { FunctionCollector, MessageContext } from "@gorundebug/tsservicelib/runtime";
import type { OrderItemResult } from "@gorundebug/model";
import { GetInventoryItemError } from "#internal/functions/inventory-item/get-inventory-item-error.js";

void test("Preserves request identity and reports inventory shortage", async () => {
  const context = new MessageContext();
  const collected: OrderItemResult[] = [];
  const failure = {
    item: { orderId: "order-1", itemId: "item-1", sku: "SKU-1", quantity: 3, unitPrice: 12.5 },
    availableQty: 2
  };
  await new GetInventoryItemError().map(
    context,
    undefined as never,
    failure,
    new FunctionCollector((actualContext, value) => {
      assert.equal(actualContext, context);
      collected.push(value);
    })
  );
  assert.deepEqual(collected, [
    {
      orderId: "order-1",
      itemId: "item-1",
      sku: "SKU-1",
      requestedQty: 3,
      availableQty: 2,
      reserved: false,
      status: "OUT_OF_STOCK",
      unitPrice: 12.5,
      error: "inventory is out of stock"
    }
  ]);
});
