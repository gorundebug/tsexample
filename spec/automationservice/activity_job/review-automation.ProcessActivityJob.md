# Review: ProcessActivityJob

| Field | Value |
|-------|-------|
| Task | `task-automation.ProcessActivityJob.md` |
| Subject | `automationservice/src/internal/functions/automation/process-activity-job.ts` |
| Identity | `automationservice/typescript/automation/ProcessActivityJob/operator` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/automation/process-activity-job.ts:29` "export class ProcessActivityJobDependencies {}" / `automationservice/src/internal/functions/automation/process-activity-job.ts:32` "export function makeProcessActivityJob(" / `automationservice/src/internal/functions/automation/process-activity-job.ts:41` "new ProcessActivityJob(" — `subject:21cda36184e1 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:171` ": makeProcessActivityJob(context, config, environment, undefined);" / `automationservice/src/internal/functions/automation/process-activity-job.ts:32` "export function makeProcessActivityJob(" — `subject:21cda36184e1 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/automation/process-activity-job.ts:24` "`processing:${value}`" / `automationservice/src/internal/functions/automation/process-activity-job.ts:25` "`activity:processed:${value}`" — "Nothing described is missing: the heartbeat value and the prefix are as described. Not mentioned: a failed heartbeat is reported by the runtime." — `subject:9bb703082643 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/automation/process-activity-job.test.ts:31` "assert.deepEqual(heartbeats, [\"processing:job-1\"]);" — "process-activity-job.test.ts: updated, current; checks the heartbeat and the result." — `subject:27d46aa93292 rule:0216d2d38799`
