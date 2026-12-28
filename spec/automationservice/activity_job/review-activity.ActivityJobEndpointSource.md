# Review: ActivityJobEndpointSource

| Field | Value |
|-------|-------|
| Task | `task-activity.ActivityJobEndpointSource.md` |
| Subject | `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts` |
| Identity | `automationservice/typescript/activity/ActivityJobEndpointSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts:48` "export class ActivityJobEndpointSourceDependencies {}" / `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts:51` "export function makeActivityJobEndpointSource(" / `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts:58` "new ActivityJobEndpointSource(" — `subject:d67f262ecb31 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:159` ": makeActivityJobEndpointSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts:51` "export function makeActivityJobEndpointSource(" — `subject:d67f262ecb31 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/activity/activity-job-endpoint-source.ts:37` "return stream.collect(context, value);" — "Nothing described is missing: the received job enters the graph unchanged and the runtime returns the result; the stream ID is chosen on the sending side." — `subject:f06d80dcadd9 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/activity/activity-job-endpoint-source.test.ts:26` "assert.deepEqual(collected, [\"job-1\"]);" — "activity-job-endpoint-source.test.ts: updated, current; checks that the job enters the graph unchanged." — `subject:6f7a64595cb6 rule:0216d2d38799`
