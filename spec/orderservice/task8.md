# Task 8/8: `SoftDeadline`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `delay` |
| File | `orderservice/src/internal/functions/order/soft-deadline.ts` |
| Test | `orderservice/test/functions/order/soft-deadline.test.ts` |
| Service | `Order Service` |


## Behaviour

Trigger the timeout branch shortly before the request deadline, leaving the configured duration to assemble a response.
When no request deadline exists, use the configured duration itself. Never wait past an existing deadline.




## Stream types
- Input: `Order` — `orderservice/src/internal/types/order.ts`
- Output: `Order` — `orderservice/src/internal/types/order.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/order/soft-deadline.ts` and preserve its generated contract
- [x] Inspect input type `Order` in `orderservice/src/internal/types/order.ts`
- [x] Inspect output type `Order` in `orderservice/src/internal/types/order.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `orderservice/test/functions/order/soft-deadline.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] orderservice/task8.md — SoftDeadline — TypeScript — done`