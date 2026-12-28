# Task: `TemporalActivityScheduleSource`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `schedule-source` |
| File | `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts` |
| Test | `automationservice/test/functions/activity/temporal-activity-schedule-source.test.ts` |
| Service | `Automation Service` |


## Behaviour

Record a heartbeat with the value scheduled: followed by the trigger ID, then create a job message for the durable scheduled firing: scheduled-activity, the schedule ID and the trigger ID, joined by colons.




## Stream types

## Checklist

- [x] Read `servicegen://semantics/local-scheduling` for the `schedule-source` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/activity/temporal-activity-schedule-source.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `automationservice/test/functions/activity/temporal-activity-schedule-source.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/activity/TemporalActivityScheduleSource/source"` and record answers through the checker (task ledger `review-activity.TemporalActivityScheduleSource.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/scheduled_activity/task-activity.TemporalActivityScheduleSource.md — TemporalActivityScheduleSource — TypeScript — done`