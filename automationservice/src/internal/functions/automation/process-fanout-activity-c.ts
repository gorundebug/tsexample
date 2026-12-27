import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return Activity C's typed fan-out result. */
export class ProcessFanoutActivityC implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, "fanout:c:" + value);
  }
}

/** Construct ProcessFanoutActivityC once while the service graph is initialized. */
export class ProcessFanoutActivityCDependencies {}

export async function makeProcessFanoutActivityC(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessFanoutActivityCDependencies | undefined
): Promise<ProcessFanoutActivityC> {
  void context;
  void environment;

  return new ProcessFanoutActivityC();
}
