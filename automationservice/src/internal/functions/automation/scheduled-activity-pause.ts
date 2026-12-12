import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, RuntimeEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Apply the ordinary local Delay inside an Activity started by Temporal Schedule. */
export class ScheduledActivityPause implements DelayFunction<string> {
  public duration(_context: MessageContext, stream: Stream, _value: Readonly<string>): number {
    return requireDelayStreamConfig(stream.config()).duration;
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
  environment: RuntimeEnvironment,
  _dependencies: ScheduledActivityPauseDependencies | undefined,
): Promise<ScheduledActivityPause> {
  void context;
  void environment;

  return new ScheduledActivityPause();
}
