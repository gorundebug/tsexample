# Implementation Rules

Follow `spec/implementation-order.md` and the implementation order in each service and pipeline.

These rules apply to every `spec/*/*/task-*.md`. The generated graph and transport
contracts are the source of truth; business implementations and their tests are
user-owned extension points.

## Project invariants

- Project root: `example/`
- Graph: `example/graph/example.generated.yaml`
- Never edit a file whose name contains `generated`; those files are replaced
  during project merge.
- Never change generated signatures, topology wiring, IDs, config keys, or
  transport contracts in order to make an implementation easier.
- Change `.proto`/OpenAPI source and regenerate; never patch generated bindings.
- Preserve the message/stream context received from the framework.
- Each stream and endpoint use has its own maker and instance, even when
  several nodes reference the same business function. The maker receives the
  supplied context, concrete typed stream/endpoint configuration, environment
  and typed nullable Dependencies. Share state only through explicit dependencies.
- Operator configuration, metrics and tracing remain local to each stream.
- Do not keep mutable per-request state in function objects: shared instances
  may process requests concurrently.
- Identify the affected tasks in `spec`; complete the connected implementation
  and then record their checklist and successful verification evidence.
- Run `make architecture-check` before completion. The generated
  `scripts/architecture-rules.generated.json` is the authoritative rule catalog.
- Review the applicable units after implementation. Run `make architecture-check
  ARCHITECTURE_CHECK_ARGS="--review-queue --task <stable task ID>"`; submit the
  issued subject and rule fingerprints, verdict, exact file/line/fragment citations
  and optional note as JSON to `--review-answer -` through stdin, or use the
  MCP review tools. Findings identify the guidance to read; stale and unanswered
  subjects are still open. Keep the Markdown review records beside the tasks.
  See `make architecture-check ARCHITECTURE_CHECK_ARGS=--help` for task verification.

## Tests

| Kind | What it needs | Command |
|------|---------------|---------|
| Fast | nothing outside the process | `make test`, for every task |
| Integration | a real database, broker, storage or service | `make integration-test`, once for a finished group of tasks |
| Manual | special hardware, a paid service or a large cluster | its own make target |

- The generated tests call a function in the order of the runtime, through the test
  modules of the SDK: `teststreams`, `testhttpsource`, `testhttpsink`,
  `testgrpcsource`, `testgrpcsink`. Replace the TODO values and expectations, add
  cases, then remove the skip "not yet implemented". Do not write own fakes for
  what these modules already provide.
- An integration test is marked in its file, so that `make test` leaves it out.
  The section of each language below says how.
- Integration tests run from a project target that starts what they need and
  removes it afterwards. Add the target to the root `Makefile` after the include
  and attach it to the standard command: `integration-test: my-database-test`.
- An integration test fails when its database or service is missing. It never
  skips itself: a skipped test looks like a passed one.
- Run the tests of such a target through `bash scripts/no-skipped-tests.generated.sh
  <command>`: it fails when a test was skipped or no test ran. Go needs `-v`.
- List every manual test and check script in `spec/manual-tests.md`, one line each:
  ``- `path/to/test` — reason — `make target` ``.
- When behaviour changes, change its existing test instead of adding a second
  one beside it. When behaviour is removed, delete its tests.
- When a test fails, first decide whether the code or the test is wrong. Change
  the expectation only if the requirement changed.
- `make architecture-check` reports tests that no command runs and tests that
  skip themselves. It asks to review the related tests of every changed function.

## Services

| Service | Language | Directory |
|---------|----------|-----------|
| `Analytics Service` | `TypeScript` | `analyticsservice/` |
| `Automation Service` | `TypeScript` | `automationservice/` |
| `Inventory Service` | `TypeScript` | `inventoryservice/` |
| `Order Service` | `TypeScript` | `orderservice/` |












## TypeScript rules

- Business functions are user-owned classes implementing the generated
  interfaces. Keep their method signatures unchanged. Function and
  infrastructure makers always return a `Promise`; synchronous makers are not
  part of the generated contract.
- Propagate `MessageContext`, await collectors and senders, and do not create
  detached promises for graph work whose completion belongs to the request.
- Never lose the cause of a failure. When you return or raise an error from
  another call, wrap the original one and say what was being done:
  `` throw new Error(`load order ${id}`, { cause: error }) ``.
  Do not replace it with a new general message, turn it into text, or ignore it.
  A public response may hide the details, but log the complete error first.
- Use the generated workspace commands:
  - build and strict type checking: `make docker-build`
  - tests: `make test`
  - lint and formatting checks: `make lint`
- Implement the generated `test/functions/*.test.ts` files.
- Integration tests: name the file `*.integration.test.ts` and run it with the
  package script `test:integration`.
- Do not modify `*.generated.ts`, generated protobuf/OpenAPI sources, or
  generated package manifests.



## Temporal Workflow determinism

- A function reached from a `temporalExecutionType: Workflow` endpoint is
  replayed by Temporal. It must be deterministic even when the same code is
  also reachable from an ordinary process-side endpoint.
- Do not perform network or filesystem I/O, read process environment or wall
  clocks, generate unrestricted random values, access process-side stores, or
  start native threads, executors, goroutines, asyncio tasks, or detached
  promises from Workflow business code.
- Use the existing generated graph APIs. `Delay` selects the official Temporal
  Workflow timer automatically; `TaskPool` and `PriorityTaskPool` select the
  generated deterministic workflow-local schedulers.
- Emit logs, metrics and traces only through the framework interfaces supplied
  to the Workflow. They are backed by the official replay-safe SDK APIs; never
  call process exporters from Workflow code.
- Go Workflow code must pass the generated `golang-workflowcheck` target.
  Python Workflows run in the official default sandbox. TypeScript Workflows
  are bundled by the official SDK, but deterministic user code remains the
  author's responsibility.


## Endpoint and serialization rules

- External request/response types belong to protobuf/OpenAPI contracts.
- Internal stream types belong to the language backend's model package.
- Convert between external and internal types in endpoint handlers.
- Add serialization only where data crosses a process/storage boundary.
- The task of an HTTP or gRPC Input contains a `Call example`. Complete the
  command, run it against the running project and record the response there.
  `make architecture-check` does not accept the task without it.

## Priority of truth

1. Current task file.
2. Graph definition.
3. `.proto`/OpenAPI source contracts.
4. Generated type signatures.
5. servicelib runtime semantics for the selected language.