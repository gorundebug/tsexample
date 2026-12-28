import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";

/**
 * Return a substream analytics result that keeps the event key and has twice the event value as
 * its total.
 */
export class BuildSubstreamAnalyticsResult implements MapFunction<AnalyticsEvent, AnalyticsResult> {
  public map(
    context: MessageContext,
    stream: Stream,
    value: Readonly<AnalyticsEvent>,
    out: Collector<AnalyticsResult>
  ): void | Promise<void> {
    void stream;
    return out.out(context, {
      key: value.key,
      total: value.value * 2,
      kind: "substream"
    });
  }
}

/** Construct BuildSubstreamAnalyticsResult asynchronously while the service graph is initialized. */
export class BuildSubstreamAnalyticsResultDependencies {}

export function makeBuildSubstreamAnalyticsResult(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: BuildSubstreamAnalyticsResultDependencies | undefined
): Promise<BuildSubstreamAnalyticsResult> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new BuildSubstreamAnalyticsResult());
  });
}
