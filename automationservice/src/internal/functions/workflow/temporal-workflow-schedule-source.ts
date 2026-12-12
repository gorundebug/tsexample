import type { TemporalEndpointConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned endpoint implementation. The generator preserves this file. */

import type {
  MessageContext,
  RuntimeEnvironment,
  StreamContext,
  ScheduleEndpointFunction,
  ScheduleTrigger
} from "@gorundebug/tsservicelib/runtime/graph";

export type TemporalWorkflowScheduleSourceHandlerState = undefined;

/** Create a Workflow job message identifying the durable scheduled firing. */
export class TemporalWorkflowScheduleSource implements ScheduleEndpointFunction<
  TemporalWorkflowScheduleSourceHandlerState,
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
    _state: TemporalWorkflowScheduleSourceHandlerState,
    trigger: Readonly<ScheduleTrigger>
  ): void | Promise<void> {
    return sc.collect(context, `scheduled-workflow:${trigger.scheduleId}:${trigger.triggerId}`);
  }
  public endRequest(
    _context: MessageContext,
    _stream: StreamContext<string, string, Error>,
    _error: Error | undefined,
    _state: TemporalWorkflowScheduleSourceHandlerState | undefined
  ): void {}
}

/** Construct TemporalWorkflowScheduleSource once while the service graph is initialized. */
export class TemporalWorkflowScheduleSourceDependencies {}

export async function makeTemporalWorkflowScheduleSource(
  _context: MessageContext,
    _config: TemporalEndpointConfig,
  _environment: RuntimeEnvironment,
  _dependencies: TemporalWorkflowScheduleSourceDependencies | undefined
): Promise<TemporalWorkflowScheduleSource> {
  return new TemporalWorkflowScheduleSource();
}
