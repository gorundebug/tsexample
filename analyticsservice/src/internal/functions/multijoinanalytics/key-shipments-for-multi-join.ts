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

/** Key the shipment analytics event for the multi-way join. */
export class KeyShipmentsForMultiJoin implements KeyByFunction<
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

/** Construct KeyShipmentsForMultiJoin asynchronously while the service graph is initialized. */
export class KeyShipmentsForMultiJoinDependencies {}

export function makeKeyShipmentsForMultiJoin(
  context: MessageContext,
  _config: KeyByStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: KeyShipmentsForMultiJoinDependencies | undefined
): Promise<KeyShipmentsForMultiJoin> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new KeyShipmentsForMultiJoin());
  });
}
