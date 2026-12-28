# Review: LocalScheduleSource

| Field | Value |
|-------|-------|
| Task | `task-cron.LocalScheduleSource.md` |
| Subject | `automationservice/src/internal/functions/cron/local-schedule-source.ts` |
| Identity | `automationservice/typescript/cron/LocalScheduleSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/cron/local-schedule-source.ts:44` "export class LocalScheduleSourceDependencies {}" / `automationservice/src/internal/functions/cron/local-schedule-source.ts:47` "export function makeLocalScheduleSource(" / `automationservice/src/internal/functions/cron/local-schedule-source.ts:54` "new LocalScheduleSource(" — `subject:38a9043f8b0b rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:447` ": makeLocalScheduleSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/cron/local-schedule-source.ts:47` "export function makeLocalScheduleSource(" — `subject:38a9043f8b0b rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/cron/local-schedule-source.ts:34` "`local:${trigger.scheduleId}:${trigger.triggerId}`" — "Nothing described is missing: the word local, the schedule ID and the trigger ID are joined by colons." — `subject:3918e02f8b38 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/cron/local-schedule-source.test.ts:30` "assert.deepEqual(collected, [" — "local-schedule-source.test.ts: unchanged and current; checks the exact message." — `subject:3e07f7805107 rule:0216d2d38799`
