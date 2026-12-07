import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard.jsx';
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
    <section className="stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">Directory</p>
          <h1>Users</h1>
          <p className="muted">
            Hard-coded data for now. In Unit 2 this page will fetch from the <code>users-api</code>.
          </p>
        </div>
        <p className="muted small">Viewport: {viewportWidth}px (resize to see effect cleanup)</p>
      </div>

      <label className="field">
        <span>Search users</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by name, email, or role"
          aria-label="Search users"
        />
      </label>
      <p className="muted small">
        Your search is saved with <code>useLocalStorage</code> and persists across refreshes.
      </p>

      {visibleUsers.length === 0 ? (
        <p role="status">No users match “{query}”.</p>
      ) : (
        <div className="grid two">
          {visibleUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}
