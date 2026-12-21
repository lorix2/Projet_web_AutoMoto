import './styles/ImageSpa.css';

// Conteneur de fond avec l'image de Spa-Francorchamps et un voile adaptatif (clair/sombre)
export function ImageSpa({ title = 'Hello', children }) {
  return (
    <div className="image-spa">
      <div className="image-spa-overlay" />
      <div className="image-spa-content">
        <h1 className="image-spa-title">{title}</h1>
        {children}
      </div>
    </div>
  );
}
