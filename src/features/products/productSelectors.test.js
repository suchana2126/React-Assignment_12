import { describe, it, expect } from "vitest";
import { createTestStore } from "../../app/testStore";
import {
  setCategory,
  setSearchTerm,
  setSortBy
} from "./productSlice";
import { selectFilteredProducts } from "./productSelectors";

const products = [
  {
    id: 1,
    title: "Laptop",
    price: 800,
    category: "electronics",
    rating: { rate: 4.5, count: 100 }
  },
  {
    id: 2,
    title: "T-Shirt",
    price: 25,
    category: "men's clothing",
    rating: { rate: 4.2, count: 50 }
  },
  {
    id: 3,
    title: "Headphones",
    price: 100,
    category: "electronics",
    rating: { rate: 4.8, count: 80 }
  }
];

describe("Product Selector Tests", () => {
  const createStoreWithProducts = () =>
    createTestStore({
      products: {
        ids: products.map((product) => product.id),
        entities: Object.fromEntries(
          products.map((product) => [product.id, product])
        ),
        loading: false,
        error: null,
        selectedCategory: "all",
        searchTerm: "",
        sortBy: "default"
      },
      cart: { items: [] },
      auth: { user: null, isAuthenticated: false },
      orders: { items: [] }
    });

  it("returns all products initially", () => {
    const store = createStoreWithProducts();

    expect(selectFilteredProducts(store.getState())).toHaveLength(3);
  });

  it("filters products by category", () => {
    const store = createStoreWithProducts();

    store.dispatch(setCategory("electronics"));

    expect(selectFilteredProducts(store.getState())).toHaveLength(2);
  });

  it("searches products by name", () => {
    const store = createStoreWithProducts();

    store.dispatch(setSearchTerm("laptop"));

    expect(selectFilteredProducts(store.getState())[0].title).toBe("Laptop");
  });

  it("sorts products by lowest price", () => {
    const store = createStoreWithProducts();

    store.dispatch(setSortBy("price-low"));

    const result = selectFilteredProducts(store.getState());

    expect(result[0].price).toBe(25);
  });
});