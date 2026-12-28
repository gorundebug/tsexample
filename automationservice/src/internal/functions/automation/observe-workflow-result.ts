import type { MapStreamConfig } from "@gorundebug/tsservicelib/runtime/config/workflow";
/** User-owned function implementation. The generator preserves this file. */

import type {
  Collector,
  MessageContext,
  ServiceEnvironment,
  Stream
} from "@gorundebug/tsservicelib/runtime/graph";
import type { MapFunction } from "@gorundebug/tsservicelib/transformation";

/** Preserve the result returned through the on-demand Workflow endpoint. */
export class ObserveWorkflowResult implements MapFunction<string, string> {
  public map(
    context: MessageContext,
    _stream: Stream,
    value: Readonly<string>,
    out: Collector<string>
  ): void | Promise<void> {
    return out.out(context, value);
  }
}

export class ObserveWorkflowResultDependencies {}

/** Construct ObserveWorkflowResult once while the service graph is initialized. */
export function makeObserveWorkflowResult(
  context: MessageContext,
  _config: MapStreamConfig,
  environment: ServiceEnvironment,
  _dependencies: ObserveWorkflowResultDependencies | undefined
): Promise<ObserveWorkflowResult> {
  void context;
  void environment;
  return new Promise((resolve) => {
    resolve(new ObserveWorkflowResult());
  });
}
