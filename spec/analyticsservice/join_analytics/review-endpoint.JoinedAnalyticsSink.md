# Review: JoinedAnalyticsSink

| Field | Value |
|-------|-------|
| Task | `task-endpoint.JoinedAnalyticsSink.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts` |
| Identity | `analyticsservice/typescript/endpoint/JoinedAnalyticsSink/sink` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts:54` "export class JoinedAnalyticsSinkDependencies {}" / `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts:56` "export function makeJoinedAnalyticsSink(" / `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts:63` "new JoinedAnalyticsSink(" — `subject:39ef9eca6bca rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:319` ": makeJoinedAnalyticsSink(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts:56` "export function makeJoinedAnalyticsSink(" — `subject:39ef9eca6bca rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/joined-analytics-sink.ts:40` "value.kind !== \"join\" || expected[value.key] !== value.total" — "Nothing described is missing: any other result returns an error." — `subject:62f4a60ba511 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/joined-analytics-sink.test.ts:29` "assert.throws(" — "joined-analytics-sink.test.ts: updated, current; checks the accepted result and the rejection of wrong ones." — `subject:4e805173e03d rule:0216d2d38799`
