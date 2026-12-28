# Review: TemporalActivityScheduleSource

| Field | Value |
|-------|-------|
| Task | `task-activity.TemporalActivityScheduleSource.md` |
| Subject | `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts` |
| Identity | `automationservice/typescript/activity/TemporalActivityScheduleSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:47` "export class TemporalActivityScheduleSourceDependencies {}" / `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:50` "export function makeTemporalActivityScheduleSource(" / `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:57` "new TemporalActivityScheduleSource(" — `subject:e99a09f350d5 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:351` ": makeTemporalActivityScheduleSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:50` "export function makeTemporalActivityScheduleSource(" — `subject:e99a09f350d5 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:36` "`scheduled:${trigger.triggerId}`" / `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts:37` "`scheduled-activity:${trigger.scheduleId}:${trigger.triggerId}`" — "Nothing described is missing: the heartbeat and the three parts of the message match. Not mentioned: a failed heartbeat stops the job with its cause." — `subject:d2fd860f4015 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/activity/temporal-activity-schedule-source.test.ts:36` "assert.deepEqual(heartbeats, [" — "temporal-activity-schedule-source.test.ts: updated, current; checks the heartbeat and the exact message." — `subject:e73879136740 rule:0216d2d38799`
