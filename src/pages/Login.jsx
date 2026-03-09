import { useState } from "react";
import "./Login.css";
import userIcon from "../assets/user.png";


function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "admin@test.com" && password === "1234") {
      onLogin();
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
        <div className="login-card">
            <div className="login-icon">
              <img src={userIcon} alt="User Icon" />
            </div>
            <h2>AdminFlow</h2>
            <form onSubmit={handleSubmit}>
            <input
                className="login-input"
                type="email"
                placeholder="Usuario"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                className="login-input"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-button" type="submit">
                Ingresar
            </button>
            </form>
        </div>
    </div>
  );
}

export default Login;
