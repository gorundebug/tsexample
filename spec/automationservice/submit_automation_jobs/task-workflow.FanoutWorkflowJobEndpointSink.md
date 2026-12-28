# Task: `FanoutWorkflowJobEndpointSink`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `temporal-sink` |
| File | `automationservice/src/internal/functions/workflow/fanout-workflow-job-endpoint-sink.ts` |
| Test | `automationservice/test/functions/workflow/fanout-workflow-job-endpoint-sink.test.ts` |
| Service | `Automation Service` |


## Behaviour

Start one automation job as a fan-out Temporal Workflow, which returns no result.
Use the stream ID as the job identity and pass the job through unchanged.




## Stream types

## Checklist

- [x] Read `servicegen://semantics/temporal-orchestration` for the `temporal-sink` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/workflow/fanout-workflow-job-endpoint-sink.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `automationservice/test/functions/workflow/fanout-workflow-job-endpoint-sink.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/workflow/FanoutWorkflowJobEndpointSink/sink"` and record answers through the checker (task ledger `review-workflow.FanoutWorkflowJobEndpointSink.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/submit_automation_jobs/task-workflow.FanoutWorkflowJobEndpointSink.md — FanoutWorkflowJobEndpointSink — TypeScript — done`