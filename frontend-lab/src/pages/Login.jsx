import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';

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
      <section className="mx-auto max-w-lg space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight text-fg">You are signed in</h1>
        <Card className="space-y-3">
          <p className="text-muted">
            Signed in as <strong className="text-fg">{user.name}</strong> ({user.email}).
          </p>
          <p className="text-sm text-muted">Use the Logout button in the header to sign out.</p>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-lg space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Account</p>
        <h1 className="text-3xl font-bold tracking-tight text-fg">Login</h1>
        <p className="text-muted">
          This is an auth stub using Context. In Unit 2 it will call{' '}
          <code className="rounded bg-surface px-1.5 py-0.5 text-fg ring-1 ring-line">POST /auth/login</code>.
        </p>
      </div>

      {location.state?.from && (
        <div className="rounded-card border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-fg" role="status">
          You need to sign in before viewing{' '}
          <code className="rounded bg-bg/60 px-1.5 py-0.5">{location.state.from.pathname}</code>.
        </div>
      )}

      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-2">
            <span className="text-sm font-medium text-fg">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.edu"
              autoComplete="email"
              className="w-full rounded-card border border-line bg-bg px-3 py-2.5 text-fg placeholder:text-muted/80 shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </label>
          <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
            {status === 'loading' ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Card>
    </section>
  );
}
