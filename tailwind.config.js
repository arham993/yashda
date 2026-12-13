export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: '#7CC0F5',
        navy: '#05254B', deep: '#05254B', teal: '#005DAA', cyan: '#0078D4',
        off: '#F0F6FC', line: '#DCE5EF', ink: '#334155', muted: '#334155',
      },
      fontFamily: {
        head: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
}
