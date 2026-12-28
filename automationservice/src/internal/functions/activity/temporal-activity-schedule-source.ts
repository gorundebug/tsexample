import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext,
  ScheduleEndpointFunction,
  ScheduleTrigger
} from "@gorundebug/tsservicelib/runtime/graph";
import { durableCallHeartbeat } from "@gorundebug/tsservicelib/runtime/graph";

export type TemporalActivityScheduleSourceHandlerState = undefined;

/**
 * Record a heartbeat with the value scheduled: followed by the trigger ID, then create a job
 * message for the durable scheduled firing: scheduled-activity, the schedule ID and the trigger
 * ID, joined by colons.
 */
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
    _state?: TemporalActivityScheduleSourceHandlerState
  ): void {}
}

export class TemporalActivityScheduleSourceDependencies {}

/** Construct TemporalActivityScheduleSource once while the service graph is initialized. */
export function makeTemporalActivityScheduleSource(
  _context: MessageContext,
  _config: TemporalEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: TemporalActivityScheduleSourceDependencies | undefined
): Promise<TemporalActivityScheduleSource> {
  return new Promise((resolve) => {
    resolve(new TemporalActivityScheduleSource());
  });
}
