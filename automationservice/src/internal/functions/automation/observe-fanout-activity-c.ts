import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Observe the typed result returned by the Activity C fan-out branch. */
export class ObserveFanoutActivityC implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, value);
  }
}

/** Construct ObserveFanoutActivityC once while the service graph is initialized. */
export class ObserveFanoutActivityCDependencies {}

export async function makeObserveFanoutActivityC(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ObserveFanoutActivityCDependencies | undefined
): Promise<ObserveFanoutActivityC> {
  void context;
  void environment;

  return new ObserveFanoutActivityC();
}
