import assert from "node:assert/strict";
import test from "node:test";

import { RouteAnalyticsResult } from "#internal/functions/multijoinanalytics/route-analytics-result.js";

void test("Selects the high-value branch at the threshold", () => {
  const fn = new RouteAnalyticsResult();
  assert.throws(() => fn.buildSwitch(undefined as never, []), /exactly 2/);
  const branches = [
    { name: "high", valueType: () => "AnalyticsResult", whenConsumer: () => undefined as never },
    { name: "standard", valueType: () => "AnalyticsResult", whenConsumer: () => undefined as never }
  ];
  const route = fn.buildSwitch(undefined as never, branches);
  assert.equal(route({ key: "high", total: 50, kind: "multi" }), 0);
  assert.equal(route({ key: "low", total: 49, kind: "multi" }), 1);
});
