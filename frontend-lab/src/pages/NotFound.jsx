import { Link, useLocation } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

export default function NotFound() {
  const location = useLocation();

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-fg">Page not found</h1>
      <Card className="space-y-4">
        <p className="text-muted">
          There is no route for <code className="rounded bg-bg px-1.5 py-0.5 text-fg">{location.pathname}</code>.
        </p>
        <Link to="/" className="no-underline">
          <Button>Go home</Button>
        </Link>
      </Card>
    </section>
  );
}
