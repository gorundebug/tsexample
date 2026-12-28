# Review: KeyOrdersForJoin

| Field | Value |
|-------|-------|
| Task | `task-joinanalytics.KeyOrdersForJoin.md` |
| Subject | `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts` |
| Identity | `analyticsservice/typescript/joinanalytics/KeyOrdersForJoin/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts:28` "export class KeyOrdersForJoinDependencies {}" / `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts:30` "export function makeKeyOrdersForJoin(" / `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts:39` "new KeyOrdersForJoin(" — `subject:263be70ba659 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:295` ": makeKeyOrdersForJoin(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts:30` "export function makeKeyOrdersForJoin(" — `subject:263be70ba659 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/joinanalytics/key-orders-for-join.ts:23` "return out.out(context, { key: value.key, value });" — "Nothing described is missing: the event is keyed by its correlation key and passed on as it is." — `subject:02bdd6ce7438 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/joinanalytics/key-orders-for-join.test.ts:21` "assert.deepEqual(collected, [{ key: \"order-1\", value }]);" — "key-orders-for-join.test.ts: updated, current; checks the key and that the same value is passed on." — `subject:1c3dd62df4e2 rule:0216d2d38799`
