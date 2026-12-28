import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type ActivityJobEndpointSinkHandlerState = undefined;

/**
 * Run one automation job as an on-demand Temporal Activity and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class ActivityJobEndpointSink implements TemporalEndpointHandler<
  ActivityJobEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<ActivityJobEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: ActivityJobEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: ActivityJobEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class ActivityJobEndpointSinkDependencies {}

/** Construct ActivityJobEndpointSink once while the service graph is initialized. */
export function makeActivityJobEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: ActivityJobEndpointSinkDependencies | undefined
): Promise<ActivityJobEndpointSink> {
  return new Promise((resolve) => {
    resolve(new ActivityJobEndpointSink());
  });
}
