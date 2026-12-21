import { useEffect, useState } from "react";
import { getAllBikes } from "./api/bikes";
import { BikeDetail } from "./BikeDetail";
import "./styles/BikePage.css";

function BikesPage() {
  const [bikes, setBikes] = useState([]);
  const [error, setError] = useState("");
  const [selectedBike, setSelectedBike] = useState(null);

  useEffect(() => {
    getAllBikes()
      .then((data) => setBikes(data))
      .catch((err) => {
        console.error("Erreur chargement motos:", err);
        setError("Impossible de charger les motos.");
      });
  }, []);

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
    <div className="bikes-grid">
      {bikes.map((bike) => (
        <div
          key={bike.id}
          className="bike-card"
          onClick={() => setSelectedBike(bike)}
        >
          <img
            src={bike.image_url}
            className="bike-card-image"
          />
          <div className="bike-card-body">
            <h3 className="bike-card-title">
              {bike.brand} {bike.models}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BikesPage;
