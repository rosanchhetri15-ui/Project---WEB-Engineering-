import { useAuth } from '../context/AuthContext.jsx';
import { Card } from '../components/ui/Card.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Protected route</p>
        <h1 className="text-3xl font-bold tracking-tight text-fg">Profile</h1>
        <p className="text-muted">
          This page is wrapped in <code className="rounded bg-surface px-1.5 py-0.5 text-fg ring-1 ring-line">&lt;ProtectedRoute&gt;</code>.
        </p>
      </div>

      <Card className="space-y-4">
        <p className="text-muted">
          When no user is signed in, visiting <code className="rounded bg-bg px-1.5 py-0.5 text-fg">/profile</code> redirects to{' '}
          <code className="rounded bg-bg px-1.5 py-0.5 text-fg">/login</code>.
        </p>
        <dl className="divide-y divide-line rounded-card border border-line">
          <div className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-muted">Name</dt>
            <dd className="text-sm text-fg">{user?.name}</dd>
          </div>
          <div className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-muted">Email</dt>
            <dd className="text-sm text-fg">{user?.email}</dd>
          </div>
          <div className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-muted">ID</dt>
            <dd className="text-sm text-fg">{user?.id}</dd>
          </div>
        </dl>
      </Card>

      <p className="text-sm text-muted">
        Try logging out, then opening <code className="rounded bg-surface px-1.5 py-0.5 text-fg ring-1 ring-line">/profile</code> directly to see the redirect.
      </p>
    </section>
  );
}
