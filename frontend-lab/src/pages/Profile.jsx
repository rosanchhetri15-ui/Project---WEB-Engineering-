import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="stack narrow">
      <p className="eyebrow">Protected route</p>
      <h1>Profile</h1>
      <div className="card">
        <p>
          This page is wrapped in <code>&lt;ProtectedRoute&gt;</code>. When no user is
          signed in, the route redirects to <code>/login</code>.
        </p>
        <dl className="details">
          <div><dt>Name</dt><dd>{user?.name}</dd></div>
          <div><dt>Email</dt><dd>{user?.email}</dd></div>
          <div><dt>ID</dt><dd>{user?.id}</dd></div>
        </dl>
      </div>
      <p className="muted small">
        Try logging out, then opening <code>/profile</code> directly to see the redirect.
      </p>
    </section>
  );
}
