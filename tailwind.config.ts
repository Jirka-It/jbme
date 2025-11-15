import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Colores del logo
        primary: {
          DEFAULT: '#0000C4', // Azul del logo
          dark: '#0000A0',
          light: '#3333FF',
        },
        brand: {
          green: '#006A45', // Verde del logo
          blue: '#0000C4', // Azul del logo
          red: '#FE0000', // Rojo del logo
          black: '#000000', // Negro del logo
          white: '#FFFFFF', // Blanco predominante
        },
        white: '#ffffff',
        black: '#000000',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

