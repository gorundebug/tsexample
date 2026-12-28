import type { CustomEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Collector,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { EndpointHandler as CustomSinkEndpointHandler } from "@gorundebug/tsservicelib/datasink/localsink";

import type { AnalyticsEvent } from "#internal/types/index.generated.js";

export type CycleAnalyticsResultSinkHandlerState = undefined;

/**
 * Accept only the terminal event of the feedback cycle, with key cycle and value 3; return an
 * error for any other event.
 */
export class CycleAnalyticsResultSink implements CustomSinkEndpointHandler<
  CycleAnalyticsResultSinkHandlerState,
  AnalyticsEvent,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: Stream
  ): { readonly context: MessageContext; readonly state: CycleAnalyticsResultSinkHandlerState } {
    return { context, state: undefined };
  }

  public consumeMessage(
    _context: MessageContext,
    _stream: Stream,
    _state: CycleAnalyticsResultSinkHandlerState,
    value: Readonly<AnalyticsEvent>,
    _resultStream: Collector<Error>
  ): void {
    if (value.key !== "cycle" || value.kind !== "cycle" || value.value !== 3) {
      throw new Error(`unexpected cycle analytics result: ${JSON.stringify(value)}`);
    }
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: CycleAnalyticsResultSinkHandlerState
  ): void {}
}

/** Construct CycleAnalyticsResultSink asynchronously while the service graph is initialized. */
export class CycleAnalyticsResultSinkDependencies {}

export function makeCycleAnalyticsResultSink(
  _context: MessageContext,
  _config: CustomEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: CycleAnalyticsResultSinkDependencies | undefined
): Promise<CycleAnalyticsResultSink> {
  return new Promise((resolve) => {
    resolve(new CycleAnalyticsResultSink());
  });
}
