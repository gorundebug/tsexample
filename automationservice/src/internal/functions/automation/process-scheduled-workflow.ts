import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the scheduled Workflow job prefixed with workflow:processed: */
export class ProcessScheduledWorkflow implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, `workflow:processed:${value}`);
  }
}

export class ProcessScheduledWorkflowDependencies {}

/** Construct ProcessScheduledWorkflow once while the service graph is initialized. */
export function makeProcessScheduledWorkflow(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessScheduledWorkflowDependencies | undefined
): Promise<ProcessScheduledWorkflow> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessScheduledWorkflow());
  });
}
