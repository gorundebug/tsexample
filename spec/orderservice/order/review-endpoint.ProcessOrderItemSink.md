# Review: ProcessOrderItemSink

| Field | Value |
|-------|-------|
| Task | `task-endpoint.ProcessOrderItemSink.md` |
| Subject | `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts` |
| Identity | `orderservice/typescript/endpoint/ProcessOrderItemSink/sink` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:123` "export class ProcessOrderItemSinkDependencies {}" / `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:126` "export function makeProcessOrderItemSink(" / `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:133` "new ProcessOrderItemSink(" — `subject:70f2a9539d26 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:109` ": makeProcessOrderItemSink(context, config, environment, undefined);" / `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:126` "export function makeProcessOrderItemSink(" — `subject:70f2a9539d26 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:96` "unitPrice: state.unitPrice," / `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts:116` "status: \"PROCESSING_ERROR\"," — "Nothing described is missing: the response is combined with the original item and a failed call gives a non-reserved result with its message." — `subject:cb933aeb5991 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/endpoint/process-order-item-sink.test.ts:109` "assert.equal(result.status, \"PROCESSING_ERROR\");" — "process-order-item-sink.test.ts: updated, current; checks the request, the combined response and the result of a failed call." — `subject:83e49374e544 rule:0216d2d38799`
