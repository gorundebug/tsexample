import {
  FunctionCollector,
  Properties,
  StreamContext,
  StubSerde,
  makeStreamSerde,
  noopLogger,
  type MessageContext,
  type TypedStream,
  type TypedStreamConsumer,
  type StreamSerde
} from "@gorundebug/tsservicelib/runtime";
import type { RuntimeEnvironment, Stream, StreamConfig } from "@gorundebug/tsservicelib/runtime";

const config: StreamConfig = {
  id: 1,
  name: "test",
  properties: new Properties(),
  type: "Map",
  pipeline: "test",
  idService: 4,
  idSource: 0,
  idSources: [],
  xPos: 0,
  yPos: 0
};

export class TestStream implements Stream {
  public readonly id = config.id;
  public readonly name = config.name;
  public readonly transformationName = config.type;

  public runtimeEnvironment(): RuntimeEnvironment {
    throw new Error("runtime environment is not used by this test stream");
  }

  public config(): StreamConfig {
    return config;
  }
}

class TestTypedStream<T> extends TestStream implements TypedStream<T> {
  readonly #serde = makeStreamSerde(new StubSerde<T>());
  #consumer: TypedStreamConsumer<T> | undefined;
  public serde(): StreamSerde<T> {
    return this.#serde;
  }
  public typeName(): string {
    return this.#serde.typeName();
  }
  public consumer(): TypedStreamConsumer<T> | undefined {
    return this.#consumer;
  }
  public consumers(): readonly TypedStreamConsumer<T>[] {
    return this.#consumer === undefined ? [] : [this.#consumer];
  }
  public setConsumer(consumer: TypedStreamConsumer<T>): void {
    this.#consumer = consumer;
  }
}

/** Mapping-only fixture. Runtime lifecycle/metadata is tested by SDK integration. */
export function makeTestStreamContext<T, R, E>(values: T[], errors: E[]): StreamContext<T, R, E> {
  return new StreamContext(
    new TestTypedStream<T>(),
    undefined,
    noopLogger,
    new FunctionCollector((_: MessageContext, value: T) => {
      values.push(value);
    }),
    new FunctionCollector((_: MessageContext, value: E) => {
      errors.push(value);
    })
  );
}
