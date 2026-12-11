import {
  ShoppingBag,
  Search,
  ShoppingCart,
  User,
  Menu
} from "lucide-react";

function Header({ cartCount, searchTerm, setSearchTerm, onCartClick, onMenuClick, onLoginClick, user }) {
  return (
    <header className="shop-header">
      <button className="mobile-menu" onClick={onMenuClick}>
        <Menu size={23} />
      </button>

      <div className="shop-logo">
        <div className="logo-icon">
          <ShoppingBag size={24} />
        </div>
        <h2>Shop<span>Sphere</span></h2>
      </div>

      <div className="header-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <button className="header-cart" onClick={onCartClick}>
          <ShoppingCart size={22} />
          <span>Cart</span>
          <strong>{cartCount}</strong>
        </button>

        <button className="header-user" onClick={onLoginClick}>
          <User size={20} />
          <span>{user ? user.name : "Login"}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;