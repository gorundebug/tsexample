import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  RuntimeEnvironment,
  StreamContext,
  ScheduleEndpointFunction,
  ScheduleTrigger
} from "@gorundebug/tsservicelib/runtime/graph";
import { durableCallHeartbeat } from "@gorundebug/tsservicelib/runtime/graph";

export type TemporalActivityScheduleSourceHandlerState = undefined;

/** Create an Activity job message identifying the durable scheduled firing. */
export class TemporalActivityScheduleSource implements ScheduleEndpointFunction<
  TemporalActivityScheduleSourceHandlerState,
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
    _state: TemporalActivityScheduleSourceHandlerState,
    trigger: Readonly<ScheduleTrigger>
  ): void | Promise<void> {
    durableCallHeartbeat(context, `scheduled:${trigger.triggerId}`);
    return sc.collect(context, `scheduled-activity:${trigger.scheduleId}:${trigger.triggerId}`);
  }
  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: TemporalActivityScheduleSourceHandlerState | undefined
  ): void {}
}

/** Construct TemporalActivityScheduleSource once while the service graph is initialized. */
export class TemporalActivityScheduleSourceDependencies {}

export async function makeTemporalActivityScheduleSource(
  _context: MessageContext,
    _config: TemporalEndpointConfig,
  _environment: RuntimeEnvironment,
  _dependencies: TemporalActivityScheduleSourceDependencies | undefined
): Promise<TemporalActivityScheduleSource> {
  return new TemporalActivityScheduleSource();
}
