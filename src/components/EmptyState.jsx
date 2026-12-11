import { SearchX, ArrowRight } from "lucide-react";

function EmptyState({ title, message, onReset }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <SearchX size={45} />
      </div>

      <h3>{title || "No products found"}</h3>

      <p>
        {message || "Try changing your search or selecting another category."}
      </p>

      <button onClick={onReset}>
        Clear Filters
        <ArrowRight size={17} />
      </button>
    </div>
  );
}

export default EmptyState;