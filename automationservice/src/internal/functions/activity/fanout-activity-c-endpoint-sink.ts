import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type FanoutActivityCEndpointSinkHandlerState = undefined;

/**
 * Run Activity C for its fan-out branch and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutActivityCEndpointSink implements TemporalEndpointHandler<
  FanoutActivityCEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<FanoutActivityCEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: FanoutActivityCEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: FanoutActivityCEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class FanoutActivityCEndpointSinkDependencies {}

/** Construct FanoutActivityCEndpointSink once while the service graph is initialized. */
export function makeFanoutActivityCEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutActivityCEndpointSinkDependencies | undefined
): Promise<FanoutActivityCEndpointSink> {
  return new Promise((resolve) => {
    resolve(new FanoutActivityCEndpointSink());
  });
}
