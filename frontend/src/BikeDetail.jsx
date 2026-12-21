import { Card } from './Card';
import './styles/BikeDetail.css';

export function BikeDetail({ bike, onBack }) {
  return (
    <Card maxWidth="600px" className="bike-detail-card">
      <button className="secondary bike-detail-back" onClick={onBack}>
        X
      </button>

      {bike.image_url && (
        <img
          src={bike.image_url}
          alt={`${bike.brand} ${bike.model}`}
          className="bike-detail-image"
        />
      )}

      <h2 className="bike-detail-title">
        {bike.brand} {bike.model}
      </h2>

      <div className="bike-detail-info">
        {bike.year && (
          <p>
            <strong>Année :</strong> {bike.year}
          </p>
        )}
        {bike.cylindree && (
          <p>
            <strong>Cylindrée :</strong> {bike.cylindree} cc
          </p>
        )}
        {bike.description && (
          <p className="bike-detail-description">
            <strong>Description :</strong> {bike.description}
          </p>
        )}
      </div>
    </Card>
  );
}
