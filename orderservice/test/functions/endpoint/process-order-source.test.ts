import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

import type { http } from "@gorundebug/order-service-api";
type ProcessOrderRequest = http.orderServiceApi.ProcessOrderRequest;
type ProcessOrderResponse = http.orderServiceApi.ProcessOrderResponse;
import { MessageContext } from "@gorundebug/tsservicelib/runtime";
import type {
  HandlerData,
  ResultCallback,
  ResultContext
} from "@gorundebug/tsservicelib/datasource/http";

import { ProcessOrderSource } from "#internal/functions/endpoint/process-order-source.js";
import type { Order, OrderState } from "../../../src/internal/types/index.generated.js";
import { RecordingLogger } from "../../support/logger.js";
import { makeTestStreamContext } from "../../support/stream.js";

void test("ProcessOrderSource validates, maps and correlates a complete HTTP order", async () => {
  const response = await runRequest(
    {
      customer_id: "customer-1",
      items: [
        { item_id: "item-1", sku: "SKU-001", quantity: 2, unit_price: 10 },
        { item_id: "item-2", sku: "SKU-002", quantity: 1, unit_price: 5 }
      ]
    },
    async (context, stream, state, data, result) => {
      const orders: Order[] = [];
      const errors: Error[] = [];
      const collectingStream = makeTestStreamContext<Order, OrderState, Error>(orders, errors);
      await new ProcessOrderSource(5_000).consumeMessage(
        context,
        collectingStream,
        state,
        data,
        result
      );

      assert.equal(orders.length, 1);
      const order = orders.at(0);
      assert.ok(order !== undefined);
      assert.equal(order.id, "order-from-header");
      assert.equal(order.customerId, "customer-1");
      assert.equal(order.totalAmount, 25);
      assert.equal(order.traceId, "trace-1");
      assert.deepEqual(order.items, [
        { orderId: order.id, itemId: "item-1", sku: "SKU-001", quantity: 2, unitPrice: 10 },
        { orderId: order.id, itemId: "item-2", sku: "SKU-002", quantity: 1, unitPrice: 5 }
      ]);
      assert.equal(result.messageId, "order-from-header");
      assert.ok(result.callback !== undefined);

      const firstDone = await result.callback(
        context,
        stream,
        state,
        itemState("item-1", true),
        data
      );
      assert.equal(firstDone, false);
      assert.equal(data.response.writableEnded, false);
      const secondDone = await result.callback(
        context,
        stream,
        state,
        itemState("item-2", false),
        data
      );
      assert.equal(secondDone, true);
      assert.equal(result.doneCalls, 1);
      assert.deepEqual(errors, []);
    }
  );

  assert.equal(response.status, 200);
  const body: unknown = await response.json();
  assert.ok(isProcessOrderResponse(body));
  assert.equal(body.order_id, "order-from-header");
  assert.equal(body.status, "PARTIALLY_CONFIRMED");
  assert.equal(body.total_amount, 25);
  assert.equal(body.confirmed_items?.length, 2);
  assert.equal(body.confirmed_items[1]?.error, "Order item processing failed");
});

void test("ProcessOrderSource rejects an empty order as a client error", async () => {
  const response = await runRequest({ items: [] }, () => {
    assert.fail("consume callback must not run for an invalid request");
    return Promise.resolve();
  });
  assert.equal(response.status, 400);
  assert.match(await response.text(), /items must not be empty/);
});

void test("ProcessOrderSource rejects request shapes that violate the generated OpenAPI schema", async () => {
  const response = await runRequest(
    {
      items: [{ item_id: "item-1", sku: "SKU-001", quantity: "2" }]
    },
    () => {
      assert.fail("consume callback must not run for a malformed request");
      return Promise.resolve();
    }
  );
  assert.equal(response.status, 400);
  assert.match(await response.text(), /invalid JSON body/);
});

void test("ProcessOrderSource keeps positive quantity as a business validation rule", async () => {
  const response = await runRequest(
    {
      items: [{ item_id: "item-1", sku: "SKU-001", quantity: 0 }]
    },
    () => {
      assert.fail("consume callback must not run for a business-invalid request");
      return Promise.resolve();
    }
  );
  assert.equal(response.status, 400);
  assert.match(await response.text(), /all quantities must be positive/);
});

void test("ProcessOrderSource hides an unexpected failure and logs its cause", async () => {
  const logger = new RecordingLogger();
  const failure = new Error("private upstream host and credentials");
  const response = await runRequest(
    { items: [{ item_id: "item-1", sku: "SKU-001", quantity: 1 }] },
    (context, _stream, state, data) => {
      const stream = makeTestStreamContext<Order, OrderState, Error>([], [], logger);
      new ProcessOrderSource(5_000).endRequest(context, stream, failure, state, data);
      return Promise.resolve();
    }
  );
  assert.equal(response.status, 500);
  assert.equal(await response.text(), "internal server error\n");
  assert.deepEqual(logger.errors, [failure]);
});

for (const received of [0, 1]) {
  void test(`ProcessOrderSource returns ${String(received)} item results received before the timeout`, async () => {
    const response = await runRequest(
      {
        items: [
          { item_id: "item-1", sku: "SKU-001", quantity: 2, unit_price: 10 },
          { item_id: "item-2", sku: "SKU-002", quantity: 1, unit_price: 5 }
        ]
      },
      async (context, stream, state, data, result) => {
        const collecting = makeTestStreamContext<Order, OrderState, Error>([], []);
        await new ProcessOrderSource(5_000).consumeMessage(context, collecting, state, data, result);
        const callback = result.callback;
        assert.ok(callback !== undefined);
        if (received === 1) {
          assert.equal(await callback(context, stream, state, itemState("item-1", true), data), false);
        }
        const timeout: OrderState = {
          orderId: "order-from-header",
          status: "TIMED_OUT",
          confirmedItems: [],
          totalAmount: 25,
          processedAt: new Date()
        };
        assert.equal(await callback(context, stream, state, timeout, data), true);
        // A result that arrives after the response does not change it.
        assert.equal(await callback(context, stream, state, itemState("item-2", true), data), true);
        assert.equal(result.doneCalls, 1);
      }
    );
    const body: unknown = await response.json();
    assert.ok(isRecord(body));
    assert.equal(body["status"], "TIMED_OUT");
    assert.equal(body["total_amount"], received === 1 ? 20 : 25);
    const items = (body["confirmed_items"] ?? []) as readonly unknown[];
    assert.equal(items.length, received);
  });
}

void test("ProcessOrderSource generates an order ID and applies the five-second timeout", async () => {
  const orders: Order[] = [];
  let remaining: number | undefined;
  await runRequest(
    { items: [{ item_id: "item-1", sku: "SKU-001", quantity: 1 }] },
    async (context, _stream, state, data, result) => {
      remaining = context.remainingMs();
      const collecting = makeTestStreamContext<Order, OrderState, Error>(orders, []);
      await new ProcessOrderSource().consumeMessage(context, collecting, state, data, result);
      data.response.end();
    },
    {}
  );
  assert.ok(remaining !== undefined && remaining > 4_000 && remaining <= 5_000);
  const order = orders.at(0);
  assert.ok(order !== undefined);
  assert.match(order.id, /^[0-9a-f-]{36}$/u);
  assert.equal(order.items.at(0)?.orderId, order.id);
});

void test("ProcessOrderSource rejects empty and repeated item IDs", async () => {
  const item = { item_id: "item-1", sku: "SKU-001", quantity: 1 };
  for (const items of [[{ ...item, item_id: "" }], [item, item]]) {
    const response = await runRequest({ items }, () => {
      assert.fail("consume callback must not run for a business-invalid request");
      return Promise.resolve();
    });
    assert.equal(response.status, 400);
    assert.match(await response.text(), /item IDs must be nonempty and unique/);
  }
});

function itemState(itemId: string, reserved: boolean): OrderState {
  return {
    orderId: "order-from-header",
    status: reserved ? "CONFIRMED" : "PARTIALLY_CONFIRMED",
    confirmedItems: [
      {
        orderId: "order-from-header",
        itemId,
        sku: itemId === "item-1" ? "SKU-001" : "SKU-002",
        requestedQty: itemId === "item-1" ? 2 : 1,
        availableQty: reserved ? 2 : 0,
        reserved,
        status: reserved ? "CONFIRMED" : "PROCESSING_ERROR",
        unitPrice: itemId === "item-1" ? 10 : 5,
        error: reserved ? "" : "private upstream host and credentials"
      }
    ],
    totalAmount: 0,
    processedAt: new Date()
  };
}

async function runRequest(
  body: unknown,
  consume: (
    context: MessageContext,
    stream: ReturnType<typeof makeTestStreamContext<Order, OrderState, Error>>,
    state: ProcessOrderSourceHandlerState,
    data: HandlerData,
    result: RecordingResult
  ) => Promise<void>,
  headers: Readonly<Record<string, string>> = {
    "x-request-id": "order-from-header",
    "x-trace": "trace-1"
  }
): Promise<Response> {
  const endpoint = new ProcessOrderSource(5_000);
  const server = createServer((request, response) => {
    void (async () => {
      const data: HandlerData = { request, response };
      const stream = makeTestStreamContext<Order, OrderState, Error>([], []);
      try {
        const { context, state } = await endpoint.beginRequest(new MessageContext(), stream, data);
        const result = new RecordingResult();
        await consume(context, stream, state, data, result);
      } catch {
        // beginRequest already wrote the canonical client-error response.
      }
    })();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;
  try {
    return await fetch(`http://127.0.0.1:${String(address.port)}/v1/processorder`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...headers
      },
      body: JSON.stringify(body)
    });
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => {
        if (error === undefined) resolve();
        else reject(error);
      })
    );
  }
}

type ProcessOrderSourceHandlerState = Awaited<
  ReturnType<ProcessOrderSource["beginRequest"]>
>["state"];

class RecordingResult implements ResultContext<
  ProcessOrderSourceHandlerState,
  ProcessOrderRequest,
  ProcessOrderResponse,
  Order,
  OrderState,
  Error
> {
  public messageId: string | undefined;
  public callback:
    | ResultCallback<
        ProcessOrderSourceHandlerState,
        ProcessOrderRequest,
        ProcessOrderResponse,
        Order,
        OrderState,
        Error
      >
    | undefined;
  public doneCalls = 0;

  public setResultCallback(
    messageId: string,
    callback: ResultCallback<
      ProcessOrderSourceHandlerState,
      ProcessOrderRequest,
      ProcessOrderResponse,
      Order,
      OrderState,
      Error
    >
  ): void {
    this.messageId = messageId;
    this.callback = callback;
  }

  public done(): void {
    this.doneCalls += 1;
  }
}

function isProcessOrderResponse(value: unknown): value is ProcessOrderResponse {
  if (!isRecord(value)) return false;
  return (
    typeof value["order_id"] === "string" &&
    typeof value["status"] === "string" &&
    typeof value["total_amount"] === "number" &&
    typeof value["processed_at"] === "string" &&
    Array.isArray(value["confirmed_items"])
  );
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
