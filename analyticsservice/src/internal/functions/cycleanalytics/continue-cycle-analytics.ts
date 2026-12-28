import type { FilterStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { FilterFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent } from "#internal/types/index.generated.js";

/** Keep intermediate analytics events whose cycle counter is below three. */
export class ContinueCycleAnalytics implements FilterFunction<AnalyticsEvent> {
  public filter(context: MessageContext, stream: Stream, value: Readonly<AnalyticsEvent>): boolean {
    void context;
    void stream;
    return value.value < 3;
  }
}

/** Construct ContinueCycleAnalytics asynchronously while the service graph is initialized. */
export class ContinueCycleAnalyticsDependencies {}

export function makeContinueCycleAnalytics(
  context: MessageContext,
  _config: FilterStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ContinueCycleAnalyticsDependencies | undefined
): Promise<ContinueCycleAnalytics> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ContinueCycleAnalytics());
  });
}
