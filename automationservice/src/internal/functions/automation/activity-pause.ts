import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, RuntimeEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Apply the ordinary local Delay while processing an on-demand Temporal Activity. */
export class ActivityPause implements DelayFunction<string> {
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

/** Construct ActivityPause once while the service graph is initialized. */
export class ActivityPauseDependencies {}

export async function makeActivityPause(
  context: MessageContext,
    _config: DelayStreamConfig,
  environment: RuntimeEnvironment,
  _dependencies: ActivityPauseDependencies | undefined,
): Promise<ActivityPause> {
  void context;
  void environment;

  return new ActivityPause();
}
