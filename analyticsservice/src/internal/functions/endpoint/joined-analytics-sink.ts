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

export type JoinedAnalyticsSinkHandlerState = undefined;

/**
 * Accept only the two-way join results with key high-value and total 30 or key standard and
 * total 3; return an error for any other result.
 */
export class JoinedAnalyticsSink implements CustomSinkEndpointHandler<
  JoinedAnalyticsSinkHandlerState,
  AnalyticsResult,
  Error
> {
  public beginRequest(
    context: MessageContext,
    _stream: Stream
  ): { readonly context: MessageContext; readonly state: JoinedAnalyticsSinkHandlerState } {
    return { context, state: undefined };
  }

  public consumeMessage(
    _context: MessageContext,
    _stream: Stream,
    _state: JoinedAnalyticsSinkHandlerState,
    value: Readonly<AnalyticsResult>,
    _resultStream: Collector<Error>
  ): void {
    const expected: Readonly<Record<string, number>> = { "high-value": 30, standard: 3 };
    if (value.kind !== "join" || expected[value.key] !== value.total) {
      throw new Error(`unexpected joined analytics result: ${JSON.stringify(value)}`);
    }
  }

  public endRequest(
    _context: MessageContext,
    _stream: Stream,
    _error: Error | undefined,
    _state: JoinedAnalyticsSinkHandlerState
  ): void {}
}

/** Construct JoinedAnalyticsSink asynchronously while the service graph is initialized. */
export class JoinedAnalyticsSinkDependencies {}

export function makeJoinedAnalyticsSink(
  _context: MessageContext,
  _config: CustomEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: JoinedAnalyticsSinkDependencies | undefined
): Promise<JoinedAnalyticsSink> {
  return new Promise((resolve) => {
    resolve(new JoinedAnalyticsSink());
  });
}
