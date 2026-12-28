import type { CustomEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  Collector,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { EndpointHandler as CustomSinkEndpointHandler } from "@gorundebug/tsservicelib/datasink/localsink";

import type { AnalyticsResult } from "#internal/types/index.generated.js";

export type SubstreamAnalyticsResultSinkHandlerState = undefined;

/**
 * Accept only the SubStream result with key substream and total 14; return an error for any
 * other result.
 */
export class SubstreamAnalyticsResultSink implements CustomSinkEndpointHandler<
  SubstreamAnalyticsResultSinkHandlerState,
  AnalyticsResult,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: Stream
  ): {
    readonly context: MessageContext;
    readonly state: SubstreamAnalyticsResultSinkHandlerState;
  } {
    return { context, state: undefined };
  }

  public consumeMessage(
    _context: MessageContext,
    _stream: Stream,
    _state: SubstreamAnalyticsResultSinkHandlerState,
    value: Readonly<AnalyticsResult>,
    _resultStream: Collector<Error>
  ): void {
    if (value.key !== "substream" || value.total !== 14 || value.kind !== "substream") {
      throw new Error(`unexpected substream analytics result: ${JSON.stringify(value)}`);
    }
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: SubstreamAnalyticsResultSinkHandlerState
  ): void {}
}

/** Construct SubstreamAnalyticsResultSink asynchronously while the service graph is initialized. */
export class SubstreamAnalyticsResultSinkDependencies {}

export function makeSubstreamAnalyticsResultSink(
  _context: MessageContext,
  _config: CustomEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: SubstreamAnalyticsResultSinkDependencies | undefined
): Promise<SubstreamAnalyticsResultSink> {
  return new Promise((resolve) => {
    resolve(new SubstreamAnalyticsResultSink());
  });
}
