import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <article className="card">
      <div className="card-header">
        <h3>
          <Link to={`/users/${user.id}`}>{user.name}</Link>
        </h3>
        <span className="badge">{user.role}</span>
      </div>
      <p className="muted">{user.email}</p>
      <p>{user.bio}</p>
      <Link className="btn btn-link" to={`/users/${user.id}`}>View profile →</Link>
    </article>
  );
}
