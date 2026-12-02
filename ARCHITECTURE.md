# Arquitectura Técnica — Portafolio Web David

## Stack
HTML5 semántico + Tailwind CSS CLI (sin CDN) + Vanilla JS. Sin frameworks pesados ni CMS.

## Estructura
```
web/
├── plantillas/           # .template.html (estructura base + includes)
├── componentes/          # HTML puro (máx 200-300 líneas)
├── assets/
│   ├── css/              # styles.css, animations.css (importados en input.css)
│   ├── js/               # i18n-data.js, i18n-core.js, app.js
│   ├── img/              # imágenes .webp <100kb (opcional)
│   └── fonts/            # fuentes locales (opcional)
├── input.css             # @tailwind directives + @import de css
├── compilar.js           # compila plantillas → dist/, reemplaza {{SITE_URL}}, genera robots/sitemap
├── validar-html.js       # valida dist/ recursivamente
├── site.config.json      # {"siteUrl":"https://dominio.com"}
└── dist/                 # SALIDA PUBLICABLE (no commit, no leer en edición)
```

## Reglas Técnicas

| Regla | Estado |
|---|---|
| Tailwind CLI sin CDN | 1/1 — `npx tailwindcss -i ./input.css -o ./dist/assets/css/output.css` |
| i18n con data-i18n | 2/2 — atributos en HTML, diccionario en `assets/js/i18n-data.js` |
| CSS separado (styles/animations) | 3/3 — `@import` en `input.css` |
| JS modular + guardia readyState | 4/4 — `app.js` global, lógica por componente en su archivo |
| Mobile-first | 5/5 — clases base + `md:`/`lg:` |
| SEO/OG con {{SITE_URL}} | 6/6 — rutas absolutas, Schema.org Person |
| robots.txt + sitemap.xml | 7/7 — generados por `compilar.js` en `dist/` |
| Imágenes locales .webp <100kb | 8/8 — Hero con `fetchpriority="high"`, resto `loading="lazy"` |
| Cero Unsplash | 9/9 |
| No declarar PageSpeed hasta Lighthouse | 10/10 — "no declarar cifra de rendimiento hasta medirla con Lighthouse" |

## Flujo de Build
```bash
npm run build        # dev: compila HTML, CSS, valida
npm run build:prod    # producción: falla si siteUrl = "PENDIENTE"
npm run serve         # python -m http.server 8080 --directory dist
```

## Rendimiento
No declarar cifra de PageSpeed hasta medirla con Lighthouse. Objetivo: ≤100KB CSS minificado, cero dependencias JS externas.
