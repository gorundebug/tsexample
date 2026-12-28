# Task: `CountOrderProcessed`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `process` |
| File | `analyticsservice/src/internal/functions/analytics/count-order-processed.ts` |
| Test | `analyticsservice/test/functions/analytics/count-order-processed.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Count successful and unsuccessful order result events using the event ID to recognize redelivery, then return every event unchanged for acknowledgement.




## Stream types
- Input: `OrderProcessed` — `model_ts/src/types/order-processed.ts`
- Output: `OrderProcessed` — `model_ts/src/types/order-processed.ts`

## Checklist

- [x] Read `servicegen://semantics/operator-selection` for the `process` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/analytics/count-order-processed.ts` and preserve its generated contract
- [x] Inspect input type `OrderProcessed` in `model_ts/src/types/order-processed.ts`
- [x] Inspect output type `OrderProcessed` in `model_ts/src/types/order-processed.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `analyticsservice/test/functions/analytics/count-order-processed.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task analyticsservice/typescript/analytics/CountOrderProcessed/operator"` and record answers through the checker (task ledger `review-analytics.CountOrderProcessed.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/analytics/task-analytics.CountOrderProcessed.md — CountOrderProcessed — TypeScript — done`