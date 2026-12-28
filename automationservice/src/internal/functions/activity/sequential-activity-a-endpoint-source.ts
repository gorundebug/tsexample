import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasource/temporal";

export type SequentialActivityAEndpointSourceHandlerState = undefined;

/**
 * Run sequential Activity A for one Workflow job and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class SequentialActivityAEndpointSource implements TemporalEndpointHandler<
  SequentialActivityAEndpointSourceHandlerState,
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
    readonly state: SequentialActivityAEndpointSourceHandlerState;
  } {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    stream: StreamContext<string, string, Error>,
    _state: SequentialActivityAEndpointSourceHandlerState,
    value: Readonly<string>
  ): void | Promise<void> {
    return stream.collect(context, value);
  }

  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: SequentialActivityAEndpointSourceHandlerState
  ): void {}
}

export class SequentialActivityAEndpointSourceDependencies {}

/** Construct SequentialActivityAEndpointSource once while the service graph is initialized. */
export function makeSequentialActivityAEndpointSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: SequentialActivityAEndpointSourceDependencies | undefined
): Promise<SequentialActivityAEndpointSource> {
  return new Promise((resolve) => {
    resolve(new SequentialActivityAEndpointSource());
  });
}
