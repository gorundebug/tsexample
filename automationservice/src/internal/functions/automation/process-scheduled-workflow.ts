import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Return the visible result of one scheduled Workflow execution. */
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

/** Construct ProcessScheduledWorkflow once while the service graph is initialized. */
export class ProcessScheduledWorkflowDependencies {}

export async function makeProcessScheduledWorkflow(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessScheduledWorkflowDependencies | undefined
): Promise<ProcessScheduledWorkflow> {
  void context;
  void environment;

  return new ProcessScheduledWorkflow();
}
