import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";

export const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return await response.json();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: productsAdapter.getInitialState({
    loading: false,
    error: null,
    selectedCategory: "all",
    searchTerm: "",
    sortBy: "default"
  }),
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const {
  setCategory,
  setSearchTerm,
  setSortBy
} = productSlice.actions;

export default productSlice.reducer;