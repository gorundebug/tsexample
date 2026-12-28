import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { TemporalEndpointHandler } from "@gorundebug/tsservicelib/datasink/temporal";

export type SequentialActivityBEndpointSinkHandlerState = undefined;

/**
 * Run sequential Activity B on the result of Activity A and return its result.
 * Use the stream ID as the job identity and pass the job through unchanged.
 */
export class SequentialActivityBEndpointSink implements TemporalEndpointHandler<
  SequentialActivityBEndpointSinkHandlerState,
  string
> {
  public beginRequest(
    _context: MessageContext,
    _stream: Stream
  ): Promise<SequentialActivityBEndpointSinkHandlerState> {
    return Promise.resolve(undefined);
  }

  public getMessageId(
    context: MessageContext,
    _stream: Stream,
    _state: SequentialActivityBEndpointSinkHandlerState,
    _value: Readonly<string>
  ): string {
    return context.streamId() ?? "";
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: SequentialActivityBEndpointSinkHandlerState
  ): Promise<void> {
    return Promise.resolve();
  }
}

export class SequentialActivityBEndpointSinkDependencies {}

/** Construct SequentialActivityBEndpointSink once while the service graph is initialized. */
export function makeSequentialActivityBEndpointSink(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: SequentialActivityBEndpointSinkDependencies | undefined
): Promise<SequentialActivityBEndpointSink> {
  return new Promise((resolve) => {
    resolve(new SequentialActivityBEndpointSink());
  });
}
