import { useState } from "react";

function Login({ onClose }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (isSignup && !name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    alert(
      isSignup
        ? "Signup form validated successfully!"
        : "Login form validated successfully!"
    );
  }

  return (
    <div className="auth-overlay">
      <div className="auth-card">

        <button
          className="auth-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>

        <div className="auth-logo">
          <span>🛍️</span>
          <h2>Shop<span>Zone</span></h2>
        </div>

        <div className="auth-heading">
          <h1>
            {isSignup ? "Create Account" : "Welcome Back!"}
          </h1>

          <p>
            {isSignup
              ? "Create your account and start shopping."
              : "Login to continue shopping with ShopZone."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          {isSignup && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-submit">
            {isSignup ? "Create Account →" : "Login →"}
          </button>

        </form>

        <div className="auth-switch">
          <p>
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}
          </p>

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setShowPassword(false);
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </div>

        <div className="auth-footer">
          <span>🔒</span>
          Your shopping experience starts here
        </div>

      </div>
    </div>
  );
}

export default Login;