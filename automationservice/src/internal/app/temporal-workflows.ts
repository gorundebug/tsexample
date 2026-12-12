import type { MessageContext } from "@gorundebug/tsservicelib/runtime/graph";

import type { WorkflowServiceMakers } from "./graph.generated.js";

/**
 * User-owned maker customization for code executed inside a Temporal Workflow.
 * This module is bundled into the Workflow isolate and survives regeneration.
 */
export function customWorkflowMakersInit(
  context: MessageContext,
  makers: WorkflowServiceMakers,
): void | Promise<void> {
  void context;
  void makers;
  // makers.activityPause = customActivityPauseMaker;
  // makers.callFanOutActivityA = customFanoutActivityAEndpointSinkMaker;
  // makers.callFanOutActivityB = customFanoutActivityBEndpointSinkMaker;
  // makers.callFanOutActivityC = customFanoutActivityCEndpointSinkMaker;
  // makers.callSequentialActivityA = customSequentialActivityAEndpointSinkMaker;
  // makers.callSequentialActivityB = customSequentialActivityBEndpointSinkMaker;
  // makers.consumeActivityJob = customActivityJobEndpointSourceMaker;
  // makers.consumeFanOutActivityA = customFanoutActivityAEndpointSourceMaker;
  // makers.consumeFanOutActivityB = customFanoutActivityBEndpointSourceMaker;
  // makers.consumeFanOutActivityC = customFanoutActivityCEndpointSourceMaker;
  // makers.consumeFanOutWorkflowJob = customFanoutWorkflowJobEndpointSourceMaker;
  // makers.consumeSequentialActivityA = customSequentialActivityAEndpointSourceMaker;
  // makers.consumeSequentialActivityB = customSequentialActivityBEndpointSourceMaker;
  // makers.consumeWorkflowJob = customWorkflowJobEndpointSourceMaker;
  // makers.localSchedule = customLocalScheduleSourceMaker;
  // makers.observeActivityResult = customObserveActivityResultMaker;
  // makers.observeFanOutActivityB = customObserveFanoutActivityBMaker;
  // makers.observeFanOutActivityC = customObserveFanoutActivityCMaker;
  // makers.observeWorkflowResult = customObserveWorkflowResultMaker;
  // makers.processActivityJob = customProcessActivityJobMaker;
  // makers.processFanOutActivityA = customProcessFanoutActivityAMaker;
  // makers.processFanOutActivityB = customProcessFanoutActivityBMaker;
  // makers.processFanOutActivityC = customProcessFanoutActivityCMaker;
  // makers.processScheduledActivity = customProcessScheduledActivityMaker;
  // makers.processScheduledWorkflow = customProcessScheduledWorkflowMaker;
  // makers.processSequentialActivityA = customProcessSequentialActivityAMaker;
  // makers.processSequentialActivityB = customProcessSequentialActivityBMaker;
  // makers.processWorkflowJob = customProcessWorkflowJobMaker;
  // makers.scheduledActivityPause = customScheduledActivityPauseMaker;
  // makers.scheduledWorkflowPause = customScheduledWorkflowPauseMaker;
  // makers.submitActivityJob = customActivityJobEndpointSinkMaker;
  // makers.submitFanOutWorkflowJob = customFanoutWorkflowJobEndpointSinkMaker;
  // makers.submitWorkflowJob = customWorkflowJobEndpointSinkMaker;
  // makers.temporalActivitySchedule = customTemporalActivityScheduleSourceMaker;
  // makers.temporalWorkflowSchedule = customTemporalWorkflowScheduleSourceMaker;
  // makers.workflowPause = customWorkflowPauseMaker;
}
