import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasource/temporal";

export type FanoutWorkflowJobEndpointSourceHandlerState = undefined;

/**
 * Start one automation job as a fan-out Temporal Workflow, which returns no result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutWorkflowJobEndpointSource implements TemporalEndpointHandler<
  FanoutWorkflowJobEndpointSourceHandlerState,
  string,
  string,
  string,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: StreamContext<string, string, Error>
  ): {
    readonly context: MessageContext;
    readonly state: FanoutWorkflowJobEndpointSourceHandlerState;
  } {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    stream: StreamContext<string, string, Error>,
    _state: FanoutWorkflowJobEndpointSourceHandlerState,
    value: Readonly<string>
  ): void | Promise<void> {
    return stream.collect(context, value);
  }

  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: FanoutWorkflowJobEndpointSourceHandlerState
  ): void {}
}

export class FanoutWorkflowJobEndpointSourceDependencies {}

/** Construct FanoutWorkflowJobEndpointSource once while the service graph is initialized. */
export function makeFanoutWorkflowJobEndpointSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutWorkflowJobEndpointSourceDependencies | undefined
): Promise<FanoutWorkflowJobEndpointSource> {
  return new Promise((resolve) => {
    resolve(new FanoutWorkflowJobEndpointSource());
  });
}
