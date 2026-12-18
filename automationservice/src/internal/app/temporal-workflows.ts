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
  // makers.consumeActivityJob = customActivityJobEndpointSourceMaker;
  // makers.processActivityJob = customProcessActivityJobMaker;
  // makers.consumeFanOutActivityA = customFanoutActivityAEndpointSourceMaker;
  // makers.processFanOutActivityA = customProcessFanoutActivityAMaker;
  // makers.consumeFanOutActivityB = customFanoutActivityBEndpointSourceMaker;
  // makers.processFanOutActivityB = customProcessFanoutActivityBMaker;
  // makers.consumeFanOutActivityC = customFanoutActivityCEndpointSourceMaker;
  // makers.processFanOutActivityC = customProcessFanoutActivityCMaker;
  // makers.callFanOutActivityA = customFanoutActivityAEndpointSinkMaker;
  // makers.callFanOutActivityB = customFanoutActivityBEndpointSinkMaker;
  // makers.callFanOutActivityC = customFanoutActivityCEndpointSinkMaker;
  // makers.consumeFanOutWorkflowJob = customFanoutWorkflowJobEndpointSourceMaker;
  // makers.observeFanOutActivityB = customObserveFanoutActivityBMaker;
  // makers.observeFanOutActivityC = customObserveFanoutActivityCMaker;
  // makers.processScheduledActivity = customProcessScheduledActivityMaker;
  // makers.scheduledActivityPause = customScheduledActivityPauseMaker;
  // makers.temporalActivitySchedule = customTemporalActivityScheduleSourceMaker;
  // makers.processScheduledWorkflow = customProcessScheduledWorkflowMaker;
  // makers.scheduledWorkflowPause = customScheduledWorkflowPauseMaker;
  // makers.temporalWorkflowSchedule = customTemporalWorkflowScheduleSourceMaker;
  // makers.consumeSequentialActivityA = customSequentialActivityAEndpointSourceMaker;
  // makers.processSequentialActivityA = customProcessSequentialActivityAMaker;
  // makers.consumeSequentialActivityB = customSequentialActivityBEndpointSourceMaker;
  // makers.processSequentialActivityB = customProcessSequentialActivityBMaker;
  // makers.localSchedule = customLocalScheduleSourceMaker;
  // makers.observeActivityResult = customObserveActivityResultMaker;
  // makers.observeWorkflowResult = customObserveWorkflowResultMaker;
  // makers.submitActivityJob = customActivityJobEndpointSinkMaker;
  // makers.submitFanOutWorkflowJob = customFanoutWorkflowJobEndpointSinkMaker;
  // makers.submitWorkflowJob = customWorkflowJobEndpointSinkMaker;
  // makers.callSequentialActivityA = customSequentialActivityAEndpointSinkMaker;
  // makers.callSequentialActivityB = customSequentialActivityBEndpointSinkMaker;
  // makers.consumeWorkflowJob = customWorkflowJobEndpointSourceMaker;
  // makers.processWorkflowJob = customProcessWorkflowJobMaker;
  // makers.workflowPause = customWorkflowPauseMaker;
}
