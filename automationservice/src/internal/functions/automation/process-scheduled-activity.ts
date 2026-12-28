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

/**
 * Record Activity progress with DurableCallHeartbeat, using the value processing: followed by
 * the job. Return the job prefixed with activity:processed:
 */
export class ProcessScheduledActivity implements MapFunction<string, string> {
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

export class ProcessScheduledActivityDependencies {}

/** Construct ProcessScheduledActivity once while the service graph is initialized. */
export function makeProcessScheduledActivity(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessScheduledActivityDependencies | undefined
): Promise<ProcessScheduledActivity> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessScheduledActivity());
  });
}
