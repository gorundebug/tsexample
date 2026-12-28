import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type WorkflowJobEndpointSinkHandlerState = undefined;

/**
 * Run one automation job as an on-demand Temporal Workflow and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class WorkflowJobEndpointSink implements TemporalEndpointHandler<
  WorkflowJobEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<WorkflowJobEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: WorkflowJobEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: WorkflowJobEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class WorkflowJobEndpointSinkDependencies {}

/** Construct WorkflowJobEndpointSink once while the service graph is initialized. */
export function makeWorkflowJobEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: WorkflowJobEndpointSinkDependencies | undefined
): Promise<WorkflowJobEndpointSink> {
  return new Promise((resolve) => {
    resolve(new WorkflowJobEndpointSink());
  });
}
