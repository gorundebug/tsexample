import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Preserve the result returned through the on-demand Activity endpoint. */
export class ObserveActivityResult implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, value);
  }
}

export class ObserveActivityResultDependencies {}

/** Construct ObserveActivityResult once while the service graph is initialized. */
export function makeObserveActivityResult(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ObserveActivityResultDependencies | undefined
): Promise<ObserveActivityResult> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ObserveActivityResult());
  });
}
