import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

import type { OrderItemResult } from "@gorundebug/model";
import type { InventoryFailure } from "../../types/inventory-failure.js";

/**
 * When inventory processing fails, return an OUT_OF_STOCK result with the available quantity
 * reported by the inventory check.
 * Preserve the order and item identity, requested quantity and unit price, and add the message
 * that inventory is out of stock.
 */
export class GetInventoryItemError implements MapFunction<InventoryFailure, OrderItemResult> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<InventoryFailure>,
    out: Collector<OrderItemResult>
  ): void | Promise<void> {
    const failure = value;
    return out.out(context, {
      orderId: failure.item.orderId,
      itemId: failure.item.itemId,
      sku: failure.item.sku,
      requestedQty: failure.item.quantity,
      availableQty: failure.availableQty,
      reserved: false,
      status: "OUT_OF_STOCK",
      unitPrice: failure.item.unitPrice,
      error: "inventory is out of stock"
    });
  }
}

/** Construct GetInventoryItemError asynchronously while the service graph is initialized. */
export class GetInventoryItemErrorDependencies {}

export function makeGetInventoryItemError(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: GetInventoryItemErrorDependencies | undefined
): Promise<GetInventoryItemError> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new GetInventoryItemError());
  });
}
