import type { ProcessStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream,
  Int64CounterVec
} from "@gorundebug/tsservicelib/runtime";
import type { ProcessFunction } from "@gorundebug/tsservicelib/transformation";

import type { OrderProcessed } from "@gorundebug/model";

/**
 * Count successful and unsuccessful order result events using the event ID to recognize
 * redelivery, then return every event unchanged for acknowledgement.
 *
 * Identities are kept in a local FIFO window of 65536; eviction, restart or partition
 * reassignment may recount older events.
 */
export class CountOrderProcessed implements ProcessFunction<OrderProcessed, OrderProcessed, Error> {
  readonly #ordersTotal: Int64CounterVec;
  readonly #seen = new Set<string>();

  public constructor(ordersTotal: Int64CounterVec) {
    this.#ordersTotal = ordersTotal;
  }

  public process(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<OrderProcessed>,
    out: Collector<OrderProcessed>,
    _errorOut: Collector<Error>
  ): void | Promise<void> {
    if (!this.#seen.has(value.eventId)) {
      if (this.#seen.size === 65536) {
        const oldest = this.#seen.values().next();
        if (!oldest.done) this.#seen.delete(oldest.value);
      }
      this.#seen.add(value.eventId);
      const result = value.status === "CONFIRMED" ? "successful" : "unsuccessful";
      this.#ordersTotal.with({ result }).inc(context);
    }
    return out.out(context, value);
  }
}

export class CountOrderProcessedDependencies {}

/** Construct CountOrderProcessed once while the service graph is initialized. */
export function makeCountOrderProcessed(
  _context: MessageContext,
  _config: ProcessStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: CountOrderProcessedDependencies | undefined
): Promise<CountOrderProcessed> {
  return new Promise((resolve) => {
    const counter = environment
      .metrics()
      .scope("analytics")
      .counterVec(
        "orders_total",
        "Distinct order result events observed by result (recent ID window)"
      );
    resolve(new CountOrderProcessed(counter));
  });
}
