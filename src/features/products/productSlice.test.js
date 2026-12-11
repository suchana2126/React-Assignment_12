import { describe, it, expect, vi } from "vitest";
import productReducer, { fetchProducts } from "./productSlice";

describe("Product Slice Tests", () => {
  it("sets loading to true when fetching products", () => {
    const state = productReducer(
      undefined,
      fetchProducts.pending("request-1")
    );

    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it("stores products after successful fetching", () => {
    const products = [
      {
        id: 1,
        title: "Test Laptop",
        price: 500
      }
    ];

    const state = productReducer(
      undefined,
      fetchProducts.fulfilled(products, "request-1")
    );

    expect(state.loading).toBe(false);
    expect(state.entities[1].title).toBe("Test Laptop");
  });

  it("stores an error when fetching fails", () => {
    const state = productReducer(
      undefined,
      fetchProducts.rejected(
        new Error("Network error"),
        "request-1"
      )
    );

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Network error");
  });

  it("fetches products from the API", async () => {
    const products = [
      { id: 1, title: "Test Product", price: 100 }
    ];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => products
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchProducts()(vi.fn(), vi.fn(), undefined);

    expect(result.payload).toEqual(products);
    expect(fetchMock).toHaveBeenCalledOnce();

    vi.unstubAllGlobals();
  });
});