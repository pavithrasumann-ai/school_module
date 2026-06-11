module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'sans-serif'],
        inter: ['Inter', '-apple-system', 'sans-serif'],
        manrope: ['Manrope', '-apple-system', 'sans-serif'],
      },
      colors: {
        slate: {
          50: 'var(--slate-50)',
          100: 'var(--slate-100)',
          200: 'var(--slate-200)',
          300: 'var(--slate-300)',
          400: 'var(--slate-400)',
          500: 'var(--slate-500)',
          600: 'var(--slate-600)',
          700: 'var(--slate-700)',
          800: 'var(--slate-800)',
          900: 'var(--slate-900)',
          950: 'var(--slate-950)',
        },
        indigo: {
          50: 'var(--indigo-50)',
          100: 'var(--indigo-100)',
          200: 'var(--indigo-200)',
          500: 'var(--indigo-500)',
          600: 'var(--indigo-600)',
          700: 'var(--indigo-700)',
          800: 'var(--indigo-800)',
          900: 'var(--indigo-900)',
        },
        blue: {
          50: 'var(--blue-50)',
          100: 'var(--blue-100)',
          200: 'var(--blue-200)',
          500: 'var(--blue-500)',
          600: 'var(--blue-600)',
          700: 'var(--blue-700)',
          800: 'var(--blue-800)',
        },
        emerald: {
          50: 'var(--emerald-50)',
          100: 'var(--emerald-100)',
          500: 'var(--emerald-500)',
          600: 'var(--emerald-600)',
        },
        amber: {
          50: 'var(--amber-50)',
          500: 'var(--amber-500)',
          600: 'var(--amber-600)',
        },
        rose: {
          50: 'var(--rose-50)',
          500: 'var(--rose-500)',
          600: 'var(--rose-600)',
        },
        teal: {
          50: 'var(--teal-50)',
          500: 'var(--teal-500)',
          600: 'var(--teal-600)',
        },
        violet: {
          50: 'var(--violet-50)',
          500: 'var(--violet-500)',
          600: 'var(--violet-600)',
        },
        purple: {
          50: 'var(--purple-50)',
          500: 'var(--purple-500)',
          600: 'var(--purple-600)',
        }
      }
    },
  },
  plugins: [],
}
