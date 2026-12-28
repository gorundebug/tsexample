import type { MultiJoinStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  Logger,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { err } from "@gorundebug/tsservicelib/runtime/graph";
import type { MultiJoinFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";

/** Combine matching order, payment, and shipment analytics events. */
export class MultiJoinAnalyticsEvents implements MultiJoinFunction<
  string,
  AnalyticsEvent,
  AnalyticsResult
> {
  readonly #logger: Logger;

  public constructor(logger: Logger) {
    this.#logger = logger;
  }

  public async multiJoin(
    context: MessageContext,
    _stream: Stream,
    key: string,
    values: readonly [readonly Readonly<AnalyticsEvent>[], ...(readonly (readonly unknown[])[])],
    out: Collector<AnalyticsResult>,
    error: Error | undefined
  ): Promise<boolean> {
    if (error !== undefined) {
      this.#logger.error(context, "join of analytics events failed", err(error));
      return false;
    }
    if (values.length !== 3) return false;
    const order = values[0][0];
    const payment = values[1]?.[0] as Readonly<AnalyticsEvent> | undefined;
    const shipment = values[2]?.[0] as Readonly<AnalyticsEvent> | undefined;
    if (order === undefined || payment === undefined || shipment === undefined) return false;
    await out.out(context, {
      key,
      total: order.value + payment.value + shipment.value,
      kind: "multi"
    });
    return true;
  }
}

/** Construct MultiJoinAnalyticsEvents asynchronously while the service graph is initialized. */
export class MultiJoinAnalyticsEventsDependencies {}

export function makeMultiJoinAnalyticsEvents(
  context: MessageContext,
  _config: MultiJoinStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: MultiJoinAnalyticsEventsDependencies | undefined
): Promise<MultiJoinAnalyticsEvents> {
  void context;
  return new Promise((resolve) => {
    resolve(new MultiJoinAnalyticsEvents(environment.log()));
  });
}
