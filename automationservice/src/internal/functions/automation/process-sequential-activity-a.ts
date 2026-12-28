import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the job prefixed with sequential:a: as the result of Activity A. */
export class ProcessSequentialActivityA implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, "sequential:a:" + value);
  }
}

export class ProcessSequentialActivityADependencies {}

/** Construct ProcessSequentialActivityA once while the service graph is initialized. */
export function makeProcessSequentialActivityA(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessSequentialActivityADependencies | undefined
): Promise<ProcessSequentialActivityA> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessSequentialActivityA());
  });
}
