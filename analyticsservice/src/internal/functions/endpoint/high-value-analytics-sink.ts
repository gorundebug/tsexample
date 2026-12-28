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

export type HighValueAnalyticsSinkHandlerState = undefined;

/**
 * Accept only the multi-way join result with key high-value and total 60; return an error for
 * any other result.
 */
export class HighValueAnalyticsSink implements CustomSinkEndpointHandler<
  HighValueAnalyticsSinkHandlerState,
  AnalyticsResult,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: Stream
  ): { readonly context: MessageContext; readonly state: HighValueAnalyticsSinkHandlerState } {
    return { context, state: undefined };
  }

  public consumeMessage(
    _context: MessageContext,
    _stream: Stream,
    _state: HighValueAnalyticsSinkHandlerState,
    value: Readonly<AnalyticsResult>,
    _resultStream: Collector<Error>
  ): void {
    if (value.key !== "high-value" || value.total !== 60 || value.kind !== "multi") {
      throw new Error(`unexpected high-value analytics result: ${JSON.stringify(value)}`);
    }
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: HighValueAnalyticsSinkHandlerState
  ): void {}
}

/** Construct HighValueAnalyticsSink asynchronously while the service graph is initialized. */
export class HighValueAnalyticsSinkDependencies {}

export function makeHighValueAnalyticsSink(
  _context: MessageContext,
  _config: CustomEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: HighValueAnalyticsSinkDependencies | undefined
): Promise<HighValueAnalyticsSink> {
  return new Promise((resolve) => {
    resolve(new HighValueAnalyticsSink());
  });
}
