# Review: KeyPaymentsForMultiJoin

| Field | Value |
|-------|-------|
| Task | `task-multijoinanalytics.KeyPaymentsForMultiJoin.md` |
| Subject | `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts` |
| Identity | `analyticsservice/typescript/multijoinanalytics/KeyPaymentsForMultiJoin/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts:32` "export class KeyPaymentsForMultiJoinDependencies {}" / `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts:34` "export function makeKeyPaymentsForMultiJoin(" / `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts:43` "new KeyPaymentsForMultiJoin(" — `subject:4100528e94e8 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:343` ": makeKeyPaymentsForMultiJoin(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts:34` "export function makeKeyPaymentsForMultiJoin(" — `subject:4100528e94e8 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/multijoinanalytics/key-payments-for-multi-join.ts:27` "return out.out(context, { key: value.key, value });" — "Nothing described is missing: the event is keyed by its correlation key and passed on as it is." — `subject:59981a9d13a7 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/multijoinanalytics/key-payments-for-multi-join.test.ts:21` "assert.deepEqual(collected, [{ key: \"order-1\", value }]);" — "key-payments-for-multi-join.test.ts: updated, current; checks the key and that the same value is passed on." — `subject:a3b935656f29 rule:0216d2d38799`
