# AGENTS.md

Agent instructions for this repository. Grounded in the current codebase — do not assume tools or conventions that are not listed here.

## Project overview

Personal portfolio site for Leonardo Argoty (full-stack web developer, Colombia).

- Stack: React 18 + Vite 5 + Tailwind CSS 3, `framer-motion` (animations), `react-typewriter-effect` (hero typewriter), `react-icons` (icons), `@emailjs/browser` + `react-hot-toast` (contact form).
- UI copy is in **Spanish** (nav labels, hero text, projects, bio, buttons).
- Dark mode is the default; light mode is toggled at runtime and persisted in `localStorage` (key `theme`).

## Architecture

```
src/
  App.jsx            # page composition: Hero, Navbar, Bio, Projects, Skills, Experience, Education, ContactForm, Footer
  main.jsx           # entry point, imports ./index.css
  index.css          # Tailwind directives, theme CSS variables, .gradient-text, .section-title, .bg-img
  constants/index.jsx # ALL page content (NAVIGATION_LINKS, HERO, PROJECTS, BIO, SKILLS, EXPERIENCES, EDUCATION, SOCIAL_MEDIA_LINKS, CONTACT, LANGUAGES)
  components/        # one component per section (Hero, Navbar, ThemeToggle, Bio, Projects, Skills, Experience, Education, ContactForm, Footer)
  hooks/useTheme.js  # theme state: toggles `.light` class on <html>, persists to localStorage
  assets/            # images, logos, CV PDF
```

- Content lives in `src/constants/index.jsx` — edit copy/data there, not hardcoded inside components.
- `useTheme` is consumed only by `App.jsx`; the theme state flows down as props to `Navbar`/`ThemeToggle`/`Footer`.

## Design system

Theme is CSS-variable driven:

- `src/index.css` defines `:root` (dark defaults: `--color-ink`, `--color-muted`, `--color-surface`, `--color-chip`, `--color-line`, `--color-nav`, `--color-chip-line`, `--color-btn*`, `--color-tag*`, `--color-accent*`, `--color-cta*`, `--grad-from`/`--grad-to`, `--font-display`, `--bg-img-opacity`) and a `.light` override on `html`.
- `tailwind.config.js` maps those variables to semantic color names: `ink`, `muted`, `surface`, `chip`, `line`, `nav`, `chip-line`, `tag` (`.ink`, `.hover`, `.ink-hover`, `.strong`), `btn` (`.hover`, `.ink`), `accent` (`.strong`), `cta` (`.hover`); plus `fontFamily.display` → `--font-display` (the `font-display` utility).

Rules:

- **Never** write raw hex/arbitrary colors in components and **never** use `dark:` variants — the theme is handled entirely by the CSS variables. (Existing exception: brand-color social icons in `constants/index.jsx`.)
- Always reuse the semantic tokens (`text-ink`, `text-muted`, `bg-surface`, `bg-chip`, `border-line`, `bg-btn`, `text-btn-ink`, `text-accent`, `bg-tag-strong`, `ring-chip-line`, ...).
- Accent system (blue palette, chosen to match the blue→violet background image): `--color-accent` (bright blue — link/icon hovers, contact underline, `::selection`), `--color-accent-strong` (deep blue — signature card glow `hover:shadow-accent-strong`, `.section-title` underline, `:focus-visible` ring), `--color-cta`/`--color-cta-hover` (solid Projects CTA). All palette values live only in `index.css` (`:root` + `.light`) — a future palette swap is a token edit, not a component edit. Cards (Projects, Bio, Education, tags) use the signature `hover:shadow-lg hover:shadow-accent-strong` glow. Solid buttons (`bg-btn` — Hero CV, ContactForm submit — and `bg-cta`) use **bg-only** hover (`hover:bg-btn-hover` / `hover:bg-cta-hover`) — the glow clashes with solid fills, especially in light mode. Don't mix the two.
- Gradient headline class: `.gradient-text` (defined in `index.css`, used in `Hero.jsx`) — theme-aware via `--grad-from`/`--grad-to`.
- Section titles: `font-display` (Barlow Semi Condensed 700) + `.section-title` (uppercase + accent underline) on the section `<h2>`s; the Hero `<h2>` uses `font-display` only.
- Fonts: **Lato** for body/UI (400/700 only), **Barlow Semi Condensed** 700 for display titles — loaded via a single Google Fonts `<link>` in `index.html` (with preconnects, `display=swap`), applied on `body` / `--font-display`.

## Conventions

- Prefer **single quotes** for `className` strings (style used in `App.jsx`, `Navbar`, `Hero`, `Experience`, `Education`). Some older components (`Projects`, `Skills`, `Bio`, `ContactForm`) still use double quotes — match the file you are editing.
- No PropTypes anywhere in the project. Components with props carry `// eslint-disable-next-line react/prop-types -- ningún componente del proyecto usa PropTypes` instead.
- Section components are plain function components with a default export; animations via `framer-motion` (`motion.*`, `whileInView`).
- UI copy stays in Spanish; identifiers and code comments follow the file's existing language (mixed EN/ES).
- Commits: conventional commits (`feat:`, `fix:`, ...), **no** `Co-Authored-By` or any AI attribution.

## Hard rules for agents

1. **NEVER run `git add` or `git commit`** — the user commits manually. Leave changes in the working tree.
2. No AI attribution of any kind in commits or code.
3. Keep changes minimal: no dead code, no speculative abstractions, no over-engineering.
4. Reuse existing tokens and components — do not introduce new colors, one-off styles, or new dependencies without need.
5. Put content/strings in `src/constants/index.jsx`, not inline in components.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Vite dev server (`vite`) |
| `npm run build` | Production build (`vite build`) |
| `npm run preview` | Preview the build (`vite preview`) |
| `npm run lint` | ESLint over `js,jsx` (`eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`) |

Config: `.eslintrc.cjs` (eslint + react + react-hooks + react-refresh), `postcss.config.js`, plain `vite.config.js` (react plugin only).

Gotchas:

- **`npm run lint` fails with 11 pre-existing errors** (10 files: `'React' is defined but never used` — Vite's automatic JSX runtime makes the `import React` redundant — plus one unused `res` in `ContactForm.jsx`). These are not your regression; do not "fix" them unless asked.
- **No tests, no typecheck, no CI.** `npm run build` is the de-facto verification gate.
- Vite hot-reloads `.jsx`/`.css` but does **not** watch `tailwind.config.js` — after changing it, `npm run dev` must be restarted (colors otherwise look stale).
