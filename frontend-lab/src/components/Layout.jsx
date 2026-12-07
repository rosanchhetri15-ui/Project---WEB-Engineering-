import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav" aria-label="Primary">
          <span className="brand">frontend-lab</span>
          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/users">Users</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            {user ? (
              <button className="btn btn-ghost" onClick={logout}>
                Logout ({user.name})
              </button>
            ) : (
              <NavLink to="/login">Login</NavLink>
            )}
            <button className="btn btn-ghost" onClick={toggle} aria-label="Toggle theme">
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </nav>
      </header>
      <main id="main" className="container">
        <Outlet />
      </main>
      <footer className="site-footer">
        <small>ITEX320 — Assignment 1.2 (React SPA with Vite)</small>
      </footer>
    </div>
  );
}
