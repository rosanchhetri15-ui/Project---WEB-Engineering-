import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';

const FEATURES = [
  {
    title: 'Component architecture',
    body: 'Small, reusable pieces (Layout, Card, Button, UserCard) composed into pages.',
  },
  {
    title: 'Hooks + Context',
    body: 'useState/useEffect for local behaviour, Context for theme and auth, plus a custom useLocalStorage hook.',
  },
  {
    title: 'Routing',
    body: 'Client-side navigation with React Router, route params, a protected route, and a 404 page.',
  },
];

export default function Home() {
  const { user } = useAuth();
  const { theme } = useTheme();

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-8 rounded-card border border-line bg-surface p-6 shadow-sm md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Assignment 1.3</p>
          <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl">
            Styling systems with Tailwind &amp; design tokens
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted">
            This Vite + React 19 SPA uses Tailwind utilities, CSS-variable design tokens,
            and reusable UI primitives. It builds on Assignment 1.2 and will connect to the
            Unit 2 <code className="rounded bg-bg px-1.5 py-0.5 text-fg">users-api</code> later.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/users" className="no-underline">
              <Button>Browse users</Button>
            </Link>
            <Link to="/profile" className="no-underline">
              <Button variant="ghost">View profile</Button>
            </Link>
          </div>
        </div>

        <Card className="w-full max-w-sm space-y-3 md:shrink-0">
          <h2 className="text-lg font-semibold text-fg">Current session</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Theme</dt>
              <dd className="font-medium text-fg capitalize">{theme}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Signed in</dt>
              <dd className="font-medium text-fg">{user ? user.name : 'Guest'}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Rendering</dt>
              <dd className="font-medium text-fg">CSR (Vite SPA)</dd>
            </div>
          </dl>
          {!user && (
            <p className="text-sm text-muted">
              Try the <Link to="/login">login</Link> page, then open <Link to="/profile">Profile</Link>.
            </p>
          )}
        </Card>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-fg">What this lab demonstrates</h2>
          <p className="text-muted">Core Unit 1.2 + 1.3 concepts in one small app.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="space-y-2">
              <h3 className="text-base font-semibold text-fg">{feature.title}</h3>
              <p className="text-sm leading-6 text-muted">{feature.body}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
