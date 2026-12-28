/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        surface: 'var(--color-surface)',
        chip: 'var(--color-chip)',
        line: 'var(--color-line)',
        nav: 'var(--color-nav)',
        'chip-line': 'var(--color-chip-line)',
        tag: {
          DEFAULT: 'var(--color-tag)',
          ink: 'var(--color-tag-ink)',
          hover: 'var(--color-tag-hover)',
          'ink-hover': 'var(--color-tag-ink-hover)',
          strong: 'var(--color-tag-strong)',
        },
        btn: {
          DEFAULT: 'var(--color-btn)',
          hover: 'var(--color-btn-hover)',
          ink: 'var(--color-btn-ink)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          strong: 'var(--color-accent-strong)',
        },
        cta: {
          DEFAULT: 'var(--color-cta)',
          hover: 'var(--color-cta-hover)',
        },
      },
      fontFamily: {
        display: 'var(--font-display)',
      },
    },
  },
  plugins: [],
}

