import React from 'react';

export function ImageSpa({ title = "Hello", children }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      minHeight: 'calc(100vh - 69px)',
      backgroundImage: 'url("/eau-rouge-spa.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '48px 10%'
    }}>
      {/* Voile sombre */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(15, 23, 42, 0.26)',
        backgroundImage: 'linear-gradient(90deg, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.4) 100%)',
        zIndex: 1
      }} />

      {/* Contenu au-dessus du voile */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        color: '#ffffff'
      }}>
        <h1 style={{
          fontSize: '3.2rem',
          fontWeight: '900',
          lineHeight: '1.1',
          margin: '0 0 20px 0'
        }}>
          {title}
        </h1>
        <p style={{
            fontSize: '1.15rem',
            lineHeight: '1.6',
            color: '#d4d4d4',
            maxWidth: '580px',
            marginBottom: '28px'
            }}>
            Bienvenue sur AutoMoto, votre espace dédié aux passionnés de sports mécaniques. Parcourez les catalogues de voitures et de motos de légende, créez votre profil et composez votre garage personnel en suivant les modèles en votre possession.
        </p>
        {children}
      </div>
    </div>
  );
}