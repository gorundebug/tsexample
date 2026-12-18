# Task 30/36: `WorkflowPause`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `delay` |
| File | `automationservice/src/internal/functions/automation/workflow-pause.ts` |
| Test | `automationservice/test/functions/automation/workflow-pause.test.ts` |
| Service | `Automation Service` |


## Behaviour

Use the same Delay contract backed by the Temporal Workflow timer.




## Stream types

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `automationservice/src/internal/functions/automation/workflow-pause.ts` and preserve its generated contract
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `automationservice/test/functions/automation/workflow-pause.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] automationservice/task30.md — WorkflowPause — TypeScript — done`