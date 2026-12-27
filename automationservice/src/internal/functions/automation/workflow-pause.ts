import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Use the same Delay contract backed by the Temporal Workflow timer. */
export class WorkflowPause implements DelayFunction<string> {
  public constructor(public delayMs: number) {}

  public duration(_context: MessageContext, _stream: Stream, _value: Readonly<string>): number {
    return this.delayMs;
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
  environment: ServiceEnvironment,
  _dependencies: WorkflowPauseDependencies | undefined
): Promise<WorkflowPause> {
  void context;
  void environment;

  return new WorkflowPause(_config.duration);
}
