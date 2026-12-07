import { Link, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { getUserById } from '../data/users.js';

function DetailRow({ label, value }) {
  return (
    <div className="grid gap-1 border-b border-line py-3 last:border-b-0 sm:grid-cols-[140px_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-muted">{label}</dt>
      <dd className="text-sm text-fg">{value}</dd>
    </div>
  );
}

export default function UserDetail() {
  const { id } = useParams();
  const user = getUserById(id);

  if (!user) {
    return (
      <section className="mx-auto max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">User detail</p>
        <h1 className="text-3xl font-bold tracking-tight text-fg">User not found</h1>
        <Card className="space-y-4">
          <p className="text-muted">
            No user exists for id <code className="rounded bg-bg px-1.5 py-0.5 text-fg">{id}</code>.
          </p>
          <Link to="/users" className="no-underline">
            <Button variant="ghost">Back to users</Button>
          </Link>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">User detail</p>
        <h1 className="text-3xl font-bold tracking-tight text-fg">{user.name}</h1>
        <p className="text-muted">Route param read with <code className="rounded bg-surface px-1.5 py-0.5 text-fg ring-1 ring-line">useParams()</code>.</p>
      </div>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20">
            {user.role}
          </span>
          <span className="text-sm text-muted">{user.location}</span>
        </div>
        <dl>
          <DetailRow label="ID" value={user.id} />
          <DetailRow label="Email" value={user.email} />
          <DetailRow label="Role" value={user.role} />
          <DetailRow label="Location" value={user.location} />
          <DetailRow label="Bio" value={user.bio} />
        </dl>
      </Card>

      <div>
        <Link to="/users" className="no-underline">
          <Button variant="ghost">← Back to users</Button>
        </Link>
      </div>
    </section>
  );
}
