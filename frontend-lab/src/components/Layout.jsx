import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from './ui/Button.jsx';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-2 py-1 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
    isActive ? 'text-primary' : 'text-muted hover:text-fg'
  }`;

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-card focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-contrast"
        href="#main"
      >
        Skip to content
      </a>

      <header className="border-b border-line bg-surface/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4" aria-label="Primary">
          <NavLink to="/" className="mr-auto text-lg font-semibold text-fg no-underline hover:no-underline">
            frontend-lab
          </NavLink>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/users" className={navLinkClass}>Users</NavLink>
            <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>

            {user ? (
              <Button variant="ghost" size="sm" onClick={logout}>
                Logout ({user.name})
              </Button>
            ) : (
              <NavLink to="/login" className={navLinkClass}>Login</NavLink>
            )}

            <Button variant="ghost" size="sm" onClick={toggle} aria-label="Toggle theme">
              <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </Button>
          </div>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>

      <footer className="border-t border-line px-4 py-6 text-center text-sm text-muted">
        ITEX320 — Assignment 1.3 (Tailwind, design tokens)
      </footer>
    </div>
  );
}
