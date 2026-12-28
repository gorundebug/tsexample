# Task: `ProcessActivityJob`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `map` |
| File | `automationservice/src/internal/functions/automation/process-activity-job.ts` |
| Test | `automationservice/test/functions/automation/process-activity-job.test.ts` |
| Service | `Automation Service` |


## Behaviour

Record Activity progress with DurableCallHeartbeat, using the value processing: followed by the job. Return the job prefixed with activity:processed:




## Stream types

## Checklist

- [x] Read `servicegen://semantics/operator-selection` for the `map` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/automation/process-activity-job.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `automationservice/test/functions/automation/process-activity-job.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/automation/ProcessActivityJob/operator"` and record answers through the checker (task ledger `review-automation.ProcessActivityJob.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/activity_job/task-automation.ProcessActivityJob.md — ProcessActivityJob — TypeScript — done`