const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  const state = store.getState();

  localStorage.setItem(
    "cartItems",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "shopPreferences",
    JSON.stringify({
      selectedCategory: state.products.selectedCategory,
      searchTerm: state.products.searchTerm,
      sortBy: state.products.sortBy
    })
  );

  return result;
};

export default persistenceMiddleware;