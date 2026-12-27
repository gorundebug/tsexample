import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Observe the typed result returned by the Activity B fan-out branch. */
export class ObserveFanoutActivityB implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, value);
  }
}

/** Construct ObserveFanoutActivityB once while the service graph is initialized. */
export class ObserveFanoutActivityBDependencies {}

export async function makeObserveFanoutActivityB(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ObserveFanoutActivityBDependencies | undefined
): Promise<ObserveFanoutActivityB> {
  void context;
  void environment;

  return new ObserveFanoutActivityB();
}
