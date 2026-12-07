import { Link } from 'react-router-dom';
import { Card } from './ui/Card.jsx';

export default function UserCard({ user }) {
  return (
    <Card as="article" className="flex h-full flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">
          <Link to={`/users/${user.id}`} className="text-fg no-underline hover:text-primary hover:underline">
            {user.name}
          </Link>
        </h3>
        <span className="inline-flex shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20">
          {user.role}
        </span>
      </div>
      <p className="text-sm text-muted">{user.email}</p>
      <p className="text-sm leading-6 text-muted">{user.bio}</p>
      <Link
        className="mt-auto inline-flex items-center text-sm font-medium text-primary no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        to={`/users/${user.id}`}
      >
        View profile <span aria-hidden="true">→</span>
      </Link>
    </Card>
  );
}
