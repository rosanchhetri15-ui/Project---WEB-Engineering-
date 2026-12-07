# frontend-lab — ITEX320 (React SPA)

Vite + React 19 single-page app for the Unit 1 frontend labs. It demonstrates component architecture, hooks, Context, React Router, Tailwind CSS v4 styling, and CSS-variable design tokens. In Unit 2 it will connect to the `users-api`.

## Run

```bash
cd frontend-lab
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (verified)
```

## Routes / pages

| Route | Page | What it shows |
|---|---|---|
| `/` | Home | Hero + feature grid, current theme/auth state |
| `/users` | Users | Responsive card grid, search (persisted), `useLocalStorage`, resize `useEffect` cleanup |
| `/users/:id` | User detail | `useParams()` route param, not-found state |
| `/login` | Login | Auth stub (Context) with redirect-back |
| `/profile` | Profile | **Protected route** — redirects to `/login` when signed out |
| `*` | Not found | 404 catch-all route |

## Styling system (Assignment 1.3)

- **Tailwind CSS v4** via `@tailwindcss/vite` (see `vite.config.js`, `src/index.css`).
- **Design tokens** as CSS variables (`--bg`, `--surface`, `--text`, `--muted`, `--primary`, `--border`, `--radius`) exposed through `@theme inline` as Tailwind utilities (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-primary`, `border-line`, `rounded-card`).
- **Dark mode**: `ThemeContext` sets `data-theme` and defaults to `prefers-color-scheme` when no saved preference exists.
- **Layout**: Flexbox nav/hero; responsive card grid (`sm:grid-cols-2 lg:grid-cols-3` / auto-fit feature grid).
- **Primitives**: `src/components/ui/Button.jsx`, `src/components/ui/Card.jsx` (no raw hex colours in JSX).

## Structure

```
frontend-lab/
├── docs/
│   ├── ANSWERS.md              # Assignment 1.2 short answers
│   ├── ANSWERS-1.3.md          # Assignment 1.3 short answers
│   ├── tokens.md               # design token table
│   └── screenshots-1.3/        # mobile/desktop, light/dark screenshots
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # tokens + Tailwind @theme
    ├── context/                # ThemeContext, AuthContext
    ├── components/             # Layout, ProtectedRoute, UserCard, ui/Button, ui/Card
    ├── hooks/                  # useLocalStorage
    ├── data/                   # users.js
    └── pages/                  # Home, Users, UserDetail, Login, Profile, NotFound
```

## Notes

- React 19 Context is rendered as `<ThemeContext value={...}>` (no `.Provider`).
- `useLocalStorage` persists the Users search box across refreshes.
- `Users.jsx` uses a `window.resize` listener inside `useEffect` with a cleanup function.
- `ProtectedRoute` preserves the intended destination in `location.state` and `Login` redirects back after sign-in.
- No real backend yet — auth is an in-memory stub.
