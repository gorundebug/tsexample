# Review: AnalyticsScheduleSource

| Field | Value |
|-------|-------|
| Task | `task-cron.AnalyticsScheduleSource.md` |
| Subject | `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts` |
| Identity | `analyticsservice/typescript/cron/AnalyticsScheduleSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts:44` "export class AnalyticsScheduleSourceDependencies {}" / `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts:47` "export function makeAnalyticsScheduleSource(" / `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts:54` "new AnalyticsScheduleSource(" — `subject:b0a47acb478b rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:139` ": makeAnalyticsScheduleSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts:47` "export function makeAnalyticsScheduleSource(" — `subject:b0a47acb478b rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/cron/analytics-schedule-source.ts:34` "`analytics:${trigger.scheduleId}:${trigger.triggerId}`" — "Nothing described is missing: the three parts are joined by colons." — `subject:242a1e28f4d2 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/cron/analytics-schedule-source.test.ts:26` "assert.deepEqual(collected, [" — "analytics-schedule-source.test.ts: unchanged and current; checks the exact message." — `subject:f599ee44a0d8 rule:0216d2d38799`
