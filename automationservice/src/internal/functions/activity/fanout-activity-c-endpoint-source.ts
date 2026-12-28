import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasource/temporal";

export type FanoutActivityCEndpointSourceHandlerState = undefined;

/**
 * Run Activity C for its fan-out branch and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class FanoutActivityCEndpointSource implements TemporalEndpointHandler<
  FanoutActivityCEndpointSourceHandlerState,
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
    readonly state: FanoutActivityCEndpointSourceHandlerState;
  } {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    stream: StreamContext<string, string, Error>,
    _state: FanoutActivityCEndpointSourceHandlerState,
    value: Readonly<string>
  ): void | Promise<void> {
    return stream.collect(context, value);
  }

  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: FanoutActivityCEndpointSourceHandlerState
  ): void {}
}

export class FanoutActivityCEndpointSourceDependencies {}

/** Construct FanoutActivityCEndpointSource once while the service graph is initialized. */
export function makeFanoutActivityCEndpointSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: FanoutActivityCEndpointSourceDependencies | undefined
): Promise<FanoutActivityCEndpointSource> {
  return new Promise((resolve) => {
    resolve(new FanoutActivityCEndpointSource());
  });
}
