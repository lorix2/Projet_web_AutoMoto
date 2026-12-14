import { useState } from "react";
import { updateUser } from "./api/users";

function Profile({ user, setUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        name,
        email,
        ...(password.trim() !== "" && { password }),
      };
      const updated = await updateUser(user.id, payload);
      setUser(updated);
      setPassword("");
      setMessage("Informations mises à jour avec succès !");
    } catch (err) {
      console.error("Erreur mise à jour profil:", err);
      setError(err.response?.data?.detail || "Impossible de mettre à jour le profil");
    }
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "8px",
    marginTop: "4px",
    marginBottom: "14px",
    borderRadius: "4px",
    border: "1px solid #404040",
    backgroundColor: "#262626",
    color: "#ffffff",
  };

  return (
    <form onSubmit={handleSubmit}>
      <p style={{ color: "#a3a3a3", fontSize: "0.9rem", marginBottom: "16px" }}>
        Rôle actuel : <strong style={{ color: "#84cc16" }}>{user.role}</strong>
      </p>

      {message && (
        <p style={{ color: "#84cc16", marginBottom: "12px" }}>{message}</p>
      )}
      {error && (
        <p style={{ color: "#f87171", marginBottom: "12px" }}>{error}</p>
      )}

      <label htmlFor="prof-name">Nom</label>
      <input
        id="prof-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={inputStyle}
      />

      <label htmlFor="prof-email">Email</label>
      <input
        id="prof-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={inputStyle}
      />

      <label htmlFor="prof-password">
        Nouveau mot de passe <span style={{ color: "#737373", fontSize: "0.8rem" }}>(laisser vide pour ne pas changer)</span>
      </label>
      <input
        id="prof-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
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
          marginTop: "6px",
        }}
      >
        Enregistrer les modifications
      </button>
    </form>
  );
}

export default Profile;