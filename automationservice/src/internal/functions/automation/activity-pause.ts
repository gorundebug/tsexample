import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type { Collector, MessageContext, ServiceEnvironment, Stream } from "@gorundebug/tsservicelib/runtime/graph";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Apply the ordinary local Delay while processing an on-demand Temporal Activity. */
export class ActivityPause implements DelayFunction<string> {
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

/** Construct ActivityPause once while the service graph is initialized. */
export class ActivityPauseDependencies {}

export async function makeActivityPause(
  context: MessageContext,
    _config: DelayStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ActivityPauseDependencies | undefined,
): Promise<ActivityPause> {
  void context;
  void environment;

  const result = new ActivityPause(_config.duration);
  environment.registerConfigListener((snapshot) => {
    const updated = snapshot.streamById(_config.id);
    if (updated) result.delayMs = requireDelayStreamConfig(updated).duration;
  });
  return result;
}
