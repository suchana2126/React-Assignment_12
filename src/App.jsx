import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import ProductGrid from "./components/ProductGrid";
import ProductFilters from "./components/ProductFilters";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
import OrderHistory from "./components/OrderHistory";
import OrderConfirmation from "./components/OrderConfirmation";
import Wishlist from "./components/Wishlist";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import EmptyState from "./components/EmptyState";
import ProtectedRoute from "./components/ProtectedRoute";

import {
  fetchProducts,
  setCategory,
  setSearchTerm,
  setSortBy
} from "./features/products/productSlice";

import { selectFilteredProducts } from "./features/products/productSelectors";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./features/cart/cartSlice";

import {
  selectCartItems,
  selectCartCount,
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTax,
  selectCartTotal
} from "./features/cart/cartSelectors";

import { login, logout } from "./features/auth/authSlice";
import { placeOrder } from "./features/orders/orderSlice";

import "./App.css";

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector(selectFilteredProducts);

  const loading = useSelector((state) => state.products.loading);
  const error = useSelector((state) => state.products.error);
  const selectedCategory = useSelector(
    (state) => state.products.selectedCategory
  );
  const searchTerm = useSelector((state) => state.products.searchTerm);
  const sortBy = useSelector((state) => state.products.sortBy);

  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);

  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.items);

  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [detailsProduct, setDetailsProduct] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);

  const [wishlistItems, setWishlistItems] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlistItems") || "[]");
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setCartOpen(true);
  };

  const handleLogin = (userData) => {
    dispatch(login(userData));
    setLoginOpen(false);

    if (pendingCheckout) {
      setPendingCheckout(false);
      navigate("/checkout");
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
    navigate("/shop");
  };

  const handleSearch = (value) => {
    dispatch(setSearchTerm(value));
    navigate("/shop");
  };

  const handleSort = (value) => {
    dispatch(setSortBy(value));
  };

  const handleWishlistAdd = (product) => {
    setWishlistItems((previous) => {
      if (previous.some((item) => item.id === product.id)) {
        return previous;
      }

      return [...previous, product];
    });
  };

  const handleWishlistRemove = (id) => {
    setWishlistItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleCheckout = () => {
    setCartOpen(false);

    if (!user) {
      setPendingCheckout(true);
      setLoginOpen(true);
      return;
    }

    navigate("/checkout");
  };

  const handlePlaceOrder = (form) => {
    dispatch(
      placeOrder({
        products: cartItems,
        total,
        payment: form.payment,
        shipping: form
      })
    );

    dispatch(clearCart());
    navigate("/confirmation");
  };

  const handleContinueShopping = () => {
    navigate("/shop");
  };

  const latestOrder = orders[0];

  return (
    <div className="app-container">
      <Header
        cartCount={cartCount}
        searchTerm={searchTerm}
        setSearchTerm={handleSearch}
        onCartClick={() => setCartOpen(true)}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        onLoginClick={() =>
          user ? navigate("/orders") : setLoginOpen(true)
        }
        user={user}
      />

      <div className="app-body">
        <div
          className={
            sidebarOpen ? "sidebar-wrapper open" : "sidebar-wrapper"
          }
        >
          <Sidebar
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            activePage={
              window.location.pathname === "/orders"
                ? "Orders"
                : window.location.pathname === "/wishlist"
                  ? "Wishlist"
                  : "Shop"
            }
            setActivePage={(page) => {
              navigate(page === "Orders" ? "/orders" : "/wishlist");
              setSidebarOpen(false);
            }}
            user={user}
            onLogout={handleLogout}
          />
        </div>

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home onShopNow={() => navigate("/shop")} />}
            />

            <Route
              path="/shop"
              element={
                <>
                  <div className="shop-heading">
                    <span className="section-eyebrow">OUR COLLECTION</span>
                    <h1>Explore Products</h1>
                    <p>
                      Discover something special for your everyday life.
                    </p>
                  </div>

                  <ProductFilters
                    sortBy={sortBy}
                    onSortChange={handleSort}
                    productCount={products.length}
                  />

                  {loading ? (
                    <Loader />
                  ) : error ? (
                    <ErrorMessage
                      message={error}
                      onRetry={() => dispatch(fetchProducts())}
                    />
                  ) : products.length === 0 ? (
                    <EmptyState
                      title="No products found"
                      message="Try another search or category."
                      onReset={() => {
                        dispatch(setCategory("all"));
                        dispatch(setSearchTerm(""));
                        dispatch(setSortBy("default"));
                      }}
                    />
                  ) : (
                    <ProductGrid
                      products={products}
                      onAddToCart={handleAddToCart}
                      onViewDetails={setDetailsProduct}
                      onAddToWishlist={handleWishlistAdd}
                    />
                  )}
                </>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <OrderHistory
                    orders={orders}
                    onContinueShopping={handleContinueShopping}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist
                    items={wishlistItems}
                    onAddToCart={handleAddToCart}
                    onRemove={handleWishlistRemove}
                    onContinueShopping={handleContinueShopping}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  {cartItems.length === 0 ? (
                    <Navigate to="/shop" replace />
                  ) : (
                    <Checkout
                      items={cartItems}
                      subtotal={subtotal}
                      discount={discount}
                      tax={tax}
                      total={total}
                      onBack={() => navigate("/shop")}
                      onPlaceOrder={handlePlaceOrder}
                    />
                  )}
                </ProtectedRoute>
              }
            />

            <Route
              path="/confirmation"
              element={
                <ProtectedRoute>
                  <OrderConfirmation
                    order={latestOrder}
                    onContinueShopping={handleContinueShopping}
                    onViewOrders={() => navigate("/orders")}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </main>
      </div>

      {cartOpen && (
        <Cart
          items={cartItems}
          subtotal={subtotal}
          discount={discount}
          tax={tax}
          total={total}
          onClose={() => setCartOpen(false)}
          onIncrease={(id) => dispatch(increaseQuantity(id))}
          onDecrease={(id) => dispatch(decreaseQuantity(id))}
          onRemove={(id) => dispatch(removeFromCart(id))}
          onCheckout={handleCheckout}
        />
      )}

      {loginOpen && (
        <Login
          onClose={() => {
            setLoginOpen(false);
            setPendingCheckout(false);
          }}
          onLogin={handleLogin}
        />
      )}

      {detailsProduct && (
        <ProductDetails
          product={detailsProduct}
          onClose={() => setDetailsProduct(null)}
          onAddToCart={(product) => {
            setDetailsProduct(null);
            handleAddToCart(product);
          }}
        />
      )}
    </div>
  );
}

export default App;