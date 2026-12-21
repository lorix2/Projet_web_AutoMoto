import './styles/Navbar.css';

export function Navbar({ currentPage, setCurrentPage, user, onLogout, theme, onToggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setCurrentPage('accueil')}>
        Auto<span>Moto</span>
      </div>

      <div className="navbar-links">
        <span
          onClick={() => setCurrentPage('accueil')}
          className={`nav-link ${currentPage === 'accueil' ? 'active' : ''}`}
        >
          Accueil
        </span>

        {user && (
          <>
            <span
              onClick={() => setCurrentPage('voitures')}
              className={`nav-link ${currentPage === 'voitures' ? 'active' : ''}`}
            >
              Voitures
            </span>
            <span
              onClick={() => setCurrentPage('motos')}
              className={`nav-link ${currentPage === 'motos' ? 'active' : ''}`}
            >
              Motos
            </span>
          </>
        )}
      </div>

      <div className="navbar-actions">
       

        {user ? (
          <>
            <span
              onClick={() => setCurrentPage('profil')}
              title="Modifier mon profil"
              className={`nav-profile ${currentPage === 'profil' ? 'active' : ''}`}
            >
              {user.name} ({user.role})
            </span>
            <button className="secondary" onClick={onLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <button className="secondary" onClick={() => setCurrentPage('connexion')}>
              Connexion
            </button>
            <button onClick={() => setCurrentPage('inscription')}>
              Inscription
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
