import { useState } from "react";
import { createUser } from "./api/users";
import "./styles/Register.css";

function Register({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createUser({ name, email, password, role: "user" });
      onSuccess();
    } catch (err) {
      console.error("Erreur lors de l'inscription:", err);
      setError(err.response?.data?.detail || "Impossible de créer le compte");
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-title">Inscription</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleRegister}>
        <div className="register-group">
          <label htmlFor="reg-name">Nom</label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="register-group">
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="register-group">
          <label htmlFor="reg-password">Mot de passe</label>
          <input
            id="reg-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="register-submit">
          Créer mon compte
        </button>
      </form>
    </div>
  );
}

export default Register;
