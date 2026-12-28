# Review: KeyPaymentsForJoin

| Field | Value |
|-------|-------|
| Task | `task-joinanalytics.KeyPaymentsForJoin.md` |
| Subject | `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts` |
| Identity | `analyticsservice/typescript/joinanalytics/KeyPaymentsForJoin/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts:28` "export class KeyPaymentsForJoinDependencies {}" / `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts:30` "export function makeKeyPaymentsForJoin(" / `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts:39` "new KeyPaymentsForJoin(" — `subject:81ecf55fae40 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:307` ": makeKeyPaymentsForJoin(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts:30` "export function makeKeyPaymentsForJoin(" — `subject:81ecf55fae40 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/joinanalytics/key-payments-for-join.ts:23` "return out.out(context, { key: value.key, value });" — "Nothing described is missing: the event is keyed by its correlation key and passed on as it is." — `subject:700b6d19d24e rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/joinanalytics/key-payments-for-join.test.ts:21` "assert.deepEqual(collected, [{ key: \"order-1\", value }]);" — "key-payments-for-join.test.ts: updated, current; checks the key and that the same value is passed on." — `subject:5f428b6899de rule:0216d2d38799`
