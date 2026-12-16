import { useEffect, useState } from "react";
import { getAllBikes } from "./api/bikes";

function BikesPage() {
  const [bikes, setBikes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllBikes()
      .then((data) => setBikes(data))
      .catch((err) => {
        console.error("Erreur chargement motos:", err);
        setError("Impossible de charger les motos.");
      });
  }, []);

  if (error) {
    return <p style={{ color: "#f87171" }}>{error}</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "20px",
        maxWidth: "1000px",
      }}
    >
      {bikes.map((bike) => (
        <div
          key={bike.id}
          style={{
            backgroundColor: "rgba(23, 23, 23, 0.92)",
            border: "1px solid #262626",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <img
            src={bike.image_url || "/home.jpg"}
            alt={`${bike.brand} ${bike.models}`}
            onError={(e) => {
              e.currentTarget.src = "/home.jpg";
            }}
            style={{ width: "100%", height: "170px", objectFit: "cover" }}
          />
          <div style={{ padding: "14px" }}>
            <h3 style={{ margin: "0 0 6px 0" }}>
              {bike.brand} <span style={{ color: "#84cc16" }}>{bike.models}</span>
            </h3>
            <p style={{ margin: "0 0 8px 0", color: "#a3a3a3", fontSize: "0.9rem" }}>
              {bike.year && <span>Année : <strong>{bike.year}</strong></span>}
              {bike.year && bike.cylindree && <span> • </span>}
              {bike.cylindree && <span>{bike.cylindree} cc</span>}
            </p>
            <p style={{ margin: 0, color: "#d4d4d4", fontSize: "0.85rem" }}>
              {bike.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BikesPage;
