# Review: TemporalWorkflowScheduleSource

| Field | Value |
|-------|-------|
| Task | `task-workflow.TemporalWorkflowScheduleSource.md` |
| Subject | `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts` |
| Identity | `automationservice/typescript/workflow/TemporalWorkflowScheduleSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts:44` "export class TemporalWorkflowScheduleSourceDependencies {}" / `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts:47` "export function makeTemporalWorkflowScheduleSource(" / `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts:54` "new TemporalWorkflowScheduleSource(" — `subject:6d8bc4ce2278 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:387` ": makeTemporalWorkflowScheduleSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts:47` "export function makeTemporalWorkflowScheduleSource(" — `subject:6d8bc4ce2278 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/workflow/temporal-workflow-schedule-source.ts:34` "`scheduled-workflow:${trigger.scheduleId}:${trigger.triggerId}`" — "Nothing described is missing: the three parts are joined by colons." — `subject:fb583cab5c3a rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/workflow/temporal-workflow-schedule-source.test.ts:30` "assert.deepEqual(collected, [" — "temporal-workflow-schedule-source.test.ts: unchanged and current; checks the exact message." — `subject:49f3337d0bfd rule:0216d2d38799`
