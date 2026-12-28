# Review: WorkflowJobEndpointSource

| Field | Value |
|-------|-------|
| Task | `task-workflow.WorkflowJobEndpointSource.md` |
| Subject | `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts` |
| Identity | `automationservice/typescript/workflow/WorkflowJobEndpointSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts:48` "export class WorkflowJobEndpointSourceDependencies {}" / `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts:51` "export function makeWorkflowJobEndpointSource(" / `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts:58` "new WorkflowJobEndpointSource(" — `subject:be5231fd1fb8 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:543` ": makeWorkflowJobEndpointSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts:51` "export function makeWorkflowJobEndpointSource(" — `subject:be5231fd1fb8 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/workflow/workflow-job-endpoint-source.ts:37` "return stream.collect(context, value);" — "Nothing described is missing: the received job enters the graph unchanged and the runtime returns the result; the stream ID is chosen on the sending side." — `subject:9641cc18bc4c rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/workflow/workflow-job-endpoint-source.test.ts:26` "assert.deepEqual(collected, [\"job-1\"]);" — "workflow-job-endpoint-source.test.ts: updated, current; checks that the job enters the graph unchanged." — `subject:1324c78cdd16 rule:0216d2d38799`
