import { createSelector } from "@reduxjs/toolkit";
import { productsAdapter } from "./productSlice";

export const productSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectFilteredProducts = createSelector(
  [
    productSelectors.selectAll,
    (state) => state.products.selectedCategory,
    (state) => state.products.searchTerm,
    (state) => state.products.sortBy
  ],
  (products, category, searchTerm, sortBy) => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (searchTerm) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }
);