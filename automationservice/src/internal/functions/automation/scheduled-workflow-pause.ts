import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, RuntimeEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Use the official Temporal Workflow timer for a scheduled Workflow. */
export class ScheduledWorkflowPause implements DelayFunction<string> {
  public duration(_context: MessageContext, stream: Stream, _value: Readonly<string>): number {
    return requireDelayStreamConfig(stream.config()).duration;
  }

  public delayError(
    _context: MessageContext,
    _stream: Stream,
    _value: Readonly<string>,
    _error: unknown,
    _out: Collector<string>
  ): void {}
}

/** Construct ScheduledWorkflowPause once while the service graph is initialized. */
export class ScheduledWorkflowPauseDependencies {}

export async function makeScheduledWorkflowPause(
  context: MessageContext,
    _config: DelayStreamConfig,
  environment: RuntimeEnvironment,
  _dependencies: ScheduledWorkflowPauseDependencies | undefined,
): Promise<ScheduledWorkflowPause> {
  void context;
  void environment;

  return new ScheduledWorkflowPause();
}
