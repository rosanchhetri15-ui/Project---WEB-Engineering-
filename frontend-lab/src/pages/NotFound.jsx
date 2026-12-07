import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();

  return (
    <section className="stack">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="muted">
        There is no route for <code>{location.pathname}</code>.
      </p>
      <p>
        <Link className="btn" to="/">Go home</Link>
      </p>
    </section>
  );
}
