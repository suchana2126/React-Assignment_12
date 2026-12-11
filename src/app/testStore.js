import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import orderReducer from "../features/orders/orderSlice";

export const createTestStore = (preloadedState) => {
  return configureStore({
    reducer: {
      products: productReducer,
      cart: cartReducer,
      auth: authReducer,
      orders: orderReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
  });
};