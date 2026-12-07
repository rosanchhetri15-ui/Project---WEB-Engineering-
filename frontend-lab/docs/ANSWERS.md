# Assignment 1.2 — Short Answers

## 1) CSR vs SSR vs SSG (one use case each)

| Strategy | How HTML is produced | Good use case |
|---|---|---|
| **CSR (Client-Side Rendering)** | The server sends a minimal HTML shell and a JS bundle; the browser renders the UI after JS loads. | An authenticated dashboard (e.g., an admin panel) where content is user-specific, not public-SEO critical, and the app behaves like a desktop app after load. |
| **SSR (Server-Side Rendering)** | The server renders HTML on every request, then the client hydrates it. | A personalized product page or social feed that must show fresh, user-specific data on first load and still be indexable/shareable. |
| **SSG (Static Site Generation)** | HTML is generated once at build time and served from a CDN. | A documentation site or marketing/blog page whose content changes only on deploy — fast, cheap, and great for SEO. |

This lab uses **CSR** (Vite SPA): `index.html` is a shell and React mounts into `#root` in the browser.

## 2) What hydration is

Hydration is the step where client-side JavaScript attaches event listeners and React's internal state to HTML that was already rendered by the server (SSR) or at build time (SSG). Instead of throwing away the existing DOM and re-rendering from scratch, `hydrateRoot` "adopts" it so the page becomes interactive.

For hydration to work, the server-rendered HTML must match what React renders on the first client render. A **hydration mismatch** (for example, rendering `Date.now()`, reading `window`, or producing different random values on server vs client) causes React warnings and can force a client re-render. This project is CSR-only, so it does not hydrate server HTML.

## 3) When Context is the wrong tool

Context is good for low-frequency, app-wide values such as the current theme, the signed-in user, or locale. It is the wrong tool when:

- **The value changes often** (typing, mouse position, per-keystroke form state, live counters). Every context update re-renders all consumers, which can become a performance problem.
- **You need server-cache / async data management** (fetching, caching, deduping, pagination, retries, background refresh). A data library (TanStack Query / SWR / React Router loaders) fits better than stuffing fetched data into Context.
- **State is local to one subtree**. Prop drilling through one or two levels is simpler and more explicit than global context.
- **You need complex client state with many actions/selectors** (shopping cart, editor state). A state library (Zustand/Redux) or reducer pattern gives better control and avoids unnecessary re-renders.

In this lab, Context is used only for `theme` and `user` (auth stub) — both low-frequency, truly global concerns.

## 4) StrictMode double-invoke (what I observed)

In development, React StrictMode intentionally mounts, unmounts, and re-mounts components (and re-runs effects) to expose unsafe side effects. I observed that the `useEffect` which registers the `window.resize` listener can run twice in dev. Because the effect returns a cleanup (`window.removeEventListener('resize', onResize)`), the first listener is removed before the second is added, so only one active listener remains.

The lesson: effects must be **idempotent and clean up after themselves**. Any effect that subscribes, starts a timer, or opens a connection should return a cleanup function. StrictMode's double-invoke makes missing cleanups visible early (duplicate listeners, doubled fetches, leaked intervals) before they become production bugs.
