/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: 'var(--color-void)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          subtle: 'var(--color-surface-subtle)',
          elevated: 'var(--color-surface-elevated)',
          container: 'var(--color-surface-container)',
          highest: 'var(--color-surface-highest)',
        },
        border: {
          subtle: 'var(--color-border-subtle)',
          active: 'var(--color-border-active)',
          bright: 'var(--color-border-bright)',
        },
        brand: {
          red: 'var(--color-brand-red)',
          'red-bright': 'var(--color-brand-red-bright)',
          'red-dark': '#991B1B',
          'red-glow': 'rgba(211, 47, 47, 0.25)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          dim: 'var(--color-text-dim)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'technical': '0.12em',
        'tight-display': '-0.03em',
      },
      borderRadius: {
        'none': '0px',
        'xs': '2px',
        'sm': '4px',
        'md': '6px',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
