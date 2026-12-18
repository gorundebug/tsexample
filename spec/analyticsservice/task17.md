# Task 17/26: `JoinOrderPaymentAnalytics`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `join` |
| File | `analyticsservice/src/internal/functions/joinanalytics/join-order-payment-analytics.ts` |
| Test | `analyticsservice/test/functions/joinanalytics/join-order-payment-analytics.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Join matching order and payment analytics events and emit their combined total.




## Stream types
- Output: `AnalyticsResult` — `analyticsservice/src/internal/types/analytics-result.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/joinanalytics/join-order-payment-analytics.ts` and preserve its generated contract
- [x] Inspect output type `AnalyticsResult` in `analyticsservice/src/internal/types/analytics-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `analyticsservice/test/functions/joinanalytics/join-order-payment-analytics.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/task17.md — JoinOrderPaymentAnalytics — TypeScript — done`