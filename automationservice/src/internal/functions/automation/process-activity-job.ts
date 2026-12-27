import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { durableCallHeartbeat } from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Record Activity progress with DurableCallHeartbeat and return the processed job result. */
export class ProcessActivityJob implements MapFunction<string, string> {
  public async map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): Promise<void> {
    durableCallHeartbeat(context, `processing:${value}`);
    await out.out(context, `activity:processed:${value}`);
  }
}

/** Construct ProcessActivityJob once while the service graph is initialized. */
export class ProcessActivityJobDependencies {}

export async function makeProcessActivityJob(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessActivityJobDependencies | undefined
): Promise<ProcessActivityJob> {
  void context;
  void environment;

  return new ProcessActivityJob();
}
