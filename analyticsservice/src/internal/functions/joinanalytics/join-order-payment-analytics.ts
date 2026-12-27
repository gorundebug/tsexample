import type { JoinStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { JoinFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";

/** Join matching order and payment analytics events and emit their combined total. */
export class JoinOrderPaymentAnalytics implements JoinFunction<
  string,
  AnalyticsEvent,
  AnalyticsEvent,
  AnalyticsResult
> {
  public async join(
    context: MessageContext,
    _stream: Stream,
    key: string,
    left: readonly Readonly<AnalyticsEvent>[],
    right: readonly Readonly<AnalyticsEvent>[],
    out: Collector<AnalyticsResult>,
    error: Error | undefined
  ): Promise<boolean> {
    if (error !== undefined) return false;
    if (left.length === 0 || right.length === 0) return false;
    await out.out(context, { key, total: left[0]!.value + right[0]!.value, kind: "join" });
    return true;
  }
}

/** Construct JoinOrderPaymentAnalytics asynchronously while the service graph is initialized. */
export class JoinOrderPaymentAnalyticsDependencies {}

export async function makeJoinOrderPaymentAnalytics(
  context: MessageContext,
  _config: JoinStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: JoinOrderPaymentAnalyticsDependencies | undefined
): Promise<JoinOrderPaymentAnalytics> {
  void context;
  void environment;
  return new JoinOrderPaymentAnalytics();
}
