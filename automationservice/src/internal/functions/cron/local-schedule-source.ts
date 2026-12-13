import type { CronEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  ServiceEnvironment,
  StreamContext,
  ScheduleEndpointFunction,
  ScheduleTrigger
} from "@gorundebug/tsservicelib/runtime/graph";

export type LocalScheduleSourceHandlerState = undefined;

/** Create a job message identifying the local scheduled firing. */
export class LocalScheduleSource implements ScheduleEndpointFunction<
  LocalScheduleSourceHandlerState,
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
    _state: LocalScheduleSourceHandlerState,
    trigger: Readonly<ScheduleTrigger>
  ): void | Promise<void> {
    return sc.collect(context, `local:${trigger.scheduleId}:${trigger.triggerId}`);
  }
  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: LocalScheduleSourceHandlerState | undefined
  ): void {}
}

/** Construct LocalScheduleSource once while the service graph is initialized. */
export class LocalScheduleSourceDependencies {}

export async function makeLocalScheduleSource(
  _context: MessageContext,
    _config: CronEndpointConfig,
  _environment: ServiceEnvironment,
  _dependencies: LocalScheduleSourceDependencies | undefined
): Promise<LocalScheduleSource> {
  return new LocalScheduleSource();
}
