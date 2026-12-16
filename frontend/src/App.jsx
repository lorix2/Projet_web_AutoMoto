import { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { ImageSpa } from './ImageSpa';
import Login from './Login';
import Register from './Register';
import api from './api/api';
import { getUsers } from './api/users';
import Profile from './Profile';
import BikesPage from './BikesPage';

function App() {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      if (!user || user.role !== 'admin') {
        setUsers([]);
        return;
      }
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          localStorage.removeItem('user');
          setUser(null);
        }
      }
    };
    fetchUsers();
  }, [user]);

  const handleLoginSuccess = (loggedUser) => {
    localStorage.setItem('user', JSON.stringify(loggedUser));
    setUser(loggedUser);
    setCurrentPage('accueil');
  };

  const handleUpdateUser = (updatedUser) => {
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const handleLogout = async () => {
    try {
      await api.post('/users/logout');
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    } finally {
      localStorage.removeItem('user');
      setUser(null);
      setUsers([]);
      setCurrentPage('accueil');
    }
  };

  return (
    <>
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        onLogout={handleLogout}
      />

      {currentPage === 'accueil' && (
        <ImageSpa title={user ? `Hello ${user.name}` : 'Hello'}>
          {user?.role === 'admin' && users.length > 0 && (
            <div style={{
              backgroundColor: 'rgba(23, 23, 23, 0.9)',
              border: '1px solid #262626',
              borderRadius: '8px',
              padding: '20px',
              maxWidth: '500px',
              marginTop: '20px'
            }}>
              <h3 style={{ color: '#84cc16', marginTop: 0 }}>
                Utilisateurs inscrits (Admin)
              </h3>
              <ul>
                {users.map((u) => (
                  <li key={u.id}>
                    {u.name} — {u.email} ({u.role})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </ImageSpa>
      )}

      {currentPage === 'connexion' && (
        <ImageSpa title="Connexion">
          <div style={{
            backgroundColor: 'rgba(23, 23, 23, 0.92)',
            border: '1px solid #262626',
            borderRadius: '8px',
            padding: '24px',
            maxWidth: '420px'
          }}>
            <Login setUser={handleLoginSuccess} />
          </div>
        </ImageSpa>
      )}

      {currentPage === 'inscription' && (
        <ImageSpa title="Inscription">
          <div style={{
            backgroundColor: 'rgba(23, 23, 23, 0.92)',
            border: '1px solid #262626',
            borderRadius: '8px',
            padding: '24px',
            maxWidth: '420px'
          }}>
            <Register onSuccess={() => setCurrentPage('connexion')} />
          </div>
        </ImageSpa>
      )}

      {currentPage === 'voitures' && (
        <ImageSpa title="Voitures">
          <p>Collection des voitures</p>
        </ImageSpa>
      )}

      {currentPage === 'motos' && (
        <ImageSpa title="Motos">
          <BikesPage />
        </ImageSpa>
      )}

      {currentPage === 'profil' && user && (
        <ImageSpa title="Mon profil">
          <div style={{
            backgroundColor: 'rgba(23, 23, 23, 0.92)',
            border: '1px solid #262626',
            borderRadius: '8px',
            padding: '24px',
            maxWidth: '420px'
          }}>
            <Profile user={user} setUser={handleUpdateUser} />
          </div>
        </ImageSpa>
      )}
    </>
  );
}

export default App;
