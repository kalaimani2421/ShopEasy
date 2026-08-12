import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (email && password) {
      setLoggedIn(true);
    }
  };

  if (loggedIn) {
    return (
      <div className="login-page">
        <div className="login-box">

          <h2>✅ Login Successful</h2>

          <p>Welcome to ShopEasy!</p>

          <button onClick={() => setLoggedIn(false)}>
            Logout
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Login</h1>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;