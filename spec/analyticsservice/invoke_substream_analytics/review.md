# Review: review

- [x] SA-GRAPH-002 — `analyticsService/invokeSubstreamAnalytics` — ok — `graph/example.generated.yaml:693` "invokeSubstreamAnalytics:" / `graph/example.generated.yaml:702` "type: Map" / `graph/example.generated.yaml:701` "source: substreamAnalyticsInput" — `subject:945d9c18ccb1 rule:2e78dd3a737a`
- [x] SA-LIFECYCLE-003 — `analyticsService/invokeSubstreamAnalytics/substreamAnalyticsInput` — ok — `graph/example.generated.yaml:707` "type: Input" / `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:44` "public stop(_context: Context): Promise<void> {" — `subject:0eb7e0536c1a rule:ee358bb03985`
- [x] SA-LIFECYCLE-003 — `analyticsService/invokeSubstreamAnalytics/writeSubstreamAnalytics` — ok — `graph/example.generated.yaml:713` "type: Sink" / `analyticsservice/src/internal/functions/endpoint/substream-analytics-result-sink.ts:47` "public endRequest(" — `subject:1f14ea729a89 rule:ee358bb03985`
