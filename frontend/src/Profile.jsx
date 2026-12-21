import { useState } from "react";
import { updateUser } from "./api/users";
import "./styles/Profile.css";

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

  return (
    <div className="profile-container">
      <h2 className="profile-title">Mon profil</h2>

      <p className="profile-role">
        Rôle actuel : <strong>{user.role}</strong>
      </p>

      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="profile-group">
          <label htmlFor="prof-name">Nom</label>
          <input
            id="prof-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="profile-group">
          <label htmlFor="prof-email">Email</label>
          <input
            id="prof-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="profile-group">
          <label htmlFor="prof-password">
            Nouveau mot de passe{" "}
            <span className="profile-hint">(laisser vide pour ne pas changer)</span>
          </label>
          <input
            id="prof-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="profile-submit">
          Enregistrer les modifications
        </button>
      </form>
    </div>
  );
}

export default Profile;
