/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        void: '#0a0a0f',
        ember: '#ff4422',
        neon: '#00ffcc',
        steel: '#1a1a2e',
      },
    },
  },
  plugins: [],
}
