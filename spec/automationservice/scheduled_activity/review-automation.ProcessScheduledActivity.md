# Review: ProcessScheduledActivity

| Field | Value |
|-------|-------|
| Task | `task-automation.ProcessScheduledActivity.md` |
| Subject | `automationservice/src/internal/functions/automation/process-scheduled-activity.ts` |
| Identity | `automationservice/typescript/automation/ProcessScheduledActivity/operator` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:29` "export class ProcessScheduledActivityDependencies {}" / `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:32` "export function makeProcessScheduledActivity(" / `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:41` "new ProcessScheduledActivity(" — `subject:86cc3a55ecc1 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:327` ": makeProcessScheduledActivity(context, config, environment, undefined);" / `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:32` "export function makeProcessScheduledActivity(" — `subject:86cc3a55ecc1 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:24` "`processing:${value}`" / `automationservice/src/internal/functions/automation/process-scheduled-activity.ts:25` "`activity:processed:${value}`" — "Nothing described is missing: the heartbeat value and the prefix are as described. Not mentioned: a failed heartbeat is reported by the runtime." — `subject:7d967922c10d rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/automation/process-scheduled-activity.test.ts:27` "assert.deepEqual(heartbeats, [\"processing:job-1\"]);" — "process-scheduled-activity.test.ts: updated, current; checks the heartbeat and the result." — `subject:5aacc0632d59 rule:0216d2d38799`
