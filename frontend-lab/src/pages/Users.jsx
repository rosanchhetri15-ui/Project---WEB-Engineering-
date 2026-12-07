import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard.jsx';
import { Card } from '../components/ui/Card.jsx';
import { USERS } from '../data/users.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function Users() {
  const [query, setQuery] = useLocalStorage('user-search', '');
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    // Cleanup removes the listener so it doesn't leak or stack up across re-renders.
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const normalized = query.trim().toLowerCase();
  const visibleUsers = USERS.filter((u) => {
    if (!normalized) return true;
    return (
      u.name.toLowerCase().includes(normalized) ||
      u.email.toLowerCase().includes(normalized) ||
      u.role.toLowerCase().includes(normalized)
    );
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Directory</p>
          <h1 className="text-3xl font-bold tracking-tight text-fg">Users</h1>
          <p className="max-w-2xl text-muted">
            Hard-coded data for now. In Unit 2 this page will fetch from the{' '}
            <code className="rounded bg-surface px-1.5 py-0.5 text-fg ring-1 ring-line">users-api</code>.
          </p>
        </div>
        <p className="text-sm text-muted">
          Viewport: <span className="font-medium text-fg">{viewportWidth}px</span>
        </p>
      </div>

      <Card className="space-y-4">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-fg">Search users</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, email, or role"
            aria-label="Search users"
            className="w-full rounded-card border border-line bg-bg px-3 py-2.5 text-fg placeholder:text-muted/80 shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>
        <p className="text-sm text-muted">
          Search is saved with <code className="rounded bg-bg px-1.5 py-0.5 text-fg">useLocalStorage</code> and persists across refreshes.
          Resize the window to see the <code className="rounded bg-bg px-1.5 py-0.5 text-fg">useEffect</code> cleanup demo update.
        </p>
      </Card>

      {visibleUsers.length === 0 ? (
        <Card role="status" className="text-muted">
          No users match “<span className="font-medium text-fg">{query}</span>”.
        </Card>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleUsers.map((user) => (
            <li key={user.id} className="min-w-0">
              <UserCard user={user} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
