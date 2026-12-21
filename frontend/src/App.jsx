import { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { ImageSpa } from './ImageSpa';
import { Card } from './Card';
import { AdminUsersList } from './AdminUsersList';
import Login from './Login';
import Register from './Register';
import Profile from './Profile';
import BikesPage from './BikesPage';
import api from './api/api';
import { getUsers, updateUserRole } from './api/users';
import { HomeText } from './HomeText';
import './styles/App.css';



function App() {
  // 1. États globaux de l'application
  const [currentPage, setCurrentPage] = useState('accueil');
const [user, setUser] = useState(() => {
  try {
    const saved = localStorage.getItem("user");
    return saved && saved !== "undefined" ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
});

  const [users, setUsers] = useState([]);
  const [adminError, setAdminError] = useState('');

  // 2. Chargement des utilisateurs (réservé aux admins)
  useEffect(() => {
    const fetchUsers = async () => {
      if (!user || user.role !== 'admin') {
        setUsers([]);
        return;
      }

      try {
        setAdminError('');
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        if (err.response?.status === 401) {
          // Session expirée -> déconnexion automatique
          localStorage.removeItem('user');
          setUser(null);
        } else {
          setAdminError('Impossible de charger la liste des utilisateurs.');
        }
      }
    };

    fetchUsers();
  }, [user]);

  // 3. Actions principales (auth & rôles)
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
      setAdminError('');
      setCurrentPage('accueil');
    }
  };



  const handleToggleRole = async (targetUser) => {
    const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
    try {
      setAdminError('');
      await updateUserRole(targetUser.id, newRole);
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      setAdminError(`Impossible de modifier le rôle de ${targetUser.name}.`);
    }
  };

  // 4. Assemblage de l'interface selon la page active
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
          <HomeText />
          {user?.role === 'admin' && (
            <AdminUsersList
              users={users}
              currentUser={user}
              error={adminError}
              onToggleRole={handleToggleRole}
            />
          )}
        </ImageSpa>
      )}

      {currentPage === 'connexion' && (
        <ImageSpa title="Connexion">
          <Card>
            <Login setUser={handleLoginSuccess} />
          </Card>
        </ImageSpa>
      )}

      {currentPage === 'inscription' && (
        <ImageSpa title="Inscription">
          <Card>
            <Register onSuccess={() => setCurrentPage('connexion')} />
          </Card>
        </ImageSpa>
      )}

      {currentPage === 'voitures' && (
        <ImageSpa title="Voitures">
          <p>Collection des voitures</p>
        </ImageSpa>
      )}

      {currentPage === 'motos' && (
        <ImageSpa title="Motos">
          <BikesPage user={user}/>
        </ImageSpa>
      )}

      {currentPage === 'profil' && user && (
        <ImageSpa title="Mon profil">
          <Card>
            <Profile user={user} setUser={handleUpdateUser} />
          </Card>
        </ImageSpa>
      )}
    </>
  );
}

export default App;
