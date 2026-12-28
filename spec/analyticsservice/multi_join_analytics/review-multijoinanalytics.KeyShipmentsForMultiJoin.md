# Review: KeyShipmentsForMultiJoin

| Field | Value |
|-------|-------|
| Task | `task-multijoinanalytics.KeyShipmentsForMultiJoin.md` |
| Subject | `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts` |
| Identity | `analyticsservice/typescript/multijoinanalytics/KeyShipmentsForMultiJoin/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts:32` "export class KeyShipmentsForMultiJoinDependencies {}" / `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts:34` "export function makeKeyShipmentsForMultiJoin(" / `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts:43` "new KeyShipmentsForMultiJoin(" — `subject:706438892179 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:355` ": makeKeyShipmentsForMultiJoin(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts:34` "export function makeKeyShipmentsForMultiJoin(" — `subject:706438892179 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts:27` "return out.out(context, { key: value.key, value });" — "Nothing described is missing: the event is keyed by its correlation key and passed on as it is." — `subject:cefb3baf37c4 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/multijoinanalytics/key-shipments-for-multi-join.test.ts:21` "assert.deepEqual(collected, [{ key: \"order-1\", value }]);" — "key-shipments-for-multi-join.test.ts: updated, current; checks the key and that the same value is passed on." — `subject:4e1f36bdf123 rule:0216d2d38799`
