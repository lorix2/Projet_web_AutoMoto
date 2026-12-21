import { useState } from "react";
import { Card } from "./Card";
import { createBike } from "./api/bikes";
import "./styles/AddBikeForm.css";

export function AddBikeForm({ onBikeAdded }) {
  const [brand, setBrand] = useState("");
  const [models, setModels] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        brand,
        models,
        year: year ? Number(year) : null,
        cylindree: engine ? Number(engine) : null,
        image_url: imageUrl.trim() || null,
        description: description.trim() || null,
      };

      const newBike = await createBike(payload);

      // Remonte la nouvelle moto à BikesPage pour l'afficher immédiatement
      onBikeAdded(newBike);

      // Réinitialise les champs du formulaire
      setBrand("");
      setModels("");
      setYear("");
      setEngine("");
      setImageUrl("");
      setDescription("");
    } catch (err) {
  console.error("Erreur lors de l'ajout:", err);
  const detail = err.response?.data?.detail;
  if (Array.isArray(detail)) {
    // Formate les erreurs de validation FastAPI (422)
    setError(
      detail.map((d) => `${d.loc?.slice(1).join(".")} : ${d.msg}`).join(" | ")
    );
  } else {
    setError(detail || "Impossible d'ajouter la moto.");
  }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card maxWidth="1000px" className="add-bike-card">
      <div className="add-bike-header">
        <h3 className="add-bike-title">Ajouter une moto (Admin)</h3>
      </div>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="add-bike-grid">
          <div className="add-bike-group">
            <label htmlFor="bike-brand">Marque *</label>
            <input
              id="bike-brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="ex: Yamaha"
              required
            />
          </div>

          <div className="add-bike-group">
            <label htmlFor="bike-models">Modèle *</label>
            <input
              id="bike-models"
              type="text"
              value={models}
              onChange={(e) => setModels(e.target.value)}
              placeholder="ex: R1"
              required
            />
          </div>

          <div className="add-bike-group">
            <label htmlFor="bike-year">Année</label>
            <input
              id="bike-year"
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="ex: 2024"
            />
          </div>

          <div className="add-bike-group">
            <label htmlFor="bike-engine">Cylindrée (cc)</label>
            <input
              id="bike-engine"
              type="number"
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              placeholder="ex: 998"
            />
          </div>

          <div className="add-bike-group add-bike-full">
            <label htmlFor="bike-image">URL de l'image</label>
            <input
              id="bike-image"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="add-bike-group add-bike-full">
            <label htmlFor="bike-desc">Description</label>
            <textarea
              id="bike-desc"
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Courte description de la moto..."
            />
          </div>
        </div>

        <button type="submit" className="add-bike-submit" disabled={loading}>
          {loading ? "Ajout en cours..." : "Ajouter à la collection"}
        </button>
      </form>
    </Card>
  );
}
