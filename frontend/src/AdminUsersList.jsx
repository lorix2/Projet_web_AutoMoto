import { Card } from './Card';
import './styles/AdminUserList.css';


export function AdminUsersList({ users, currentUser, error, onToggleRole }) {
  return (
    <Card maxWidth="500px" className="admin-card">
      <h3 className="admin-title">Utilisateurs inscrits (Admin)</h3>

      {error && <p className="error-text">{error}</p>}

      <ul className="admin-list">
        {users.map((u) => (
          <li key={u.id} className="admin-item">
            <span>
              {u.name} — {u.email} (
              <strong className={`role-badge ${u.role === 'admin' ? 'admin' : ''}`}>
                {u.role}
              </strong>
              )
            </span>

            {u.id !== currentUser.id && u.email !== 'admin@automoto.be' && (
              <button
                onClick={() => onToggleRole(u)}
                className={`role-btn ${u.role === 'admin' ? 'secondary' : ''}`}
              >
                {u.role === 'admin' ? 'Rétrograder user' : 'Passer admin'}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
