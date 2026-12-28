import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the job prefixed with fanout:a: before the Workflow splits into two branches. */
export class ProcessFanoutActivityA implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, "fanout:a:" + value);
  }
}

export class ProcessFanoutActivityADependencies {}

/** Construct ProcessFanoutActivityA once while the service graph is initialized. */
export function makeProcessFanoutActivityA(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessFanoutActivityADependencies | undefined
): Promise<ProcessFanoutActivityA> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessFanoutActivityA());
  });
}
