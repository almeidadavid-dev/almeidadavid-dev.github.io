# 🎯 PROYECTO: Branding Profesional & Portafolio Técnico — David Almeida

Sistema integral de gestión de marca personal, generación de currículums ATS (España) y desarrollo web de ultra-alto rendimiento (HTML5 + Tailwind CLI + Vanilla JS).

---

## 📁 Arquitectura de Directorios

- **`context/`**: Base de datos central y privada.
  - **`context/raw_source/`**: Documentos narrativos y currículum original en bruto.
  - **`context/profile_raw.md`**: Fuente de verdad factual curada (CONFIRMADO, FRAMING, PENDIENTE).
  - **`context/brand_briefing.md`**: Estrategia de marca y sitemap.
  - **`context/contenido/`**: Copywriting bilingüe aprobado por QA.
  - **`context/reporte_qa.md`**: Registro de auditorías y veredictos de calidad.
- **`cv/`**: Variantes de currículum Vitae optimizados para ATS en España (`cv/variants/`).
- **`web/`**: Proyecto frontend estático ultraligero (HTML5 semántico, Tailwind CSS, Vanilla JS, Node.js builder).
  - **`web/dist/`**: Sitio web compilado y listo para producción.
- **`microproyectos/`**: Utilidades, prototipos o experimentos independientes fuera de la web principal.
- **`backups/`**: Snapshots fechados de seguridad de `profile_raw.md`.
- **`outputs/`**: PDFs finales compilados (CVs).
- **`scripts/`**: Automatizaciones y suite de validación QA (`scripts/qa-check.js`).
- **`_archivo/`**: Histórico documental de versiones previas.

---

## 🔄 Pipeline de Datos y Flujo de Trabajo

```
[1. context/raw_source/] (Datos brutos originales)
        ↓
[2. context/profile_raw.md] (Fuente de Verdad Factual)
        ↓
[3. cmo-strategist / cv-strategist] (Generación de Copy y CVs)
        ↓
[4. qa-auditor] (Auditoría estricta y Veredicto QA)
        ↓
[5. web-architect] (Maquetación y Compilación en web/dist/)
```

---

## 🌐 Estrategia de Hosting y Repositorio (Netlify + GitHub Privado)

1. **Repositorio GitHub (Privado):** Contiene la totalidad del proyecto (fuente de verdad, datos personales, código web y microproyectos). Sirve como respaldo de seguridad completo en la nube.
2. **Despliegue en Netlify:** Conectado directamente al repositorio privado de GitHub.
   - **Base directory:** `web`
   - **Build command:** `npm run build`
   - **Publish directory:** `web/dist`
3. **Privacidad garantizada:** Código fuente y datos sensibles protegidos en repo privado; únicamente el artefacto estático web final (`web/dist`) es accesible en el dominio público.

---

## 🛠️ Comandos Principales

- `abrir-web.bat`: Compila la web, libera el puerto 8080 si está ocupado, inicia servidor local y abre el navegador.
- `cd web && npm run build`: Compila HTML, CSS Tailwind y valida componentes.
- `cd web && npm run build:prod`: Compilación estricta para producción.
- `node scripts/qa-check.js`: Ejecuta auditoría QA transversal de coherencia y cifras.
