# Nepali Theme Toggle — Local Copy & Code Review

Copied from [`sanamhub/nepali-theme-toggle`](https://github.com/sanamhub/nepali-theme-toggle) (v1.2.0, MIT License).
TypeScript source modules were converted to plain browser-ready ES modules (`.js`) so no build step, npm install, or CDN is required. Your existing `index.html`, `style.css`, `script.js`, and `README.md` were left untouched.

## What's included (and why there are no images)

The toggle switch uses **zero raster images (PNG/JPG/WebP) and zero external fonts**. The sun, moon, system icon, and Nepal flag are all inline SVG paths drawn to Schedule 1 of the Constitution of Nepal (inside `glyphs.js` and `template.js`).

| File | Purpose |
| --- | --- |
| `cdn.js` | Entry module — registers `<nepali-theme-toggle>` and exports the browser API |
| `element.js` | `<nepali-theme-toggle>` custom element |
| `controller.js` | Theme state, `localStorage`, `prefers-color-scheme`, cross-tab & `MutationObserver` sync |
| `template.js` | Shadow DOM CSS (`STYLES`) and markup for `switch`, `button`, `segmented`, and `flag` |
| `glyphs.js` | Inline SVG data for the sun, moon, and flag outline |
| `transitions.js` | View Transitions API page animations (`none`, `fade`, `circle`, `sunrise`, `flag`) |
| `head-script.js` | No-flash inline snippet for `<head>` (run before stylesheets) |
| `styles.css` | Optional `:not(:defined)` placeholder CSS to prevent layout shift before the JS loads |
| `LICENSE` | MIT License notice (keep with copied code) |

Unused parts of the repo were intentionally skipped: React bindings, Astro docs site, shadcn/ui registry, Flutter package, tests, build tooling, and README preview screenshots.

---

## Adding it to your site yourself

> **Note:** `<script type="module">` requires serving over HTTP (e.g., `python3 -m http.server`, VS Code Live Server, or GitHub Pages). It will be blocked if opened directly via `file://`.

1. **In `<head>` (before `style.css`):** inline the contents of `head-script.js` in a `<script>` tag so the saved theme applies before first paint.
2. **Optional placeholder CSS:** `<link rel="stylesheet" href="nepali-theme-toggle/styles.css">`
3. **Register the component:** `<script type="module" src="nepali-theme-toggle/cdn.js"></script>`
4. **Place the toggle (e.g., inside `.site-header`):**
   ```html
   <nepali-theme-toggle variant="switch" size="sm" transition="none"></nepali-theme-toggle>
   ```
   (Use `transition="circle"` or `"fade"` if you want a full-page view transition — see the smoothness review below.)
5. **Add dark mode CSS variables to `style.css`:** your `style.css` currently only defines light mode (`:root`). Add a matching block:
   ```css
   [data-theme="dark"] {
     color-scheme: dark;
     --background: #121316;
     --surface: #1b1d22;
     --text: #f1f3f5;
     --muted: #9aa0aa;
     --accent: #7da2f7;
     --border: #2a2e36;
   }
   ```
6. **Optional quick smoothing override (without editing library files):**
   ```css
   :root {
     --ntt-duration: 360ms;
     --ntt-ease: cubic-bezier(0.4, 0, 0.2, 1);
     --ntt-page-duration: 450ms;
     --ntt-page-ease: cubic-bezier(0.4, 0, 0.2, 1);
   }
   ```

---

## Code Review: Why the Toggle Feels Snappy Instead of Smooth

### 1. Very aggressive ease-out curve (main cause of the "snap")
- **Where:** `template.js` line 31 (`--_ease: var(--ntt-ease, cubic-bezier(.22,1,.36,1))`), `transitions.js` line 40 (`EASE = "cubic-bezier(0.22, 1, 0.36, 1)"`).
- **Why it feels snappy:** At the default `450ms` duration, `cubic-bezier(0.22, 1, 0.36, 1)` finishes almost the entire motion immediately and crawls through an invisible tail:
  - `45ms` (10%): **40.1%** moved
  - `90ms` (20%): **67.4%** moved
  - `135ms` (30%): **83.2%** moved
  - `225ms` (50%): **96.1%** moved (the remaining 225ms moves only 3.9%)
- **Fix:** Use a balanced curve such as `cubic-bezier(0.4, 0, 0.2, 1)` (`45ms`: 2.6%, `90ms`: 13.4%, `135ms`: 36.7%, `225ms`: 77.6%, `315ms`: 93.8%) or a gentler ease-out `cubic-bezier(0.33, 1, 0.68, 1)`. You can override this directly via CSS custom properties (`--ntt-ease`, `--ntt-duration`) without editing `template.js`.

### 2. Lifting the toggle into a View Transition snapshot can stutter or jump
- **Where:** `transitions.js` lines 46–48 & 109–111, `element.js` lines 221–225.
- **What happens:** The default transition is `fade` (not `none`). On every click, `runTransition()` sets `view-transition-name: ntt-lifted` on `<nepali-theme-toggle>`, calls `document.startViewTransition(update)`, hides `::view-transition-old(ntt-lifted)`, and disables animation on `::view-transition-new(ntt-lifted)`.
- **Why it feels snappy/janky:** Setting `viewTransitionName` right before `startViewTransition` forces a compositing layer rebuild and a full-page raster snapshot capture before painting starts. This can drop the opening frames of the knob's slide or snap it across on some browsers/devices, especially combined with the fast ease-out above.
- **Fix:**
  - Simplest test: use `transition="none"` on `<nepali-theme-toggle>` and animate page colors smoothly with CSS transitions on `body` (e.g. `transition: background-color 300ms ease, color 300ms ease`).
  - If keeping View Transitions, test whether removing `lift: this` feels smoother (the knob is then crossfaded cleanly with the page instead of re-layering mid-click), or set `view-transition-name` statically in CSS instead of toggling it right on click.

### 3. Unregistered `--_on` variable + `color-mix()` for night colors
- **Where:** `template.js` lines 31, 44, 46, 50.
- **What happens:** `--_on` is not registered via `@property`, so it flips discretely (`0` → `1`). While `transform`/`opacity` still transition from the changed computed value, `--_knob` and `--_mark` use `color-mix(in oklab, ..., calc(var(--_on) * 100%))` when `night="dim"` is used, which can interpolate inconsistently or snap across browsers.
- **Fix:** Swap the night color variables directly via `:host([night="dim"][data-dark])` instead of scaling `color-mix()` with `--_on` (the custom element already toggles `data-dark` on the host in `element.js` line 165).

### 4. Track, segmented group, and flag cloth lack color transitions
- **Where:** `template.js` lines 42 (`.track`), 49 (`.group`), and 57 (`.flag .cloth`).
- **What happens:** `.track` only transitions `border-color` (not `background-color`); `.group` and `.flag .cloth` have no `transition` at all. When the page switches theme, those surfaces snap immediately while the knob moves.
- **Fix:** Add `background-color var(--_dur) ease` to `.track`/`.group` and `fill var(--_dur) ease, stroke var(--_dur) ease` to `.flag .cloth`.

### 5. Icon opacity and transform timings are out of sync
- **Where:** `template.js` line 39.
- **What happens:** `.sun` and `.moon` fade opacity in `calc(var(--_dur) * .6)` (270ms) with `ease`, while transforming over `450ms` with `cubic-bezier(.22, 1, .36, 1)`.
- **Fix:** Match both timing and easing (e.g. `opacity var(--_dur) var(--_ease), transform var(--_dur) var(--_ease)`) or slightly shorten only the delay so the swap feels unified with the knob slide.

### Other small observations
- **`transitions.js` lines 116–123:** `root.animate(...)` creates a Web Animation for `circle`/`sunrise`/`flag` without storing/cancelling it if the user clicks rapidly mid-transition.
- **`controller.js` line 169:** `root.style.colorScheme = resolved` updates synchronously inside `update()`, so native scrollbars/form controls snap immediately even during a slow page transition.
- **`element.js` line 119:** `attributeChangedCallback` calls `this.connectedCallback()` directly when `storage-key`, `attribute`, or `default-preference` changes. It works, though extracting a `#reconnect()` helper would be cleaner.
