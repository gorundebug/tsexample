import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type FanoutActivityBEndpointSinkHandlerState = undefined;

/** Implement FanoutActivityBEndpointSink. */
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

/** Construct FanoutActivityBEndpointSink once while the service graph is initialized. */
export class FanoutActivityBEndpointSinkDependencies {}

export async function makeFanoutActivityBEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutActivityBEndpointSinkDependencies | undefined
): Promise<FanoutActivityBEndpointSink> {
  return new FanoutActivityBEndpointSink();
}
