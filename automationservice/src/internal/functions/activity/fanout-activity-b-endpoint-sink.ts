import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type FanoutActivityBEndpointSinkHandlerState = undefined;

/**
 * Run Activity B for its fan-out branch and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutActivityBEndpointSink implements TemporalEndpointHandler<
  FanoutActivityBEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<FanoutActivityBEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: FanoutActivityBEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: FanoutActivityBEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class FanoutActivityBEndpointSinkDependencies {}

/** Construct FanoutActivityBEndpointSink once while the service graph is initialized. */
export function makeFanoutActivityBEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutActivityBEndpointSinkDependencies | undefined
): Promise<FanoutActivityBEndpointSink> {
  return new Promise((resolve) => {
    resolve(new FanoutActivityBEndpointSink());
  });
}
