import { createSlice, nanoid } from "@reduxjs/toolkit";

const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    items: savedOrders
  },
  reducers: {
    placeOrder: (state, action) => {
      const newOrder = {
        id: nanoid(),
        products: action.payload.products,
        total: action.payload.total,
        payment: action.payload.payment,
        shipping: action.payload.shipping,
        date: new Date().toLocaleDateString(),
        status: "Confirmed"
      };

      state.items.unshift(newOrder);
      localStorage.setItem("orders", JSON.stringify(state.items));
    },

    clearOrders: (state) => {
      state.items = [];
      localStorage.removeItem("orders");
    }
  }
});

export const { placeOrder, clearOrders } = orderSlice.actions;

export default orderSlice.reducer;