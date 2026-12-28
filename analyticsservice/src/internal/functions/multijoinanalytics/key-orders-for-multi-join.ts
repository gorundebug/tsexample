import type { KeyByStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { KeyByFunction } from "@gorundebug/tsservicelib/transformation";
import type { KeyValue } from "@gorundebug/tsservicelib/runtime/graph";

import type { AnalyticsEvent } from "#internal/types/index.generated.js";

/** Key the order analytics event for the multi-way join. */
export class KeyOrdersForMultiJoin implements KeyByFunction<
  AnalyticsEvent,
  string,
  AnalyticsEvent
> {
  public keyBy(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<AnalyticsEvent>,
    out: Collector<KeyValue<string, AnalyticsEvent>>
  ): void | Promise<void> {
    return out.out(context, { key: value.key, value });
  }
}

/** Construct KeyOrdersForMultiJoin asynchronously while the service graph is initialized. */
export class KeyOrdersForMultiJoinDependencies {}

export function makeKeyOrdersForMultiJoin(
  context: MessageContext,
  _config: KeyByStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: KeyOrdersForMultiJoinDependencies | undefined
): Promise<KeyOrdersForMultiJoin> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new KeyOrdersForMultiJoin());
  });
}
