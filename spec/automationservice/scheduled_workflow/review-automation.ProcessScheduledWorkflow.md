# Review: ProcessScheduledWorkflow

| Field | Value |
|-------|-------|
| Task | `task-automation.ProcessScheduledWorkflow.md` |
| Subject | `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts` |
| Identity | `automationservice/typescript/automation/ProcessScheduledWorkflow/operator` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts:24` "export class ProcessScheduledWorkflowDependencies {}" / `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts:27` "export function makeProcessScheduledWorkflow(" / `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts:36` "new ProcessScheduledWorkflow(" — `subject:fc5b6d35f9a3 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:363` ": makeProcessScheduledWorkflow(context, config, environment, undefined);" / `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts:27` "export function makeProcessScheduledWorkflow(" — `subject:fc5b6d35f9a3 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/automation/process-scheduled-workflow.ts:20` "`workflow:processed:${value}`" — "Nothing described is missing: the job is returned with the described prefix." — `subject:414d325d5167 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/automation/process-scheduled-workflow.test.ts:18` "assert.deepEqual(collected, [\"" — "process-scheduled-workflow.test.ts: updated, current; checks the exact emitted result." — `subject:b06f8a87de18 rule:0216d2d38799`
