/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2f3',
          200: '#b3c5e1',
          300: '#8da8d8',
          400: '#6b8cc9',
          500: '#1e3a5f',
          600: '#1a2f4d',
          700: '#0f1f33',
          800: '#0a1428',
          900: '#050a14',
        },
        crime: {
          red: '#dc2626',
          darkred: '#991b1b',
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-slate-900',
    'bg-slate-800',
    'bg-slate-700',
    'bg-slate-600',
    'text-slate-300',
    'text-slate-400',
    'text-slate-500',
    'border-slate-700',
    'border-slate-600',
    'text-red-500',
    'text-yellow-400',
    'text-red-600',
    'text-green-500',
    'text-red-400',
    'text-yellow-200',
    'text-red-200',
    'text-green-200',
    'bg-yellow-900',
    'bg-red-900',
    'bg-green-900',
    'hover:bg-slate-600',
    'hover:border-red-500',
    'hover:text-red-400',
  ],
}

