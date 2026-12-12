import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, RuntimeEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Use the same Delay contract backed by the Temporal Workflow timer. */
export class WorkflowPause implements DelayFunction<string> {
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

/** Construct WorkflowPause once while the service graph is initialized. */
export class WorkflowPauseDependencies {}

export async function makeWorkflowPause(
  context: MessageContext,
    _config: DelayStreamConfig,
  environment: RuntimeEnvironment,
  _dependencies: WorkflowPauseDependencies | undefined,
): Promise<WorkflowPause> {
  void context;
  void environment;

  return new WorkflowPause();
}
