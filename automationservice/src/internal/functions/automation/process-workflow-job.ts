import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { temporalContinueAsNew } from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/**
 * Continue the Workflow as new once with the job prefixed with continued: and then return the
 * job without this prefix, prefixed with workflow:processed:
 */
export class ProcessWorkflowJob implements MapFunction<string, string> {
  public async map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): Promise<void> {
    const continuedPrefix = "continued:";
    if (!value.includes(continuedPrefix)) {
      temporalContinueAsNew(context, `${continuedPrefix}${value}`);
    }
    await out.out(context, `workflow:processed:${value.replace(continuedPrefix, "")}`);
  }
}

export class ProcessWorkflowJobDependencies {}

/** Construct ProcessWorkflowJob once while the service graph is initialized. */
export function makeProcessWorkflowJob(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ProcessWorkflowJobDependencies | undefined
): Promise<ProcessWorkflowJob> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ProcessWorkflowJob());
  });
}
