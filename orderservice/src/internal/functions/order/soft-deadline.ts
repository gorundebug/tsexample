import type { DelayStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime";
import { requireDelayStreamConfig } from "@gorundebug/tsservicelib/runtime";
import type { DelayFunction } from "@gorundebug/tsservicelib/transformation";

import type { Order } from "#internal/types/index.generated.js";

/** Trigger the timeout branch shortly before the request deadline, leaving the configured duration to assemble a response.
When no request deadline exists, use the configured duration itself. Never wait past an existing deadline. */
export class SoftDeadline implements DelayFunction<Order> {
  public constructor(public delayMs: number) {}

  public duration(context: MessageContext, _stream: Stream, _value: Readonly<Order>): number {
    const remaining = context.remainingMs();
    return remaining === undefined ? this.delayMs : Math.max(0, remaining - this.delayMs);
  }

  public delayError(
    _context: MessageContext,
    _stream: Stream,
    _value: Readonly<Order>,
    _error: unknown,
    _out: Collector<Order>
  ): void {}
}

/** Construct SoftDeadline once while the service graph is initialized. */
export class SoftDeadlineDependencies {}

export async function makeSoftDeadline(
  _context: MessageContext,
  _config: DelayStreamConfig,
  _environment: ServiceEnvironment,
  _dependencies: SoftDeadlineDependencies | undefined
): Promise<SoftDeadline> {
  const result = new SoftDeadline(_config.duration);
  const parse = (snapshot: import("@gorundebug/tsservicelib/runtime").RuntimeConfig) => {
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
  return result;
}
