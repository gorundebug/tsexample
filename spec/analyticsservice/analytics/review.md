# Review: review

- [x] SA-GRAPH-002 — `analyticsService/analytics` — ok — `graph/example.generated.yaml:573` "analytics:" / `graph/example.generated.yaml:578` "type: Input" / `graph/example.generated.yaml:575` "endpoint: orderProcessed" — `subject:98a4ddcae39b rule:2e78dd3a737a`
- [x] SA-EFFECT-001 — `analyticsService/analytics/consumeOrderProcessed` — finding — `graph/example.generated.yaml:575` "endpoint: orderProcessed" / `analyticsservice/src/internal/functions/analytics/count-order-processed.ts:21` "this.#ordersTotal.with({ result }).inc(context);" — "The analytics metric increments for each Kafka delivery; there is no deduplication check on the order ID." — `subject:f723eaac9517 rule:a23fdf0f101d`
