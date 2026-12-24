# Task: `LocalScheduleSource`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `schedule-source` |
| File | `automationservice/src/internal/functions/cron/local-schedule-source.ts` |
| Test | `automationservice/test/functions/cron/local-schedule-source.test.ts` |
| Service | `Automation Service` |


## Behaviour

Create a job message identifying the local scheduled firing.




## Stream types

## Checklist

- [x] Read `servicegen://semantics/local-scheduling` for the `schedule-source` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/cron/local-schedule-source.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `automationservice/test/functions/cron/local-schedule-source.test.ts`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/cron/LocalScheduleSource/source"` and record answers through the checker (task ledger `review-cron.LocalScheduleSource.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/submit_automation_jobs/task-cron.LocalScheduleSource.md — LocalScheduleSource — TypeScript — done`