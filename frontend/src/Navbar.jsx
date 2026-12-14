import React from 'react';

export function Navbar({ currentPage, setCurrentPage, user, onLogout }) {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: '#171717',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 32px',
      borderBottom: '1px solid #262626',
      color: '#ffffff'
    }}>
      {/* Logo */}
      <div
        onClick={() => setCurrentPage('accueil')}
        style={{ fontSize: '20px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Auto<span style={{ color: '#84cc16' }}>Moto</span>
      </div>

      {/* Liens de navigation */}
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <span
          onClick={() => setCurrentPage('accueil')}
          style={{
            cursor: 'pointer',
            fontWeight: currentPage === 'accueil' ? '600' : '400',
            color: currentPage === 'accueil' ? '#84cc16' : '#a3a3a3'
          }}
        >
          Accueil
        </span>
          {user && (
            <>

        <span
          onClick={() => setCurrentPage('voitures')}
          style={{
            cursor: 'pointer',
            fontWeight: currentPage === 'voitures' ? '600' : '400',
            color: currentPage === 'voitures' ? '#84cc16' : '#a3a3a3'
          }}
        >
          Voitures
        </span>
        <span
          onClick={() => setCurrentPage('motos')}
          style={{
            cursor: 'pointer',
            fontWeight: currentPage === 'motos' ? '600' : '400',
            color: currentPage === 'motos' ? '#84cc16' : '#a3a3a3'
          }}
        >
          Motos
        </span>
        </>
          )}
      </div>

      {/* Boutons Auth */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        {user ? (
          <>
            <span
              onClick={() => setCurrentPage('profil')}
              title="Modifier mon profil"
              style={{
                color: currentPage === 'profil' ? '#84cc16' : '#e5e5e5',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '4px'
              }}
            >
              {user?.name} ({user?.role})
            </span>
            <button
              onClick={onLogout}
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #a3a3a3',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setCurrentPage('connexion')}
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #a3a3a3',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Connexion
            </button>
            <button
              onClick={() => setCurrentPage('inscription')}
              style={{
                backgroundColor: '#84cc16',
                border: 'none',
                color: '#0f172a',
                fontWeight: 'bold',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Inscription
            </button>
          </>
        )}
      </div>
    </nav>
  );
}