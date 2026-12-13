import type { CronEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext,
  ScheduleEndpointFunction,
  ScheduleTrigger
} from "@gorundebug/tsservicelib/runtime/graph";

export type AnalyticsScheduleSourceHandlerState = undefined;

/** Create an analytics job message identifying the local scheduled firing. */
export class AnalyticsScheduleSource implements ScheduleEndpointFunction<
  AnalyticsScheduleSourceHandlerState,
  string,
  string,
  Error
> {
  public beginRequest(context: MessageContext, _stream: StreamContext<string, string, Error>) {
    return { context, state: undefined };
  }

  public consumeMessage(
    context: MessageContext,
    sc: StreamContext<string, string, Error>,
    _state: AnalyticsScheduleSourceHandlerState,
    trigger: Readonly<ScheduleTrigger>
  ): void | Promise<void> {
    return sc.collect(context, `analytics:${trigger.scheduleId}:${trigger.triggerId}`);
  }
  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: AnalyticsScheduleSourceHandlerState | undefined
  ): void {}
}

/** Construct AnalyticsScheduleSource once while the service graph is initialized. */
export class AnalyticsScheduleSourceDependencies {}

export async function makeAnalyticsScheduleSource(
  _context: MessageContext,
    _config: CronEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: AnalyticsScheduleSourceDependencies | undefined
): Promise<AnalyticsScheduleSource> {
  return new AnalyticsScheduleSource();
}
