import { useState } from "react";
import api from "./api/api";
import "./styles/Login.css";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      email,
      password,
    };

    try {
      const { data } = await api.post("/users/login", payload);
      setUser(data.user);
    } catch (err) {
      console.error("Erreur lors du login:", err);
      setError(
        err.response?.data?.detail || "Identifiants invalides ou erreur serveur"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Connexion</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={onLogin}>
        <div className="form-group">
          <label htmlFor="email">Email :</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Mot de passe :</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
            <button type="submit" disabled={loading}>
              <span>{loading ? "Connexion..." : "Se connecter"}</span>
            </button>
      </form>
    </div>
  );
}

export default Login;
