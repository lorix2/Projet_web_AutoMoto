import { useEffect, useState } from "react";
import { getAllBikes } from "./api/bikes";
import { BikeDetail } from "./BikeDetail";
import { AddBikeForm } from "./AddBikeForm";
import "./styles/BikesPage.css";

function BikesPage({ user }) {
  const [bikes, setBikes] = useState([]);
  const [error, setError] = useState("");
  const [selectedBike, setSelectedBike] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    getAllBikes()
      .then((data) => setBikes(data))
      .catch((err) => {
        console.error("Erreur chargement motos:", err);
        setError("Impossible de charger les motos.");
      });
  }, []);

  // Ajoute la nouvelle moto en tête de liste et referme le formulaire
  const handleBikeAdded = (newBike) => {
    setBikes((prev) => [newBike, ...prev]);
    setShowAddForm(false);
  };

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (selectedBike) {
    return (
      <BikeDetail
        bike={selectedBike}
        onBack={() => setSelectedBike(null)}
      />
    );
  }

  return (
    <div>
      {/* Zone réservée aux administrateurs */}
      {user?.role === "admin" && (
        <div style={{ marginBottom: "20px" }}>
          <button
            className={showAddForm ? "secondary" : ""}
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            {showAddForm ? "Annuler" : "+ Ajouter une moto"}
          </button>
        </div>
      )}

      {user?.role === "admin" && showAddForm && (
        <AddBikeForm onBikeAdded={handleBikeAdded} />
      )}

      <div className="bikes-grid">
        {bikes.map((bike) => (
          <div
            key={bike.id}
            className="bike-card"
            onClick={() => setSelectedBike(bike)}
          >
            <img
              src={bike.image_url || "/home.jpg"}
              alt={`${bike.brand} ${bike.models}`}
              className="bike-card-image"
              onError={(e) => {
                e.currentTarget.src = "/home.jpg";
              }}
            />
            <div className="bike-card-body">
              <h3 className="bike-card-title">
                {bike.brand} {bike.models}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BikesPage;
