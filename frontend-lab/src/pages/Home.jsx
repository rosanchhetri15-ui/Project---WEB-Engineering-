import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Home() {
  const { user } = useAuth();
  const { theme } = useTheme();

  return (
    <section className="stack">
      <p className="eyebrow">Assignment 1.2</p>
      <h1>UI Frameworks with React</h1>
      <p className="lead">
        This Vite + React 19 single-page app demonstrates component architecture, hooks,
        Context, and client-side routing. It is the frontend foundation that will connect to
        the Unit 2 <code>users-api</code> later.
      </p>

      <div className="grid two">
        <article className="card">
          <h2>Current session</h2>
          <p><strong>Theme:</strong> {theme}</p>
          <p>
            <strong>Signed in:</strong>{' '}
            {user ? `${user.name} (${user.email})` : 'No one (try the Login page)'}
          </p>
        </article>

        <article className="card">
          <h2>What to explore</h2>
          <ul>
            <li><Link to="/users">Users</Link> — list, search, and route params</li>
            <li><Link to="/profile">Profile</Link> — protected route redirect demo</li>
            <li><Link to="/login">Login</Link> — auth stub (Context)</li>
          </ul>
        </article>
      </div>

      <p className="muted">
        Rendering mode: <strong>CSR</strong> (client-side rendering). The browser loads a
        small HTML shell and React renders the UI after JavaScript loads.
      </p>
    </section>
  );
}
