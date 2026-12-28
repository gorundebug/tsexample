import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasource/temporal";

export type WorkflowJobEndpointSourceHandlerState = undefined;

/**
 * Run one automation job as an on-demand Temporal Workflow and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class WorkflowJobEndpointSource implements TemporalEndpointHandler<
  WorkflowJobEndpointSourceHandlerState,
  string,
  string,
  string,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: StreamContext<string, string, Error>
  ): { readonly context: MessageContext; readonly state: WorkflowJobEndpointSourceHandlerState } {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    stream: StreamContext<string, string, Error>,
    _state: WorkflowJobEndpointSourceHandlerState,
    value: Readonly<string>
  ): void | Promise<void> {
    return stream.collect(context, value);
  }

  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: WorkflowJobEndpointSourceHandlerState
  ): void {}
}

export class WorkflowJobEndpointSourceDependencies {}

/** Construct WorkflowJobEndpointSource once while the service graph is initialized. */
export function makeWorkflowJobEndpointSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: WorkflowJobEndpointSourceDependencies | undefined
): Promise<WorkflowJobEndpointSource> {
  return new Promise((resolve) => {
    resolve(new WorkflowJobEndpointSource());
  });
}
