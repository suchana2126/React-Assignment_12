import { AlertCircle, RefreshCw } from "lucide-react";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <div className="error-icon">
        <AlertCircle size={42} />
      </div>

      <h3>Oops! Something went wrong.</h3>
      <p>{message || "Unable to load products. Please try again."}</p>

      <button onClick={onRetry}>
        <RefreshCw size={17} />
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;