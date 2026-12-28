# Review: CountOrderProcessed

| Field | Value |
|-------|-------|
| Task | `task-analytics.CountOrderProcessed.md` |
| Subject | `analyticsservice/src/internal/functions/analytics/count-order-processed.ts` |
| Identity | `analyticsservice/typescript/analytics/CountOrderProcessed/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:50` "export class CountOrderProcessedDependencies {}" / `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:53` "export function makeCountOrderProcessed(" / `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:67` "new CountOrderProcessed(" — `subject:3bc123e99904 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:127` ": makeCountOrderProcessed(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:53` "export function makeCountOrderProcessed(" — `subject:3bc123e99904 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:37` "if (!this.#seen.has(value.eventId)) {" / `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:46` "return out.out(context, value);" — "Nothing described is missing: a repeated event ID is not counted and every event is returned unchanged. Not mentioned: the last 65536 IDs are remembered in memory, so an older or restarted redelivery is counted again." — `subject:d12eb52948c9 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/analytics/count-order-processed.test.ts:35` "assert.deepEqual(collected, [confirmed, failed, confirmed]);" — "count-order-processed.test.ts: unchanged and current; checks both results, a repeated event ID and that every event is forwarded unchanged; the window size is not tested." — `subject:7d5e7cb0504d rule:0216d2d38799`
