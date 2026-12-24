# Task: `ProcessWorkflowJob`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `map` |
| File | `automationservice/src/internal/functions/automation/process-workflow-job.ts` |
| Test | `automationservice/test/functions/automation/process-workflow-job.test.ts` |
| Service | `Automation Service` |


## Behaviour

Continue the Workflow as new once, then return its final result.




## Stream types

## Checklist

- [x] Read `servicegen://semantics/operator-selection` for the `map` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/automation/process-workflow-job.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `automationservice/test/functions/automation/process-workflow-job.test.ts`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/automation/ProcessWorkflowJob/operator"` and record answers through the checker (task ledger `review-automation.ProcessWorkflowJob.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/workflow_job/task-automation.ProcessWorkflowJob.md — ProcessWorkflowJob — TypeScript — done`