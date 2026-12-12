export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B1F35', deep: '#071421', teal: '#008C95', cyan: '#20B8C5',
        off: '#F5F7F9', line: '#E5E9EF', ink: '#142333', muted: '#64748B',
      },
      fontFamily: {
        head: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
}
