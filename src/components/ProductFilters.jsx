import { SlidersHorizontal } from "lucide-react";

function ProductFilters({ sortBy, onSortChange, productCount }) {
  return (
    <div className="product-filters">
      <div className="results-count">
        <SlidersHorizontal size={18} />
        <span>
          Showing <strong>{productCount}</strong> products
        </span>
      </div>

      <div className="sort-control">
        <label htmlFor="sort-products">Sort by:</label>

        <select
          id="sort-products"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">Recommended</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}

export default ProductFilters;