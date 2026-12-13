import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, ServiceEnvironment, Stream } from "@gorundebug/tsservicelib/runtime";
import type {
  MapFunction,
} from "@gorundebug/tsservicelib/transformation";

import type { OrderState } from "#internal/types/index.generated.js";
import type { OrderProcessed } from "@gorundebug/model";

/** Create an OrderProcessed event from the final order state.
Preserve the order ID, status, and processing time. Count all item results and reserved items; for unsuccessful orders use the final status as the failure reason. */
export class MapToOrderProcessed implements MapFunction<OrderState, OrderProcessed> {
  public map(context: MessageContext, _stream: Stream, value: Readonly<OrderState>, out: Collector<OrderProcessed>): void | Promise<void> {
    const confirmedItems = value.confirmedItems.reduce(
      (count, item) => count + (item.reserved ? 1 : 0),
      0,
    );
    return out.out(context, {
      orderId: value.orderId,
      status: value.status,
      processedAt: value.processedAt,
      totalItems: value.confirmedItems.length,
      confirmedItems,
      failureReason: value.status === "CONFIRMED" ? "" : value.status,
    });
  }
}

/** Construct MapToOrderProcessed once while the service graph is initialized. */
export class MapToOrderProcessedDependencies {}

export async function makeMapToOrderProcessed(
  _context: MessageContext,
    _config: MapStreamConfig,
  _environment: ServiceEnvironment,
  _dependencies: MapToOrderProcessedDependencies | undefined,
): Promise<MapToOrderProcessed> {
  return new MapToOrderProcessed();
}
