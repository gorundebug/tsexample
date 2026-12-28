import type { RuntimeConfig } from "@gorundebug/tsservicelib/runtime";
import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  Logger,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime";
import { err, requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

import type { Order } from "#internal/types/index.generated.js";

/**
 * Trigger the timeout branch shortly before the request deadline, leaving the configured
 * duration to assemble a response.
 * When no request deadline exists, use the configured duration itself. Never wait past an
 * existing deadline.
 */
export class SoftDeadline implements DelayFunction<Order> {
  readonly #logger: Logger;

  public constructor(
    public delayMs: number,
    logger: Logger
  ) {
    this.#logger = logger;
  }

  public duration(context: MessageContext, _stream: Stream, _value: Readonly<Order>): number {
    const remaining = context.remainingMs();
    return remaining === undefined ? this.delayMs : Math.max(0, remaining - this.delayMs);
  }

  public delayError(
    context: MessageContext,
    _stream: Stream,
    _value: Readonly<Order>,
    error: unknown,
    _out: Collector<Order>
  ): void {
    // The value is dropped: its delay did not complete.
    this.#logger.error(
      context,
      "soft deadline failed",
      err(error instanceof Error ? error : new Error(String(error)))
    );
  }
}

export class SoftDeadlineDependencies {}

/** Construct SoftDeadline once while the service graph is initialized. */
export function makeSoftDeadline(
  _context: MessageContext,
  _config: DelayStreamConfig,
  _environment: ServiceEnvironment,
  _dependencies: SoftDeadlineDependencies | undefined
): Promise<SoftDeadline> {
  return new Promise((resolve) => {
    const result = new SoftDeadline(_config.duration, _environment.log());
    const parse = (snapshot: RuntimeConfig) => {
      const updated = snapshot.streamById(_config.id);
      if (!updated) throw new Error("delay stream missing");
      return requireDelayStreamConfig(updated).duration;
    };
    _environment.registerConfigListener({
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
