import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, ServiceEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Apply the ordinary local Delay inside an Activity started by Temporal Schedule. */
export class ScheduledActivityPause implements DelayFunction<string> {
  public constructor(public delayMs: number) {}

  public duration(_context: MessageContext, _stream: Stream, _value: Readonly<string>): number {
    return this.delayMs;
  }

  public delayError(
    _context: MessageContext,
    _stream: Stream,
    _value: Readonly<string>,
    _error: unknown,
    _out: Collector<string>
  ): void {}
}

/** Construct ScheduledActivityPause once while the service graph is initialized. */
export class ScheduledActivityPauseDependencies {}

export async function makeScheduledActivityPause(
  context: MessageContext,
    _config: DelayStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ScheduledActivityPauseDependencies | undefined,
): Promise<ScheduledActivityPause> {
  void context;
  void environment;

  const result = new ScheduledActivityPause(_config.duration);
  environment.registerConfigListener((snapshot) => {
    const updated = snapshot.streamById(_config.id);
    if (updated) result.delayMs = requireDelayStreamConfig(updated).duration;
  });
  return result;
}
