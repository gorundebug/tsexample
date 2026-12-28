import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the job prefixed with sequential:b: as the result of Activity B. */
export class ProcessSequentialActivityB implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, "sequential:b:" + value);
  }
}

export class ProcessSequentialActivityBDependencies {}

/** Construct ProcessSequentialActivityB once while the service graph is initialized. */
export function makeProcessSequentialActivityB(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessSequentialActivityBDependencies | undefined
): Promise<ProcessSequentialActivityB> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessSequentialActivityB());
  });
}
