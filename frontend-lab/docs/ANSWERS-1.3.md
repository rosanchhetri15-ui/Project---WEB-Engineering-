# Assignment 1.3 — Short Answers

## 1) When to use Grid vs Flexbox

Use **Flexbox** for one-dimensional layout — arranging items in a single row *or* column where the content should influence sizing/alignment. Examples: the top navigation bar (logo left, links/actions right, wrapping on small screens), button groups, centering content, and the hero section that stacks on mobile and sits side-by-side on `md`.

Use **CSS Grid** for two-dimensional layout — when you need to control both rows and columns at once, or when the layout should define the track sizes. Examples: the Users card gallery (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) and the Home feature grid (`grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]`), where cards align into consistent columns/rows.

Rule of thumb used in this lab: **content decides size → Flexbox; layout decides size → Grid.** They compose (a grid item can be a flex container).

## 2) Two pros and two cons of utility-first CSS

**Pros**
1. **Consistency and speed:** utilities come from a constrained scale (spacing, colors, type, radii), which keeps UI consistent and makes common styling fast without inventing names.
2. **Small/no dead CSS:** Tailwind generates only the classes you use, so the shipped CSS stays small and you avoid accumulating unused selectors over time.

**Cons**
1. **Noisy markup:** class lists can become long and harder to scan, especially for complex/responsive states.
2. **Learning curve / abstraction cost:** you must learn the utility vocabulary and remember to extract repeated patterns into components (like `Button`/`Card`) rather than duplicating long class strings or falling back to ad-hoc CSS.

## 3) Why tokens beat hard-coded colours

Design tokens (CSS variables like `--surface`, `--primary`, `--text`) give colour values a semantic name and a single source of truth. This beats hard-coded hex values because:

- **One change updates everywhere:** changing `--primary` updates buttons, links, focus rings, and accents across the whole app.
- **Theming is trivial:** dark mode only swaps token values under `[data-theme="dark"]` (or media queries); components don’t need separate dark colour classes or duplicated hex values.
- **Meaning is clear:** `text-muted` communicates intent (“secondary text”) while `#64748b` does not, making the UI easier to maintain.
- **Consistency & accessibility:** a token set can be reviewed for contrast and reused, reducing accidental one-off colours that break the visual system or accessibility.

In this project, components use token-based Tailwind utilities (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `bg-primary`) and no raw hex colours in JSX.