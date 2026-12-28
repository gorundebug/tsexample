import type { RuntimeConfig } from "@gorundebug/tsservicelib/runtime";
import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  Logger,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import { err, requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime/graph";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

/** Apply the ordinary local Delay inside an Activity started by Temporal Schedule. */
export class ScheduledActivityPause implements DelayFunction<string> {
  readonly #logger: Logger;

  public constructor(
    public delayMs: number,
    logger: Logger
  ) {
    this.#logger = logger;
  }

  public duration(_context: MessageContext, _stream: Stream, _value: Readonly<string>): number {
    return this.delayMs;
  }

  public delayError(
    context: MessageContext,
    _stream: Stream,
    _value: Readonly<string>,
    error: unknown,
    _out: Collector<string>
  ): void {
    // The value is dropped: its delay did not complete.
    this.#logger.error(
      context,
      "scheduled activity pause failed",
      err(error instanceof Error ? error : new Error(String(error)))
    );
  }
}

export class ScheduledActivityPauseDependencies {}

/** Construct ScheduledActivityPause once while the service graph is initialized. */
export function makeScheduledActivityPause(
  context: MessageContext,
  _config: DelayStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ScheduledActivityPauseDependencies | undefined
): Promise<ScheduledActivityPause> {
  void context;
  return new Promise((resolve) => {
    const result = new ScheduledActivityPause(_config.duration, environment.log());
    const parse = (snapshot: RuntimeConfig) => {
      const updated = snapshot.streamById(_config.id);
      if (!updated) throw new Error("delay stream missing");
      return requireDelayStreamConfig(updated).duration;
    };
    environment.registerConfigListener({
      verifyConfig(snapshot) {
        try {
          parse(snapshot);
          return undefined;
        } catch (error) {
          return error instanceof Error ? error : new Error(String(error));
        }
      },
      applyConfig(snapshot) {
        result.delayMs = parse(snapshot);
      }
    });
    resolve(result);
  });
}
