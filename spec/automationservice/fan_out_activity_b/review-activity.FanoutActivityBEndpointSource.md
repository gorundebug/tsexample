# Review: FanoutActivityBEndpointSource

| Field | Value |
|-------|-------|
| Task | `task-activity.FanoutActivityBEndpointSource.md` |
| Subject | `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts` |
| Identity | `automationservice/typescript/activity/FanoutActivityBEndpointSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts:51` "export class FanoutActivityBEndpointSourceDependencies {}" / `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts:54` "export function makeFanoutActivityBEndpointSource(" / `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts:61` "new FanoutActivityBEndpointSource(" — `subject:6f8e804eba87 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:207` ": makeFanoutActivityBEndpointSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts:54` "export function makeFanoutActivityBEndpointSource(" — `subject:6f8e804eba87 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/activity/fanout-activity-b-endpoint-source.ts:40` "return stream.collect(context, value);" — "Nothing described is missing: the received job enters the graph unchanged and the runtime returns the result; the stream ID is chosen on the sending side." — `subject:3ae2ee84b8fb rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/activity/fanout-activity-b-endpoint-source.test.ts:26` "assert.deepEqual(collected, [\"job-1\"]);" — "fanout-activity-b-endpoint-source.test.ts: updated, current; checks that the job enters the graph unchanged." — `subject:56691ad26add rule:0216d2d38799`
