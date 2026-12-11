import { X, Star, ShoppingCart, PackageCheck } from "lucide-react";

function ProductDetails({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="details-overlay">
      <div className="details-modal">
        <button className="modal-close" onClick={onClose}>
          <X size={22} />
        </button>

        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-content">
          <span className="details-category">{product.category}</span>

          <h2>{product.title}</h2>

          <div className="details-rating">
            <Star size={18} fill="#f5a623" color="#f5a623" />
            <strong>{product.rating?.rate || "New"}</strong>
            <span>({product.rating?.count || 0} reviews)</span>
          </div>

          <h3>${product.price.toFixed(2)}</h3>

          <p>{product.description}</p>

          <div className="details-stock">
            <PackageCheck size={19} />
            Available for purchase
          </div>

          <button
            className="details-add-button"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={19} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;