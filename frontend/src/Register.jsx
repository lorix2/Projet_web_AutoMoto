import { useState } from "react";
import { createUser } from "./api/users";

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

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "8px",
    marginTop: "4px",
    marginBottom: "12px",
    borderRadius: "4px",
    border: "1px solid #404040",
    backgroundColor: "#262626",
    color: "#ffffff",
  };

  return (
    <form onSubmit={handleRegister}>
      {error && (
        <p style={{ color: "#f87171", marginBottom: "12px" }}>{error}</p>
      )}

      <label htmlFor="reg-name">Nom</label>
      <input
        id="reg-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={inputStyle}
      />

      <label htmlFor="reg-email">Email</label>
      <input
        id="reg-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={inputStyle}
      />

      <label htmlFor="reg-password">Mot de passe</label>
      <input
        id="reg-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={inputStyle}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          backgroundColor: "#84cc16",
          border: "none",
          color: "#0f172a",
          fontWeight: "bold",
          padding: "10px",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "8px",
        }}
      >
        Créer mon compte
      </button>
    </form>
  );
}

export default Register;