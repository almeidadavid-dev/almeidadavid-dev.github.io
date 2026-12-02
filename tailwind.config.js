/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./plantillas/**/*.html",
    "./componentes/**/*.html",
    "./assets/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        fondo: 'var(--fondo)',
        capa: 'var(--capa)',
        linea: 'var(--linea)',
        trazo: 'var(--trazo)',
        texto: 'var(--texto)',
        tenue: 'var(--tenue)',
        senal: 'var(--senal)',
        'sobre-senal': 'var(--sobre-senal)'
      },
      fontFamily: {
        display: 'var(--f-display)',
        num: 'var(--f-num)',
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    },
  },
  plugins: [],
}
