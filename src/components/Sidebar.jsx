import {
  LayoutGrid,
  Laptop,
  Shirt,
  Gem,
  ShoppingBasket,
  Heart,
  Package,
  LogOut
} from "lucide-react";

const categories = [
  { name: "All Products", value: "all", icon: LayoutGrid },
  { name: "Electronics", value: "electronics", icon: Laptop },
  { name: "Men's Clothing", value: "men's clothing", icon: Shirt },
  { name: "Women's Clothing", value: "women's clothing", icon: Shirt },
  { name: "Jewelry", value: "jewelery", icon: Gem }
];

function Sidebar({ selectedCategory, onCategoryChange, activePage, setActivePage, user, onLogout }) {
  return (
    <aside className="shop-sidebar">
      <div className="sidebar-section">
        <p className="sidebar-title">SHOP</p>

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.value}
              className={
                selectedCategory === category.value
                  ? "category-link active"
                  : "category-link"
              }
              onClick={() => {
                onCategoryChange(category.value);
                setActivePage("Shop");
              }}
            >
              <Icon size={19} />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-section">
        <p className="sidebar-title">MY ACCOUNT</p>

        <button
          className={activePage === "Orders" ? "category-link active" : "category-link"}
          onClick={() => setActivePage("Orders")}
        >
          <Package size={19} />
          <span>My Orders</span>
        </button>

        <button
          className={activePage === "Wishlist" ? "category-link active" : "category-link"}
          onClick={() => setActivePage("Wishlist")}
        >
          <Heart size={19} />
          <span>Wishlist</span>
        </button>

        {user && (
          <button className="category-link" onClick={onLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        )}
      </div>

      <div className="sidebar-promo">
        <span>✦ SPECIAL OFFER</span>
        <h3>Find your next favourite.</h3>
        <p>Discover products you'll love.</p>
      </div>
    </aside>
  );
}

export default Sidebar;