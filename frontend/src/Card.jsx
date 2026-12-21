import './styles/Card.css';

export function Card({ children, maxWidth = '420px', className = '' }) {
  return (
    <div className={`card ${className}`} style={{ maxWidth }}>
      {children}
    </div>
  );
}
