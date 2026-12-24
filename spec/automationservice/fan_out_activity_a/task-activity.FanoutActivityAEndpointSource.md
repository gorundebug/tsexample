# Task: `FanoutActivityAEndpointSource`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `temporal-source` |
| File | `automationservice/src/internal/functions/activity/fanout-activity-a-endpoint-source.ts` |
| Test | `automationservice/test/functions/activity/fanout-activity-a-endpoint-source.test.ts` |
| Service | `Automation Service` |





## Stream types

## Checklist

- [x] Read `servicegen://semantics/temporal-orchestration` for the `temporal-source` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/activity/fanout-activity-a-endpoint-source.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `automationservice/test/functions/activity/fanout-activity-a-endpoint-source.test.ts`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task automationservice/typescript/activity/FanoutActivityAEndpointSource/source"` and record answers through the checker (task ledger `review-activity.FanoutActivityAEndpointSource.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] automationservice/fan_out_activity_a/task-activity.FanoutActivityAEndpointSource.md — FanoutActivityAEndpointSource — TypeScript — done`