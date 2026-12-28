# Review: SequentialActivityBEndpointSource

| Field | Value |
|-------|-------|
| Task | `task-activity.SequentialActivityBEndpointSource.md` |
| Subject | `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts` |
| Identity | `automationservice/typescript/activity/SequentialActivityBEndpointSource/source` |

- [x] SA-MAKER-003 — ok — `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts:51` "export class SequentialActivityBEndpointSourceDependencies {}" / `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts:54` "export function makeSequentialActivityBEndpointSource(" / `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts:61` "new SequentialActivityBEndpointSource(" — `subject:8c85a743e958 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `automationservice/src/internal/app/makers.generated.ts:423` ": makeSequentialActivityBEndpointSource(context, config, environment, undefined);" / `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts:54` "export function makeSequentialActivityBEndpointSource(" — `subject:8c85a743e958 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `automationservice/src/internal/functions/activity/sequential-activity-b-endpoint-source.ts:40` "return stream.collect(context, value);" — "Nothing described is missing: the received job enters the graph unchanged and the runtime returns the result; the stream ID is chosen on the sending side." — `subject:2b857ffaf9b3 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `automationservice/test/functions/activity/sequential-activity-b-endpoint-source.test.ts:26` "assert.deepEqual(collected, [\"job-1\"]);" — "sequential-activity-b-endpoint-source.test.ts: updated, current; checks that the job enters the graph unchanged." — `subject:996400d66b87 rule:0216d2d38799`
