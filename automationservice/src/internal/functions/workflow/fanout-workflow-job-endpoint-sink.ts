import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type FanoutWorkflowJobEndpointSinkHandlerState = undefined;

/**
 * Start one automation job as a fan-out Temporal Workflow, which returns no result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutWorkflowJobEndpointSink implements TemporalEndpointHandler<
  FanoutWorkflowJobEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<FanoutWorkflowJobEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: FanoutWorkflowJobEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: FanoutWorkflowJobEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class FanoutWorkflowJobEndpointSinkDependencies {}

/** Construct FanoutWorkflowJobEndpointSink once while the service graph is initialized. */
export function makeFanoutWorkflowJobEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutWorkflowJobEndpointSinkDependencies | undefined
): Promise<FanoutWorkflowJobEndpointSink> {
  return new Promise((resolve) => {
    resolve(new FanoutWorkflowJobEndpointSink());
  });
}
