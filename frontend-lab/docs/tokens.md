# Design Tokens (Assignment 1.3)

Design tokens are defined as CSS custom properties in `src/index.css` and exposed to Tailwind via `@theme inline`. The active values switch using the `data-theme` attribute on `<html>` (set by `ThemeContext`).

## Token table

| Token (CSS variable) | Tailwind utility examples | Light value | Dark value | Usage |
|---|---|---|---|---|
| `--bg` / `--color-bg` | `bg-bg` | `#f8fafc` | `#0b1220` | App/page background |
| `--surface` / `--color-surface` | `bg-surface` | `#ffffff` | `#131c2e` | Elevated surfaces: cards, header, inputs |
| `--text` / `--color-fg` | `text-fg` | `#0f172a` | `#e2e8f0` | Primary text / foreground |
| `--muted` / `--color-muted` | `text-muted` | `#64748b` | `#94a3b8` | Secondary text, hints, metadata |
| `--primary` / `--color-primary` | `text-primary`, `bg-primary`, `outline-primary` | `#0ea5e9` | `#38bdf8` | Brand/action color: links, primary buttons, focus rings, accents |
| `--primary-contrast` / `--color-primary-contrast` | `text-primary-contrast` | `#ffffff` | `#06202e` | Text/icon color placed on primary backgrounds |
| `--border` / `--color-line` | `border-line`, `ring-line`, `divide-line` | `#e2e8f0` | `#243049` | Borders, dividers, subtle outlines |
| `--radius` / `--radius-card` | `rounded-card` | `0.75rem` | `0.75rem` | Card/input/button corner radius |
| `--font-sans` | `font-sans` | `"Inter", system-ui, sans-serif` | same | Default UI typeface |

## How it works

1. **Raw tokens** are declared on `:root` (light default) and overridden under `[data-theme="dark"]`.
2. **Tailwind mapping** uses `@theme inline` so utilities like `bg-surface` and `text-muted` resolve to the current CSS variable value.
3. **Theme switching**: `ThemeContext` sets `document.documentElement.dataset.theme` and persists the choice to `localStorage`. Initial default respects `prefers-color-scheme` when no stored preference exists.
4. **Usage rule**: components use token-based Tailwind classes (e.g. `bg-surface`, `text-muted`, `border-line`) instead of raw hex values, so light/dark mode works everywhere automatically.
