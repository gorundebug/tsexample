import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  Logger,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { err } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Use the same Delay contract backed by the Temporal Workflow timer. */
export class WorkflowPause implements DelayFunction<string> {
  readonly #logger: Logger;

  public constructor(
    public delayMs: number,
    logger: Logger
  ) {
    this.#logger = logger;
  }

  public duration(_context: MessageContext, _stream: Stream, _value: Readonly<string>): number {
    return this.delayMs;
  }

  public delayError(
    context: MessageContext,
    _stream: Stream,
    _value: Readonly<string>,
    error: unknown,
    _out: Collector<string>
  ): void {
    // The value is dropped: its delay did not complete.
    this.#logger.error(
      context,
      "workflow pause failed",
      err(error instanceof Error ? error : new Error(String(error)))
    );
  }
}

export class WorkflowPauseDependencies {}

/** Construct WorkflowPause once while the service graph is initialized. */
export function makeWorkflowPause(
  context: MessageContext,
  _config: DelayStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: WorkflowPauseDependencies | undefined
): Promise<WorkflowPause> {
  void context;
  return new Promise((resolve) => {
    resolve(new WorkflowPause(_config.duration, environment.log()));
  });
}
