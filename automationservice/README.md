# Automation Service

Generated TypeScript service package.

```sh
make init            # [host] install pinned dependencies
make build           # [host] compile the service
make test            # [Docker] run Node tests from copied sources
make test-host       # [host] run Node tests with the local toolchain
make coverage        # [host] run tests with Node coverage
make typecheck       # [host] strict TypeScript project-reference check
make lint            # [Docker] typecheck and ESLint on copied sources
make lint-host       # [host] typecheck and ESLint with the local toolchain
make fmt             # [host] format sources with Prettier
make docker-build    # [Docker] build the autonomous runtime image from copied sources
make docker-up       # [Docker] build and start only this service
make docker-up-dev   # [Docker] start with this directory mounted read-only
make debug DEBUG_PORT=2345 # [Docker] start Node inspector using this host port
make docker-down     # [Docker] stop the standalone runtime stack
make docker-down-dev # [Docker] stop the standalone development stack
make docker-clean    # [Docker] stop the service and remove its volumes
make clean           # [host] remove TypeScript build/cache artifacts
make help            # [host] list generated targets
```

Direct commands default to pinned registry packages (`USE_LOCAL_MODULES=0`) and
ignore an enclosing pnpm workspace. A generated project explicitly passes
`USE_LOCAL_MODULES=1`. For a separately obtained service plus unpublished
modules, place the modules next to it using their generated directory names:

```sh
make build USE_LOCAL_MODULES=1
make docker-build USE_LOCAL_MODULES=1
```

After publishing and pinning those packages, omit the flag or pass
`USE_LOCAL_MODULES=0`. Make does not auto-detect sibling packages.
`DEPENDENCY_PROXY_DIR` independently controls download routing.

The inspector always listens on `2345` inside the container; `DEBUG_PORT`
selects the forwarded host port.

The default application listeners are HTTP `9094`
and gRPC `9204`. The generated
`AUTOMATION_SERVICE_HTTP_PORT` and
`AUTOMATION_SERVICE_GRPC_PORT` variables change the
listener and container-side mapping; the corresponding `_HOST_HTTP_PORT` and
`_HOST_GRPC_PORT` variables change only host forwarding.

Use `make debug` to start the development image with the Node inspector on
`localhost:2345`. Source maps are enabled. Send `SIGUSR1` for a Node diagnostic
report or `SIGUSR2` for a heap snapshot; artifacts are written below
`.artifacts/node-diagnostics` in development and `/tmp/node-diagnostics` in the
minimal runtime image.

## Generated service structure

Runtime ownership follows responsibilities, not pipeline boundaries:

| File | Responsibility |
| --- | --- |
| `streams.generated.ts` | All streams, global topological initialization, final connections |
| `makers.generated.ts` | Per-node business-function makers, safe to import in workflows |
| `functions.generated.ts` | One instance per node or endpoint use and ordered initializer groups |
| `infrastructure-makers.generated.ts` | Configured infrastructure construction |
| `endpoints.generated.ts` | Endpoint adapters and handlers |
| `clients.generated.ts`, `servers.generated.ts` | Client and server instances |
| `connectors.generated.ts` | Data connectors and Temporal worker registration |
| `substreams.generated.ts` | Stable typed SubStream accessors |
| `serde.generated.ts` | Serialization registration |
| `service.generated.ts` | Service lifecycle coordination |
| `graph.generated.ts` | Compatible, workflow-safe exports only |

Every initializer group starts all of its functions concurrently, even when
streams using them belong to different pipelines. The next group starts only
after all peers settle successfully. Each node constructs its own function instance with its typed stream or endpoint
config; each Temporal workflow creates its own makers, functions and
streams. Cross-pipeline links follow the same global dependency order as links
inside a pipeline. User-owned business implementations and custom hooks remain
separate and survive regeneration.
