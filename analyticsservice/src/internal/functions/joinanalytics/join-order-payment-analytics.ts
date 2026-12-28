import type { JoinStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  Logger,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { err } from "@gorundebug/tsservicelib/runtime/graph";
import type { JoinFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";

/** Join matching order and payment analytics events and emit their combined total. */
export class JoinOrderPaymentAnalytics implements JoinFunction<
  string,
  AnalyticsEvent,
  AnalyticsEvent,
  AnalyticsResult
> {
  readonly #logger: Logger;

  public constructor(logger: Logger) {
    this.#logger = logger;
  }

  public async join(
    context: MessageContext,
    _stream: Stream,
    key: string,
    left: readonly Readonly<AnalyticsEvent>[],
    right: readonly Readonly<AnalyticsEvent>[],
    out: Collector<AnalyticsResult>,
    error: Error | undefined
  ): Promise<boolean> {
    if (error !== undefined) {
      this.#logger.error(context, "join of order and payment failed", err(error));
      return false;
    }
    const [order] = left;
    const [payment] = right;
    if (order === undefined || payment === undefined) return false;
    await out.out(context, { key, total: order.value + payment.value, kind: "join" });
    return true;
  }
}

/** Construct JoinOrderPaymentAnalytics asynchronously while the service graph is initialized. */
export class JoinOrderPaymentAnalyticsDependencies {}

export function makeJoinOrderPaymentAnalytics(
  context: MessageContext,
  _config: JoinStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: JoinOrderPaymentAnalyticsDependencies | undefined
): Promise<JoinOrderPaymentAnalytics> {
  void context;
  return new Promise((resolve) => {
    resolve(new JoinOrderPaymentAnalytics(environment.log()));
  });
}
