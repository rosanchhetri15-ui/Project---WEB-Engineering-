import { Link, useParams } from 'react-router-dom';
import { getUserById } from '../data/users.js';

export default function UserDetail() {
  const { id } = useParams();
  const user = getUserById(id);

  if (!user) {
    return (
      <section className="stack">
        <p className="eyebrow">User detail</p>
        <h1>User not found</h1>
        <p className="muted">No user exists for id <code>{id}</code>.</p>
        <p><Link className="btn" to="/users">Back to users</Link></p>
      </section>
    );
  }

  return (
    <section className="stack">
      <p className="eyebrow">User detail</p>
      <h1>{user.name}</h1>
      <div className="card">
        <dl className="details">
          <div><dt>ID</dt><dd>{user.id}</dd></div>
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Role</dt><dd>{user.role}</dd></div>
          <div><dt>Location</dt><dd>{user.location}</dd></div>
          <div><dt>Bio</dt><dd>{user.bio}</dd></div>
        </dl>
      </div>
      <p className="muted small">
        This page reads the <code>:id</code> route param with <code>useParams()</code>.
      </p>
      <p><Link className="btn" to="/users">← Back to users</Link></p>
    </section>
  );
}
