import { ShoppingCart, Star, Heart } from "lucide-react";

function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  onAddToWishlist
}) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <span className="product-category">{product.category}</span>

        <button
          className="wishlist-heart"
          onClick={() => onAddToWishlist(product)}
          aria-label="Add to wishlist"
        >
          <Heart size={19} />
        </button>
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>

        <div className="product-rating">
          <Star size={16} fill="#f5a623" color="#f5a623" />
          <span>{product.rating?.rate || "New"}</span>
          <span className="rating-count">
            ({product.rating?.count || 0} reviews)
          </span>
        </div>

        <div className="product-card-bottom">
          <strong>${product.price.toFixed(2)}</strong>

          <button onClick={() => onAddToCart(product)}>
            <ShoppingCart size={17} />
            Add
          </button>
        </div>

        <button
          className="details-button"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;