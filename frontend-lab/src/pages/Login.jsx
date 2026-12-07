import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('student@example.edu');
  const [status, setStatus] = useState('idle');

  const from = location.state?.from?.pathname || '/profile';

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    await login(email);
    setStatus('idle');
    navigate(from, { replace: true });
  }

  if (user) {
    return (
      <section className="stack">
        <p className="eyebrow">Account</p>
        <h1>You are signed in</h1>
        <p>Signed in as <strong>{user.name}</strong> ({user.email}).</p>
        <p className="muted">Use the Logout button in the header to sign out.</p>
      </section>
    );
  }

  return (
    <section className="stack narrow">
      <p className="eyebrow">Account</p>
      <h1>Login</h1>
      <p className="muted">
        This is an auth stub using Context. In Unit 2 it will call <code>POST /auth/login</code>.
      </p>

      {location.state?.from && (
        <p className="notice" role="status">
          You need to sign in before viewing <code>{location.state.from.pathname}</code>.
        </p>
      )}

      <form className="card stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.edu"
            autoComplete="email"
          />
        </label>
        <button className="btn" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  );
}
