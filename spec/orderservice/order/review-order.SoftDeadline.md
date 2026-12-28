# Review: SoftDeadline

| Field | Value |
|-------|-------|
| Task | `task-order.SoftDeadline.md` |
| Subject | `orderservice/src/internal/functions/order/soft-deadline.ts` |
| Identity | `orderservice/typescript/order/SoftDeadline/operator` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:54` "export class SoftDeadlineDependencies {}" / `orderservice/src/internal/functions/order/soft-deadline.ts:57` "export function makeSoftDeadline(" / `orderservice/src/internal/functions/order/soft-deadline.ts:83` "resolve(result);" — `subject:f7a4aead6843 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:145` ": makeSoftDeadline(context, config, environment, undefined);" / `orderservice/src/internal/functions/order/soft-deadline.ts:57` "export function makeSoftDeadline(" — `subject:f7a4aead6843 rule:dbc8eaff63e2`
- [x] SA-CONFIG-002 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:71` "verifyConfig(snapshot) {" / `orderservice/src/internal/functions/order/soft-deadline.ts:80` "result.delayMs = parse(snapshot);" — `subject:83acbc5af180 rule:ed0acfa3f233`
- [x] SA-ERROR-002 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:49` "err(error instanceof Error ? error : new Error(String(error)))" / `orderservice/src/internal/functions/order/soft-deadline.ts:76` "return error instanceof Error ? error : new Error(String(error));" — `subject:83acbc5af180 rule:c3948681de40`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:35` "return remaining === undefined ? this.delayMs : Math.max(0, remaining - this.delayMs);" — "Nothing described is missing: the delay ends the configured duration before the deadline, is that duration without a deadline and is never negative. Not mentioned: a failed delay is logged and the order is dropped." — `subject:234393e64c82 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/order/soft-deadline.test.ts:29` "assert.ok(duration >= 700 && duration <= 900" — "soft-deadline.test.ts: updated, current; checks the margin before a deadline, no deadline, an expired deadline, a failed delay and configuration reload." — `subject:ce235d7d4fd6 rule:0216d2d38799`
