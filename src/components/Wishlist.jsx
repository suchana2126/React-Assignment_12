import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";

function Wishlist({ items, onAddToCart, onRemove, onContinueShopping }) {
  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <div>
          <span className="section-eyebrow">YOUR COLLECTION</span>
          <h1>My Wishlist</h1>
          <p>Your favourite products, all in one place.</p>
        </div>

        <button onClick={onContinueShopping}>
          <ArrowLeft size={17} />
          Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty-wishlist">
          <Heart size={50} />
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here later.</p>
          <button onClick={onContinueShopping}>Explore Products</button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {items.map((product) => (
            <article className="wishlist-card" key={product.id}>
              <div className="wishlist-image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="wishlist-info">
                <h3>{product.title}</h3>
                <strong>${product.price.toFixed(2)}</strong>

                <div className="wishlist-actions">
                  <button onClick={() => onAddToCart(product)}>
                    <ShoppingCart size={17} />
                    Add to Cart
                  </button>

                  <button
                    className="wishlist-remove"
                    onClick={() => onRemove(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;