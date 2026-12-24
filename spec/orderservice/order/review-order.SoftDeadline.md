# Review: SoftDeadline

| Field | Value |
|-------|-------|
| Task | `task-order.SoftDeadline.md` |
| Subject | `orderservice/src/internal/functions/order/soft-deadline.ts` |
| Identity | `orderservice/typescript/order/SoftDeadline/operator` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:28` "export async function makeSoftDeadline(" / `orderservice/src/internal/functions/order/soft-deadline.ts:26` "export class SoftDeadlineDependencies {}" / `orderservice/src/internal/functions/order/soft-deadline.ts:47` "return result;" — `subject:ab1134b75b4f rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:28` "export async function makeSoftDeadline(" / `orderservice/src/internal/app/makers.generated.ts:111` ": makeSoftDeadline(context, config, environment, undefined);" — `subject:ab1134b75b4f rule:dbc8eaff63e2`
- [x] SA-CONFIG-002 — ok — `orderservice/src/internal/functions/order/soft-deadline.ts:41` "verifyConfig(snapshot) {" / `orderservice/src/internal/functions/order/soft-deadline.ts:45` "applyConfig(snapshot) { result.delayMs = parse(snapshot); }" — `subject:6d72888e5579 rule:ed0acfa3f233`
