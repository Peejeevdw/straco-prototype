import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        black: 'var(--c-black)',
        'off-white': 'var(--c-off-white)',
        'off-white-muted': 'var(--c-off-white-muted)',
        'off-white-faint': 'var(--c-off-white-faint)',
        'off-white-subtle': 'var(--c-off-white-subtle)',
        'black-muted': 'var(--c-black-muted)',
        'black-faint': 'var(--c-black-faint)',
        'accent-green': 'var(--c-accent-green)',
        'accent-purple': 'var(--c-accent-purple)',
        'accent-brown': 'var(--c-accent-brown)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif-display)',
        mono: 'var(--font-mono)',
      },
      fontSize: {
        'fluid-xxl': 'var(--fluid-xxl)',
        'fluid-xl': 'var(--fluid-xl)',
        'fluid-l': 'var(--fluid-l)',
        'fluid-m': 'var(--fluid-m)',
        'fluid-s': 'var(--fluid-s)',
        'fluid-number': 'var(--fluid-number)',
        'fluid-card-body': 'var(--fluid-card-body)',
      },
      borderRadius: {
        button: 'var(--radius-button)',
        pill: 'var(--radius-pill)',
        capsule: 'var(--radius-capsule)',
      },
      spacing: {
        'fluid-outer': 'var(--fluid-outer)',
        'fluid-super': 'var(--fluid-super)',
        'fluid-hero-top': 'var(--fluid-hero-top)',
        'fluid-hero-bot': 'var(--fluid-hero-bot)',
        'fluid-l-vert': 'var(--fluid-l-vert)',
        'fluid-footer-y': 'var(--fluid-footer-y)',
        'fluid-header-y': 'var(--fluid-header-y)',
        'fluid-footer-gap': 'var(--fluid-footer-gap)',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      maxWidth: {
        prose: '65ch',
        frame: '1728px',
        content: '1540px',
      },
    },
  },
  plugins: [],
} satisfies Config
