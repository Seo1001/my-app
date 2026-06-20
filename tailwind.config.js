/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7c3aed',
          blue: '#2563eb',
          ink: '#111827',
          mist: '#f5f3ff',
        },
      },
      boxShadow: {
        soft: '0 16px 40px rgba(17, 24, 39, 0.10)',
      },
    },
  },
  plugins: [],
};
