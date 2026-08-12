import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (name && email && password) {
      setRegistered(true);
    }
  };

  if (registered) {
    return (
      <div className="login-page">
        <div className="login-box">
          <h2>✅ Registration Successful</h2>
          <p>Welcome to ShopEasy!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Create Account</h1>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;