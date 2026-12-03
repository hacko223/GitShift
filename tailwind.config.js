/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // GitShift design tokens
        bg:       '#0f1117',
        bg2:      '#171b25',
        bg3:      '#1e2333',
        border:   '#2a2f42',
        fg:       '#e2e6f0',
        fg2:      '#8b92a8',
        fg3:      '#555c72',
        accent:   '#4f8ef7',
        accent2:  '#3d6ed4',
        success:  '#3ecf8e',
        warning:  '#f5a623',
        danger:   '#e05c6f',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
        sm: '5px',
      },
    },
  },
  plugins: [],
}
