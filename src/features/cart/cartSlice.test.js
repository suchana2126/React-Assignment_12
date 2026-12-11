import { describe, it, expect } from "vitest";
import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./cartSlice";

const product = {
  id: 1,
  title: "Test Product",
  price: 20,
  image: "test.jpg"
};

describe("Cart Reducer Tests", () => {
  it("adds a product to the cart", () => {
    const state = cartReducer({ items: [] }, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("increases product quantity", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }]
    };

    const state = cartReducer(initialState, increaseQuantity(1));

    expect(state.items[0].quantity).toBe(2);
  });

  it("decreases product quantity", () => {
    const initialState = {
      items: [{ ...product, quantity: 2 }]
    };

    const state = cartReducer(initialState, decreaseQuantity(1));

    expect(state.items[0].quantity).toBe(1);
  });

  it("removes a product from the cart", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }]
    };

    const state = cartReducer(initialState, removeFromCart(1));

    expect(state.items).toHaveLength(0);
  });

  it("clears the cart", () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }]
    };

    const state = cartReducer(initialState, clearCart());

    expect(state.items).toHaveLength(0);
  });
});