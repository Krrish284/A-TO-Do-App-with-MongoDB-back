import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <h1 className="navbar-brand">Todo App</h1>
        <div className="navbar-right">
          <span className="navbar-user">{user.name}</span>
          <button onClick={logout} className="btn btn-ghost">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
