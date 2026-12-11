import { LoaderCircle } from "lucide-react";

function Loader() {
  return (
    <div className="loading-container">
      <div className="loading-icon">
        <LoaderCircle size={42} />
      </div>
      <h3>Finding something amazing...</h3>
      <p>Please wait while we load your products.</p>
    </div>
  );
}

export default Loader;