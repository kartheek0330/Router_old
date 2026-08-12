import { useNavigate } from "react-router-dom";
import React from "react";
function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    alert("Login Successful");

    navigate("/");
  };

  return (
    <div className="page">
      <h1>Login</h1>

      <form onSubmit={handleLogin} className="form">
        <input type="text" placeholder="Username" required />

        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>
      </form>

      <button
        className="secondary-btn"
        onClick={() => navigate("/students")}
      >
        Go To Students
      </button>
    </div>
  );
}

export default Login;