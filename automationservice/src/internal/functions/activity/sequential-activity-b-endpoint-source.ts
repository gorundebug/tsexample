import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasource/temporal";

export type SequentialActivityBEndpointSourceHandlerState = undefined;

/**
 * Run sequential Activity B on the result of Activity A and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class SequentialActivityBEndpointSource implements TemporalEndpointHandler<
  SequentialActivityBEndpointSourceHandlerState,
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
    readonly state: SequentialActivityBEndpointSourceHandlerState;
  } {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    stream: StreamContext<string, string, Error>,
    _state: SequentialActivityBEndpointSourceHandlerState,
    value: Readonly<string>
  ): void | Promise<void> {
    return stream.collect(context, value);
  }

  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: SequentialActivityBEndpointSourceHandlerState
  ): void {}
}

export class SequentialActivityBEndpointSourceDependencies {}

/** Construct SequentialActivityBEndpointSource once while the service graph is initialized. */
export function makeSequentialActivityBEndpointSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: SequentialActivityBEndpointSourceDependencies | undefined
): Promise<SequentialActivityBEndpointSource> {
  return new Promise((resolve) => {
    resolve(new SequentialActivityBEndpointSource());
  });
}
