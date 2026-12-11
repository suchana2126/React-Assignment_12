import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  onAddToCart,
  onViewDetails,
  onAddToWishlist
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
          onAddToWishlist={onAddToWishlist}
        />
      ))}
    </div>
  );
}

export default ProductGrid;