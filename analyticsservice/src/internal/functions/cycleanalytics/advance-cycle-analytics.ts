import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent } from "#internal/types/index.generated.js";

/** Increment the cycle counter while preserving the analytics event identity. */
export class AdvanceCycleAnalytics implements MapFunction<AnalyticsEvent, AnalyticsEvent> {
  public map(
    context: MessageContext,
    stream: Stream,
    value: Readonly<AnalyticsEvent>,
    out: Collector<AnalyticsEvent>
  ): void | Promise<void> {
    void stream;
    return out.out(context, { key: value.key, value: value.value + 1, kind: value.kind });
  }
}

/** Construct AdvanceCycleAnalytics asynchronously while the service graph is initialized. */
export class AdvanceCycleAnalyticsDependencies {}

export function makeAdvanceCycleAnalytics(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: AdvanceCycleAnalyticsDependencies | undefined
): Promise<AdvanceCycleAnalytics> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new AdvanceCycleAnalytics());
  });
}
