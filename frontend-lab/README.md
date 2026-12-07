# frontend-lab — ITEX320 Assignment 1.2 (UI Frameworks / React)

A Vite + React 19 single-page app demonstrating component architecture, hooks, Context, React Router, and a protected-route pattern. This is the Unit 1 frontend foundation; in Unit 2 it will connect to the `users-api`.

## Run

```bash
cd frontend-lab
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (also verified)
```

## Routes / pages

| Route | Page | What it shows |
|---|---|---|
| `/` | Home | Landing page, current theme/auth state |
| `/users` | Users | Hard-coded user list, search, `useLocalStorage`, resize `useEffect` cleanup |
| `/users/:id` | User detail | `useParams()` route param, not-found state |
| `/login` | Login | Auth stub (Context) with redirect-back |
| `/profile` | Profile | **Protected route** — redirects to `/login` when signed out |
| `*` | Not found | 404 catch-all route |

## Structure

```
frontend-lab/
├── index.html
├── package.json
├── vite.config.js
├── docs/                        # screenshots + short answers
│   ├── ANSWERS.md
│   ├── 01-home-light.png
│   ├── 02-home-dark.png
│   ├── 03-users-dark.png
│   ├── 04-protected-redirect.png
│   ├── 05-login.png
│   ├── 07-user-detail.png
│   └── 08-not-found.png
└── src/
    ├── main.jsx                 # providers + BrowserRouter
    ├── App.jsx                  # route definitions
    ├── index.css                # light/dark theme (data-theme)
    ├── context/
    │   ├── ThemeContext.jsx     # theme + toggle, persisted to localStorage
    │   └── AuthContext.jsx      # login/logout stub (Unit 2 will call POST /auth/login)
    ├── components/
    │   ├── Layout.jsx           # nav + <Outlet/>
    │   ├── ProtectedRoute.jsx   # redirects unauthenticated users to /login
    │   └── UserCard.jsx
    ├── hooks/
    │   └── useLocalStorage.js   # persisted state hook
    ├── data/
    │   └── users.js             # hard-coded users (replaced by API in Unit 2)
    └── pages/
        ├── Home.jsx
        ├── Users.jsx
        ├── UserDetail.jsx
        ├── Login.jsx
        ├── Profile.jsx
        └── NotFound.jsx
```

## Notes

- React 19 Context is rendered as `<ThemeContext value={...}>` (no `.Provider`).
- `useLocalStorage` persists the Users search box across refreshes.
- `Users.jsx` uses a `window.resize` listener inside `useEffect` with a cleanup function.
- `ProtectedRoute` preserves the intended destination in `location.state` and `Login` redirects back after sign-in.
- No real backend yet — auth is an in-memory stub.
