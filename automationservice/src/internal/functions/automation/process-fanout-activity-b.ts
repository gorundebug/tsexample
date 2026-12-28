import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the job prefixed with fanout:b: as the result of Activity B. */
export class ProcessFanoutActivityB implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, "fanout:b:" + value);
  }
}

export class ProcessFanoutActivityBDependencies {}

/** Construct ProcessFanoutActivityB once while the service graph is initialized. */
export function makeProcessFanoutActivityB(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessFanoutActivityBDependencies | undefined
): Promise<ProcessFanoutActivityB> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessFanoutActivityB());
  });
}
