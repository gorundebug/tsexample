/** User-owned endpoint implementation. The generator preserves this file. */

import type { MessageContext, RuntimeEnvironment, Collector, ScheduleEndpointFunction, ScheduleTrigger } from "@gorundebug/tsservicelib/runtime/graph";

export type LocalScheduleSourceHandlerState = undefined;

/** Create a job message identifying the local scheduled firing. */
export class LocalScheduleSource implements ScheduleEndpointFunction<string> {
  public onTrigger(
    context: MessageContext,
    trigger: Readonly<ScheduleTrigger>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, `local:${trigger.scheduleId}:${trigger.triggerId}`);
  }
}

/** Construct LocalScheduleSource once while the service graph is initialized. */
export class LocalScheduleSourceDependencies {}

export async function makeLocalScheduleSource(
  _context: MessageContext,
  _environment: RuntimeEnvironment,
  _dependencies: LocalScheduleSourceDependencies | undefined,
): Promise<LocalScheduleSource> {
  return new LocalScheduleSource();
}
