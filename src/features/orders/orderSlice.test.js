import { describe, it, expect } from "vitest";
import orderReducer, {
  placeOrder,
  clearOrders
} from "./orderSlice";

describe("Order Slice Tests", () => {
  it("creates a new order", () => {
    const orderData = {
      products: [
        {
          id: 1,
          title: "Test Product",
          price: 100,
          quantity: 2
        }
      ],
      total: 200
    };

    const state = orderReducer(
      { items: [] },
      placeOrder(orderData)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].total).toBe(200);
    expect(state.items[0].status).toBe("Confirmed");
  });

  it("clears all orders", () => {
    const initialState = {
      items: [{ id: "123", total: 200 }]
    };

    const state = orderReducer(initialState, clearOrders());

    expect(state.items).toHaveLength(0);
  });
});