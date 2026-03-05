import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: '#C8102E',
          light:   '#e8112f',
          muted:   '#f5e6e9',
        },
        offwhite: '#faf9f8',
        'gray-100': '#f2f0ef',
        'gray-300': '#d4d0cc',
        'gray-500': '#8a8480',
        'gray-700': '#3d3a38',
        black:      '#1a1816',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
