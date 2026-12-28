import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type FanoutActivityAEndpointSinkHandlerState = undefined;

/**
 * Run Activity A before the Workflow splits into two branches and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutActivityAEndpointSink implements TemporalEndpointHandler<
  FanoutActivityAEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<FanoutActivityAEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: FanoutActivityAEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: FanoutActivityAEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class FanoutActivityAEndpointSinkDependencies {}

/** Construct FanoutActivityAEndpointSink once while the service graph is initialized. */
export function makeFanoutActivityAEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutActivityAEndpointSinkDependencies | undefined
): Promise<FanoutActivityAEndpointSink> {
  return new Promise((resolve) => {
    resolve(new FanoutActivityAEndpointSink());
  });
}
