import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { SubStream } from "@gorundebug/tsservicelib/runtime/graph";
import { SubStreamCollectorFunc } from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

import type { AnalyticsEvent, AnalyticsResult } from "#internal/types/index.generated.js";

/** Invoke the service-local analytics SubStream and emit its returned result. */
export class InvokeAnalyticsSubstream implements MapFunction<AnalyticsEvent, AnalyticsResult> {
  public constructor(private readonly substream: SubStream<AnalyticsEvent, AnalyticsResult>) {}

  public map(
    context: MessageContext,
    stream: Stream,
    value: Readonly<AnalyticsEvent>,
    out: Collector<AnalyticsResult>
  ): void | Promise<void> {
    void stream;
    return this.substream.consume(
      context,
      value,
      new SubStreamCollectorFunc(async (resultContext, result) => {
        await out.out(resultContext, result);
        return true;
      })
    );
  }
}

/** Construct InvokeAnalyticsSubstream asynchronously while the service graph is initialized. */
export class InvokeAnalyticsSubstreamDependencies {
  public constructor(
    public readonly analyzeAnalyticsSubstream: SubStream<AnalyticsEvent, AnalyticsResult>
  ) {}
}

export function makeInvokeAnalyticsSubstream(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  dependencies: InvokeAnalyticsSubstreamDependencies | undefined
): Promise<InvokeAnalyticsSubstream> {
  void context;
  void environment;
  return new Promise((resolve) => {
    if (dependencies?.analyzeAnalyticsSubstream === undefined) {
      throw new Error("analytics SubStream is required");
    }
    resolve(new InvokeAnalyticsSubstream(dependencies.analyzeAnalyticsSubstream));
  });
}
