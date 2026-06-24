/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f5f2eb',
        ink: '#0e0e0e',
        muted: '#7a7870',
        accent: '#ff4d00',
        accent2: '#0031ff',
        surface: '#ffffff',
        border: '#d8d5cc',
        green: '#16a34a',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        body: ['var(--font-outfit)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
