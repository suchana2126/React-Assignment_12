import { useState } from "react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";

function Login({ onClose, onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (isRegister && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (password.length < 4) {
      setError("Password must contain at least 4 characters.");
      return;
    }

    onLogin({
      name: isRegister ? name : email.split("@")[0],
      email
    });
  };

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <button className="modal-close" onClick={onClose}>
          <X size={22} />
        </button>

        <div className="login-icon">
          <User size={30} />
        </div>

        <h2>{isRegister ? "Create Account" : "Welcome Back!"}</h2>
        <p>
          {isRegister
            ? "Join ShopSphere and start shopping."
            : "Sign in to continue your shopping journey."}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="login-input">
              <User size={19} />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            {isRegister ? "Create Account" : "Sign In"}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-switch">
          {isRegister ? "Already have an account?" : "New to ShopSphere?"}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Sign In" : "Create Account"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;