# 🗺️ ROADMAP Y SEGUIMIENTO POR CAPAS — BRANDING DAVID

> **Propósito:** Documento de control de avance por capas para mantener el contexto intacto entre distintas sesiones y chats. Se actualizará en cada fase y se eliminará al finalizar el proyecto.

---

## 📊 RESUMEN DE OBJETIVOS GLOBALES

1. **Eje 1 (Ecosistema Técnico & Protocolos):** Infraestructura de agentes (`AGENTS.md`), y entorno de desarrollo frontend autónomo en `/web/` (HTML5 + Tailwind CLI + Node `compilar.js`).
2. **Eje 2 (Estrategia de Marca & Revisión de Contenido):** Ajustar cronología real (+10 años de experiencia desde 2014), resolver solapamientos de fechas, detallar funciones y tareas laborales completas, y definir la propuesta de valor con el Agente CMO ("Cómo venderme").
3. **Eje 3 (Portafolio Web & Entregables):** Generar variantes de CV (ATS Friendly), redactar contenido web/LinkedIn y maquetar la landing page estática en su carpeta aislada `/web/` (lista para GitHub).

---

## 🚦 ESTADO ACTUAL POR CAPAS

| Capa / Fase | Estado | Descripción |
| :--- | :---: | :--- |
| **Capa 0: Ecosistema Técnico & Agentes** | 🟢 **COMPLETADA** | Carpetas reorganizadas, `AGENTS.md` creado en la raíz, subagentes creados (`cmo-strategist`, `cv-strategist`, `web-architect`), reglas globales y directrices de comunicación definidas. |
| **Capa 1: Scaffolding Frontend & Entorno Web Autónomo** | 🟢 **COMPLETADA** | Carpeta `/web/` configurada como proyecto independiente (`package.json`, `tailwind.config.js`, `input.css`, `compilar.js`, `/plantillas/`, `/componentes/`, `/assets/`). Compilador probado y verificado. |
| **Capa 2: Auditoría Profunda de Contenido & CMO** | 🟢 **COMPLETADA** | Revisión integral de funciones laborales, tareas implícitas no documentadas, ajuste a +10 años, resolución de solapamiento de fechas, definición de propuesta de valor ("cómo venderme") y `skills_inventory.md`. |
| **Capa 2.6: Evaluación Psicosocial, Ajuste de Datos & QA Base** | 🟢 **COMPLETADA** | Test competencial/conductual de RR.HH. completado (Perfil DISC C/D), estrategia de doble vía profesional (Cuenta ajena FinOps/Controller + Emprendimiento técnico) consolidada, métricas e inventario de habilidades integrados. |
| **Capa 3: Redacción de Variantes de CV** | 🟢 **COMPLETADA** | Variante 1 Contable, Variante 2 Híbrida y Variante 3 Creativa redactadas (ATS Friendly, +10 años de experiencia). |
| **Capa 4: Copywriting Web & LinkedIn** | 🟢 **COMPLETADA** | Copy web bilingüe (`context/contenido/content_blocks.md`), diccionario i18n (`web/assets/js/i18n-data.js`), perfil LinkedIn (`context/contenido/linkedin_copy.md`) y auditoría QA (`context/reporte_qa.md`). |
| **Capa 5: Desarrollo & Maquetación Landing (en /web/)** | 🟢 **COMPLETADA** | Construcción por cápsulas quirúrgicas de la landing personal estática dentro de `/web/` (HTML5 + Tailwind CLI + Vanilla JS). Bloques 1, 2 y 3 finalizados. Compilación y validación automatizada exitosa (`index.html` [Impecable]). |
| **Capa 6: Cierre & Salidas** | 🟢 **COMPLETADA** | Compilación final, validación HTML/CSS y cierre de salidas estáticas. |

---

## 📋 CHECKLIST DETALLADO POR CAPA

### ✅ Capa 0: Ecosistema Técnico & Configuración de Agentes — COMPLETADA
- [x] Crear `ROADMAP_DE_TRABAJO.md`.
- [x] Configurar `AGENTS.md` en la raíz del proyecto (fuente unificada para cualquier orquestador/LLM).
- [x] Configurar subagentes en `.opencode/agents/`:
  - `cmo-strategist.md` (Estrategia de marca, LinkedIn, reglas de tono y copy).
  - `cv-strategist.md` (Estrategia profesional, adaptación laboral España, CV ATS).
  - `web-architect.md` (Arquitecto frontend, reglas de rendimiento y compilación).
- [x] Configurar `opencode.json` con instrucciones del espacio de trabajo.
- [x] Reorganizar estructura de carpetas (`context/`, `cv/`, `web/`, `outputs/`).
- [x] Unificar briefings en `context/brand_briefing.md` y archivar material crudo en `context/raw_source/`.

---

### ✅ Capa 1: Scaffolding Frontend & Entorno Web Autónomo — COMPLETADA
- [x] Crear carpeta de desarrollo aislada `web/` (para subir directamente a GitHub sin mezclar con la base de datos de contexto).
- [x] Configurar `web/package.json` con scripts de compilación de HTML y Tailwind CLI.
- [x] Configurar `web/tailwind.config.js` y `web/input.css` (con imports a `assets/css/styles.css` y `animations.css`).
- [x] Crear script `web/compilar.js` (procesamiento recursivo de inclusiones `<!-- @@include(...) -->` verificado con éxito).
- [x] Integrar validador HTML automatizado (`web/validar-html.js`) y script `validate` en `package.json`.
- [x] Implementar motor i18n nativo modular (`web/assets/js/i18n-data.js` + `i18n-core.js`) y script global seguro (`app.js`).
- [x] Estructurar `web/plantillas/`, `web/componentes/` y `web/assets/`.
- [x] Configurar `.gitignore` para omitir `node_modules/`.

---

### ⏳ Capa 2: Auditoría Profunda de Contenido, Estrategia CMO & Base de Verdad (En curso)
> **Metodología de Trabajo:** Para optimizar tokens y la carga cognitiva, el agente estratega (`cmo-strategist` / `cv-strategist`) aplicará un protocolo de entrevistas breves y quirúrgicas, desglosado por subfases temáticas (1 bloque por sesión/chat), rescatando logros implícitos y habilidades que el usuario subestima pero que son de alto valor en España/Europa.

- [x] **Consolidación Inicial de Datos:** Integración de datos personales, ciudadanía, habilidades (GEO, ERPs, IA) y autorretrato en `context/profile_raw.md` y `context/skills_inventory.md`.
- [x] **Subfase 2.1 — Bloque GESIN & As Café (Auditoría, Inventarios Masivos & Escandallos):**
  - Entrevista focalizada en metodología de detección de irregularidades, inventarios masivos (+7.000 SKUs), escandallos (+80 recetas en Axispos) y depuración de balances bajo presión fiscal.
- [x] **Subfase 2.2 — Bloque Galardi & Avanz (Controller, Gestión de Crisis, Tesorería & Nóminas):**
  - Entrevista focalizada en liquidación y cierre legal de cooperativa de construcción, resolución del siniestro en taller gráfico, pricing de servicios e impacto en márgenes.
- [x] **Subfase 2.3 — Bloque Quota S.R.L. & Ecosistema Mipyme (Dirección Financiera & Odoo ERP):**
  - Entrevista focalizada en parametrización de módulos Odoo (RRHH, almacén, consignación), backend de e-commerce, reporting a inversionistas y métricas clave de negocio.
- [x] **Subfase 2.4 — Bloque Fabrikios & Trazio Studio (Emprendimiento, E-commerce, SEO/GEO & Frontend):**
  - Entrevista focalizada en bootstrapping extremo, flujo completo de venta online (WooCommerce), captación orgánica, diseño gráfico de producción (CorelDRAW) y nacimiento de Trazio (webs estáticas ultra-rápidas).
- [x] **Subfase 2.5 — Síntesis CMO & Propuesta de Valor ("Cómo venderme"):**
  - Definición de los 3 ángulos de venta (Contable Estratégico, Operaciones/E-commerce, Problem-Solver Híbrido), redacción de la propuesta de valor diferencial y cierre de `context/profile_raw.md`.

---

### ✅ Capa 2.6: Evaluación Psicosocial, Ajuste de Datos & QA Base — COMPLETADA
> **Objetivo:** Resolver métricas pendientes, unificar inconsistencias, calibrar el perfil con un test conductual/competencial de RR.HH. (percepción real en empresas españolas), consolidar habilidades inferidas y ajustar la Variante 1 antes de avanzar a las siguientes variantes.

- [x] **Resolución de Métricas e Inconsistencias:**
  - Cifras reales de Fabrikios (pedidos, catálogo, crecimiento orgánico).
  - Cifras reales de Quota S.R.L. (volumen gestionado, personal, importación).
  - Unificación definitiva de As Café (+50 escandallos técnicos) y validación de GESIN (+10.000 SKUs acumulados / +7.000 iniciales).
  - Definición de datos de contacto disponibles (email definitivo `dalmeida.cu@gmail.com`, LinkedIn `dalmeida`, GitHub `dalmeida90` / `traziostudio`).
- [x] **Evaluación Psicosocial & Competencial (Test de RR.HH.):**
  - Aplicación de cuestionario conductual/competencial (estilo STAR / DISC adaptado a RRHH europeo).
  - Identificación de perfil DISC C/D (Analítico-Concienzudo con Alta Determinación Operativa).
  - Preferencia por Pymes ágiles (10-50 colaboradores), colaboración técnica con límites claros frente a negligencias y defensa de criterios basada en números y proyecciones.
  - Consolidación de la estrategia de doble vía: Cuenta ajena en FinOps/Controller/Operaciones + Proyectos propios de automatización (Python/Scraping/VPS), Trazio Studio y reapertura de Fabrikios en España.
- [x] **Actualización de Base de Verdad (`profile_raw.md` y `skills_inventory.md`):**
  - Integración de competencias blandas, estilo conductual y clarificación de Python y VPS aplicados a negocio e inteligencia comercial.
  - Base de verdad blindada y trazable.
- [x] **Ajuste y Re-auditoría de Variante 1 (Contable):**
  - `cv/variants/cv_contable_v2.md` alineado con métricas oficiales y preparado para revisión formal.

---

### ⏳ Capa 3: Redacción de Variantes de CV (ATS Friendly)
- [x] **Variante 1 — Contable/Financiero:** Redactado `cv/variants/cv_contable_v2.md` (Foco: Tesorería, ERP, Odoo, Control de gestión, Balances, Fiscalidad y Escandallos. Cumple protocolo ATS España, cero emojis, +10 años de experiencia acumulada).
- [x] **Variante 2 — Híbrido/Operaciones E-commerce:** Redactado `cv/variants/cv_hibrido_v2.md` (Foco: Dirección de Operaciones Pyme, Fabrikios, Quota S.R.L., inventarios +7.000 SKUs, logística, escandallos y backend WooCommerce).
- [x] **Variante 3 — Creativo/Frontend Web:** Redactado `cv/variants/cv_creativo_v2.md` (Foco: Trazio Studio, desarrollo estático HTML5/Tailwind/JS, rendimiento 98-100 PageSpeed, diseño de producción CorelDRAW y SEO/AIDA).

#### 📌 NOTAS CLAVE COMPLETADAS PARA VARIANTES:
1. **Variante 1 (Contable):** Foco en fiscalidad, ERP y auditoría.
2. **Variante 2 (Híbrido / Operaciones E-commerce):** Foco en dirección operativa, inventarios masivos y WooCommerce.
3. **Variante 3 (Creativo / Frontend & Web):** Foco en rendimiento web, diseño de producción y visión de rentabilidad.

---

### ✅ Capa 4: Copywriting Web & Estrategia LinkedIn — COMPLETADA
- [x] Iniciar planificación de bloques de copy.
- [x] Crear `web/content_blocks.md` (Bloques de copy bilingües con mapeo i18n para Hero, Sobre Mí, Servicios, Proyectos, Timeline, Contacto).
- [x] Sincronizar `web/assets/js/i18n-data.js` con el diccionario bilingüe completo (ES/EN).
- [x] Crear `web/linkedin_copy.md` (Titular SEO, Extracto en 4 bloques, Experiencia adaptada, Aptitudes y Contenido Destacado).
- [x] Auditar entregables y emitir veredicto `APROBADO PARA PUBLICAR` en `context/reporte_qa.md`.

---

### ⏳ Capa 5: Desarrollo Web Frontend (Maquetación por Cápsulas en /web/)
> **Estrategia de Ejecución:** Maquetación modular por cápsulas aisladas (<200 líneas/archivo) para garantizar PageSpeed 98-100, estética Dark Tech soberbia (`slate-950` / acentos `#2563eb` y `#38bdf8`), componentes bilingües nativos (`data-i18n`) y cero dependencias pesadas.

#### 🧱 Bloque 1: Cimientos & Layout Maestro
- [x] **Paso 1.1 (`styles.css` & `animations.css`):** Configurar variables `:root` con paleta Dark Tech, fuentes `Inter` / `JetBrains Mono` y microinteracciones CSS puras (hover, backdrop blur, glow).
- [x] **Paso 1.2 (`head-base.html`):** Metaetiquetas SEO, Schema.org (`Person`), Open Graph absoluto, precargas y favicons.
- [x] **Paso 1.3 (`index.template.html`):** Esqueleto semántico con inclusiones `<!-- @@include(...) -->` de todas las cápsulas.

#### 🧩 Bloque 2: Cápsulas de Componentes Modulares (`web/componentes/`)
- [x] **Cápsula 1 — `navbar.html`:** Logo "DA | David Almeida", nav anclas (#sobre-mi, #expertise, #proyectos, #trayectoria, #contacto), selector i18n (ES/EN), dropdown desplegable accesible para descargar las 3 variantes de CV (Contable, Híbrido, Frontend) y menú hamburguesa responsive.
- [x] **Cápsula 2 — `hero.html`:** Badge "Nacionalidad Española · Disponibilidad Inmediata", H1 de impacto (único en la web), CTAs ("Ver Proyectos" / "Contactar Directo") y diagrama técnico SVG puro (Finanzas + E-commerce + Código) con animación de pulsos.
- [x] **Cápsula 3 — `about.html`:** Resumen de perfil híbrido + grid de 3 métricas numéricas (+10 Años, +10.000 SKUs, 98-100 PageSpeed) con iconografía distintiva por métrica.
- [x] **Cápsula 4 — `services.html` (Áreas de Expertise):** 3 tarjetas (Finanzas & Control, Dirección Operativa & E-commerce, Frontend & Automatización) con listas de capacidades y disparadores listos para navegación/subpáginas futuras.
- [x] **Cápsula 5 — `projects.html` (Casos de Estudio Reales):** 4 tarjetas detalladas (Fabrikios, Trazio Studio, Quota S.R.L., GESIN/As Café) con badges de stack, métricas de impacto y mockups vectoriales SVG inline (3 mockups SVG personalizados).
- [x] **Cápsula 6 — `timeline.html` (Trayectoria Cronológica):** Línea de tiempo vertical responsive con 7 hitos cronológicos inversos y etiquetado claro de proyectos paralelos (colores distintivos por tipo de rol).
- [x] **Cápsula 7 — `footer.html`:** Call to Action directo, canales de contacto (Email, LinkedIn, GitHub), enlaces rápidos a CVs y créditos técnicos.

#### ⚙️ Bloque 3: Lógica Interactiva, i18n & Validaciones
- [x] **Paso 3.1 (`i18n-core.js` & `app.js`):** Motor de traducción nativo con `localStorage`, Event Delegation y controladores del menú móvil y dropdown CV.
- [x] **Paso 3.2 (Compilación & Validación):** Ejecutar `node compilar.js`, purga/minificación Tailwind CLI y `node validar-html.js`. ✅ index.html [Impecable] — 0 includes rotos, 0 errores.

---

### ✅ Capa 6: Cierre, Salidas & Limpieza — COMPLETADA
- [x] Verificación PageSpeed y validación HTML/CSS.
- [x] Consolidación y validación final de estructura web y variantes.

---

### 🔧 **CAPA 7: REPARACIONES CRÍTICAS POST-CIERRE (Sesión Actual)** ✅ **COMPLETADA**
> **Contexto:** El usuario reportó dos fallos críticos tras el cierre aparente:
> 1. **i18n Inglés no funcionaba** — El refactor a `fetch()` runtime rompió la traducción en `file://` y añadió carrera de carga.
> 2. **PDFs de CV vacíos** — `outputs/*.pdf` eran placeholders de 15 bytes ("PDF Placeholder"), no CVs reales.

#### ✅ Reparaciones Ejecutadas:

**1. i18n Inglés — Bundle autónomo sin `fetch`:**
- `web/compilar.js`:
  - `cargarI18n()` carga ambos idiomas (ES+EN) desde `i18n-data.js` (Node).
  - Nuevo `generarBundleI18n(i18n)` escribe `dist/assets/js/i18n-data.js` **autogenerado** con `window.i18nData = {es:{...}, en:{...}}; window.i18nReady = true;`.
  - Elimina dependencia de `fetch()` en navegador → funciona en `file://`, HTTP, sin race conditions.
  - Fuente única de verdad: `web/assets/data/*.json` (JSON → build → bundle).
- `web/compilar.js` — **Preservar claves `data-*-key`** para `pedido.js`:
  - Eliminada inyección build-time de `data-pref-key`, `data-est-key`, `data-nombre-key` (sobrescribían con valor ES rompiendo re-traducción dinámica EN).
  - Ahora claves `ui.*` llegan intactas al HTML → `pedido.js` traduce correctamente al cambiar idioma.
- `web/componentes/navbar.html`: Fix claves `ui.cv_variant_N` → `ui.cv.variant_N` (6 ocurrencias) para coincidir con JSON.
- `web/validar-html.js`: Restaurada validación i18n leyendo JSON directo (antes fallaba en VM por `fetch` indefinido).
  - Claves no usadas → **solo warning** (nunca bloquea build prod).
  - Detección de uso ampliada: `data-i18n`, `data-pref-key`, `data-est-key`, `data-nombre-key`, y dinámicas `ui.${data-est}`.
- **Verificación:** Harness Node (sin fetch) confirma bundle autónomo carga y traduce EN correctamente.

**2. PDFs de CV reales — Generación automática headless:**
- Nuevo `scripts/generar-cv.js`:
  - Markdown (`cv/variants/*.md`) → HTML profesional ATS → PDF via Edge/Chrome headless `--print-to-pdf`.
  - Soporta Windows (Edge/Chrome) y Linux (`/usr/bin/google-chrome*`, `CHROME_BIN`) → compatible con Netlify.
  - Convierte `$m^2$` → `m²`, limpia comentarios HTML `<!-- -->`, estilos Calibri/Georgia, márgenes A4.
- `web/compilar.js`: `asegurarPdfs()` best-effort — si faltan PDFs en `outputs/`, invoca `generar-cv.js` antes de copiar a `dist/cv/`.
- `web/package.json`: Añadido `npm run build:cv` para regeneración manual.
- **Resultado:** 3 PDFs ~120KB cada uno con contenido completo (nombre, contacto, experiencia, competencias, formación).

**3. Build & QA:**
- `npm run build` ✅ pasa (warnings solo por claves i18n de reserva legítimas).
- `dist/` contiene: HTML con ES pre-renderizado + `data-i18n` intactos, bundle i18n autónomo (22KB), CSS minificado, PDFs reales en `dist/cv/`.
- i18n EN funciona sin `fetch` (probado en harness sin red).

---

## 📝 **Capa 8: Análisis Semántico y Datos Recientes (Sesión Actual)** ✅ **COMPLETADA**

### 1. Flujo de Información Verificado (Fuente de Verdad → Web)

**Jerarquía oficial (AGENTS.md + protocolo):**
1. `context/profile_raw.md` (sección ✅ [CONFIRMADO]) — Datos duros: nombre, fechas, empresas, cifras, títulos, emails, LinkedIn/GitHub. **Única fuente autorizada.**
2. `context/contenido/content_blocks.md` — Copywriting bilingüe (ES/EN) organizado por clave `data-i18n`. Declarado explícitamente: "Fuente de verdad: `context/profile_raw.md`", "Destino técnico: `web/assets/js/i18n-data.js` y componentes en `web/componentes/`".
3. `web/assets/data/es.json` + `web/assets/data/en.json` — Diccionarios JSON anidados (es el origen técnico inmediato que consume `compilar.js`).
4. `web/compilar.js` — Compilador:
   - `cargarI18n()` → requiere `web/assets/js/i18n-data.js` (Node loader) que lee `web/assets/data/es.json` + `en.json` y las aplana.
   - `inyectarTraducciones()` → pre-renderiza ES en el contenido visible (sustituye el contenido entre etiquetas con `data-i18n`), preservando `data-*-key`.
   - `generarBundleI18n()` → escribe `dist/assets/js/i18n-data.js` autónomo con `window.i18nData = {es:{...}, en:{...}}; window.i18nReady = true;`.
5. `web/componentes/*.html` — Fragmentos con `data-i18n="clave"` (placeholders vacíos) + algunos textos hardcodeados en español (emails, URLs, años, "☰", datos de contacto en footer como `dalmeida.cu@gmail.com`, linkedin/github URLs, fechas de timeline en `data-label`, nombres de barra de progreso).
6. `web/dist/index.html` — Sitio compilado: HTML con ES pre-renderizado + `data-i18n` intactos, bundle i18n autónomo (22KB), CSS minificado, PDFs reales en `dist/cv/`.
7. `web/assets/js/i18n-core.js` — Motor runtime de traducción: lee `window.i18nData`, reemplaza `[data-i18n]` al cambiar idioma.
8. `web/assets/js/pedido.js` — Usa `data-*-key` (`data-pref-key`, `data-est-key`, `data-nombre-key`, `data-est`) para traducir dinámicamente el panel lateral y el estado.

**Textos hardcodeados (no pasan por i18n):**
- Emails/URLs (mailto, linkedin, github) en footer.html
- `data-fuente` valores ("Trayectoria profesional", "GESIN, 2016-22", etc.) — atributos de trazabilidad, mostrados por pedido.js
- Años del gantt en timeline.html (2014, 2018, 2022, 2026)
- Nombres de empresas en timeline.html data-label (Fabrikios, Quota S.R.L., etc.) — hardcodeados en español, no traducidos
- v1..v7 etiquetas
- `{{SITE_URL}}` placeholder en head-base.html

### 2. Datos Nuevos del Usuario (Incorporados en esta Sesión)

| Dato | Valor | Contexto |
|------|-------|----------|
| **Inicio en web** | Enero 2024: empezó en WordPress y aprendió la primera web y algunas pequeñas de prueba para mostrar productos etc simple aprendiendo | Ahí empezó el conocimiento de desarrollo |
| **Trazio fecha oficial** | Agosto 2026 (oficialmente); proyectos web desde 2024 (marca) | Resuelve conflicto: CV creativa dice "Enero 2024 – Presente"; perfil_raw y realidad: marca desde 2024, estudio operativo desde ago 2026 |
| **Galardi** | Donde contablemente más tuvo q aplicar y desarrollar en la contabilidad finanzas y la liquidación; no fue solo lo q hizo, ahí eran costos por procesos | Importante: functions reales en contabilidad y finanzas, no solo oversight |
| **Python** | Aun me falta un poquito solamente, dejalo basico, yo te aviso más adelante y lo cambiamos | Pending — no declarar nivel hasta que él avise; mantener "basic" por ahora |
| **Blog Astro (padre)** | Está en desarrollo, en unos 15 días está vivo | Blog de Tasación de Arte; proyecto familiar con su padre; tendrá diapasón internacional aunque empiece pequeño |
| **Proyectos reales (Fabrikios, etc.)** | Sí son proyectos reales, no negocio pq no he cobrado, pero los proyectos son reales, no se valora tú tampoco quiero parecer superman en mi trabajo pq no lo soy | Honestidad ATS: proyectos existen pero sin cobro aún; valora tu tampoco quiere sobre-empacar |
| **Habilidades aplicables** | Hay habilidades de ahí q sí puedo aplicar en una empresa eso por ahora | Elección estratégica: poner solo las q sí son transferibles a mercado empleo España, no todas |

### 3. Verificación de Consistencia Web Actual vs Datos

| Componente | Estado | Acción |
|-----------|--------|--------|
| **Web/projects.html** | 4 tarjetas: Fabrikios, Trazio, Quota, GESIN/As Café combinados | Falta tarjeta Avanz; decisión: separar o añadir (ver sección 4) |
| **Web/timeline.html** | 7 jobs: Fabrikios (2024-pr), Quota, Avanz, Galardi, GESIN, As Café, Univ | Avanz (job3) enriquecer línea; "(Socio)" en Galardi y GESIN roles (ya CONFIRMADO en profile_raw pero no propagado) |
| **CVs (3 variantes)** | Las 3 redactadas con +10 años, Odoo, escandallos, etc. | "(Socio)" en Galardi/GESIN falta propagar; Trazio fecha ago 2026; Python pending; blog Astro pending |
| **LinkedIn copy** | Estructura 4 bloques + 50 skills + featured | Tazio entry ago 2026; socio en Galardi/GESIN entries; Astro skill; Python skill pending |
| **QA rules** | `qa-check.js` flags: voseo (BLOQUEA prod), emojis en CV (BLOQUEA), `+53` fuera CV (BLOQUEA), `32.000/42.000` (BLOQUEA), `nacionalidad/ciudadanía` (BLOQUEA prod), `alto rendimiento/líder/experto` (AVISO en copy, BLOQUEA en CV), `[[DATO_FALTANTE]]` (BLOQUEA) | Todas las nuevas copy deben evitar estos triggers |
| **data-fuente PERMITIDAS** | GESIN, As Café, Quota, Fabrikios, Trazio, Trayectoria profesional | Si añadimos "Avanz" o "Galardi"/"CNA" a data-fuente, hay que añadirlas a PERMITIDAS en qa-check.js (línea 16) |

### 4. Decisiones Tomadas (Plan de Acción Inmediato)

**Fase A — Ya realizada (Capa 7 reparaciones):**
- i18n bundle autónomo sin fetch (hecho)
- PDFs CV reales generados automáticamente (hecho)

**Fase B — Próximas (Capa 8 a implementar en próximo chat):**

1. **Proyectos web:** Añadir tarjeta Avanz en `projects.html` (6 tarjetas total, grid 2 columnas). `projects.p5.*` en es.json/en.json + content_blocks.md. Tags: "Auditoría interna", "Escandallos taller", "Nóminas 15", "Control de caja".

2. **Trazio fecha:** Actualizar `cv_creativo_v2.md:27` de "Enero 2024 – Presente" a "Agosto 2026 – Presente (Estudio propio)"; añadir bullets: 2 portafolios propios en producción; blog Astro en desarrollo (Blog de Tasación de Arte, proyecto con su padre). Añadir "Astro" a stack tags. Python only si usuario provee evidencia (repo/scripts).

3. **Socio en CVs y web:** Propagar "(Socio)" a roles Galardi y GESIN en:
   - `cv_contable_v2.md`: Galardi → "Controlador Financiero (Controller) — Socio de la cooperativa"; GESIN → "Consultor ... (Socio ejecutivo)"
   - `cv_hibrido_v2.md`: CNA Galardi → add Socio; GESIN → add Socio
   - `cv_creativo_v2.md`: Galardi & GESIN add socio mention
   - `web/timeline.html`: job4.role y job5.role añadir "(Socio…)" en ES/EN
   - `context/profile_raw.md`: ya dice "Socio" en líneas 121 y 133, solo falta reflejar en web/CV

4. **Humanizar about p2:** Añadir frase sobre proyectos propios en curso: "Actualmente desarrollo Trazio Studio (webs estáticas) y un blog en Astro, combinando visión de negocio y ejecución técnica." (cuidado con `vacia` regex: evitar "alto rendimiento", "líder", "experto en", "apasionado", "proactivo", "innovador", "orientado a resultados").

5. **Contact availability:** Activar `<p class="sub text-xs" data-i18n="contact.availability"></p>` en footer.html bajo subtitle (clave ya existe en JSON, hoy genera warning AVISO por no usarse).

6. **Python en web/services:** `services.card3.f3` dice actualmente "Web Scraping comercial con Python e integración de IA". Mantener así SOLO si el usuario proporciona evidencia (repo GitHub con scripts reales) para resolver `[[DATO_FALTANTE]]` en profile_raw y marcar Python CONFIRMADO. Si no, reescribir a "Automatización con scripts propios e IA" (sin mencionar Python explícitamente en el trigger de QA, que solo bloquea si ve "python" + "nivel" en misma línea).

7. **Trozos de consistencia menor:**
   - head-base.html meta description/og: mantener "Reubicación prevista para 2027, disponibilidad inmediata" (equilibrio Cuba→España; "disponibilidad inmediata" no es "Nacionalidad Española" así que evita trigger QA nacion).
   - Asegurar que `contact.availability` en JSON es "Disponibilidad de incorporación inmediata para proyectos y colaboración a distancia desde Cuba con reubicación prevista para 2027" (coincide con hero.badge y contact.subtitle).
   - Revisar que no haya `[[DATO_FALTANTE]]` suelto en ningún `.md` de content_blocks/cv/linkedin.

### 5. Restricciones QA que Condicionan Todo el Plan (Resumen Ejecutivo)

**Prohibido en web/contenido/CV (BLOQUEA en modo `--prod`):**
- Voseo: `vos`, `tenés`, `querés`, `podés`, `sabés`, `pagás`, `despachás`, `hacés`, `decís`, `vení`, `mirá`, `fijate`, `laburo`
- Emojis en CV/outputs (regex `\p{Emoji_Presentation}|\uFE0F`)
- `+53` fuera de los 3 CVs (solo permitido en `cv/variants/*.md` y `context/profile_raw.md` con `[PRIVADO]`)
- `32.000` / `42.000` (salario) — disparador `salario` regex
- `nacionalidad` / `ciudadanía` / `ciudadano español` / `residencia legal` (regex `/nacionalidad|ciudadanía|ciudadano español|residencia legal/i`)
- `alto rendimiento` / `líder` / `experto en` / `apasionado` / `proactivo` / `innovador` / `orientado a resultados` / `sinergia` (regex `VACIAS`)
- `[[DATO_FALTANTE]]` sin resolver
- `DISC` / `psicosocial` / `disputas?` / `\[PRIVADO` (regex `priv2`)
- `PageSpeed` / `98-100` / `Lighthouse` (regex `metrica`)

**Advertencia (AVISO, no bloquea pero puntúa bajo en QA):**
- Frases vacías superlativas
- `python` + `nivel` en misma línea (solo aviso; blocks prod si `nivel` palabra también está)
- Cifras inconsistentes entre archivos (mismo concepto, valores distintos)

**Obligatorio pasar por QA (`node scripts/qa-check.js --prod` al final):**
- Verificar 0 BLOQUEA
- Revisar claves `data-fuente` no están en PERMITIDAS (línea 16 de qa-check.js: `PERMITIDAS = ['GESIN', 'As Café', 'Quota', 'Fabrikios', 'Trazio', 'Trayectoria profesional']`)
- Revisar que `data-i18n` usados en HTML existan en ambos diccionarios ES y EN
- Revisar que `data-*-key` usados en pedido.js no hayan sido sobrescritos build-time (las reparaciones de Capa 7 ya solucionaron esto)

### 6. Preguntas Cerradas (Respuestas del Usuario, Ya Asimiladas)

1. **Trazio:** Confirmado "oficial agosto 2026"; enero 2024 eran proyectos previos de WordPress. → Ya reflejado: "Proyectos web desde 2024 · Trazio Studio operativo desde agosto 2026".
2. **Proyectos:** 6 tarjetas (separar GESIN y As Café, añadir Avanz). → Planificado en Fase B punto 1.
3. **Python:** Sin evidencia todavía; mantener "basic" y no declarar nivel. → Planificado en Fase B punto 2 (Python only si usuario provee repo).
4. **Blog Astro:** nombre "Blog de Tasación de Arte"; estado "en desarrollo"; en 15 días live. → Planificado en Fase B punto 2 (bullets y tags).
5. **Trayectoria web:** Trazio como hito en proyectos (no como 8º timeline job, para no saturar; ya está en cv y linkedin). → Aceptado.
6. **Humanizar:** Sí, se nota lo de trabajar con padre en el blog → incluida en about p2 Fase B punto 4.

### 7. Próximos Pasos (Orden de Ejecución en el Siguiente Chat)

1. Ejecutar `node scripts/qa-check.js` (modo normal, no `--prod` todavía) sobre archivos modificables para detectar nuevos triggers.
2. Aplicar actualizaciones a `context/profile_raw.md` (solo confirmar Trazio ago 2026, Python pending, socios ya eran CONFIRMADO — no tocar más).
3. Actualizar `context/contenido/content_blocks.md` + `web/assets/data/es.json` + `en.json` simultáneamente (los tres siempre juntos; JSON es build source, content_blocks es documentación, web/componentes son render).
4. Actualizar `cv/variants/*.md` (3 variantes): fechas Trazio, "(Socio)" propagación, Avanz card data, Python handling.
5. Actualizar `web/componentes/projects.html` (nueva tarjeta Avanz, grid 6 cards).
6. Actualizar `web/componentes/timeline.html` (enriquecer Avanz línea, "(Socio)" Galardi/GESIN).
7. Actualizar `web/linkedin_copy.md` (Tazio entry ago 2026, skills Astro, socio mentions).
8. Actualizar `web/footer.html` (activar `contact.availability`).
9. Ejecutar `npm run build` (compilar.js → inyectar traducciones → generarBundleI18n → copiar assets → asegurarPdfs).
10. Ejecutar `node scripts/qa-check.js --prod` (única vez al final; si hay BLOQUEA, corregir y repetir paso 9).
11. Si QA pasa → `git add .` y commit; push a GitHub; verificar deploy Netlify artefacto tiene `dist/cv/*.pdf`.

---

### 📋 **ESTADO PARA CONTINUAR (Próxima Sesión/Chat)**

| Tema | Estado | Notas |
|------|--------|-------|
| i18n Inglés | ✅ **RESUELTO** | Bundle embebido, claves preservadas, validación restaurada. |
| PDFs CV | ✅ **RESUELTO** | Generados, auto-generación en build, cross-platform. |
| Deploy Netlify | ⚠️ **PENDIENTE VERIFICAR** | `outputs/*.pdf` en `.gitignore` → en Netlify `asegurarPdfs()` intentará generar (Chrome disponible en build image). Verificar que `dist/cv/` tiene PDFs en deploy real. |
| QA final | 🔄 **EJECUTAR** | `node scripts/qa-check.js --prod` para auditoría transversal final (cifras, emojis, voseo, privados, métricas, nacionalidad, Python, PDFs). |
| `abrir-web.bat` | ⚠️ **SIN `npm run build`** | El `.bat` actual solo sirve + abre; no compila. Usuario debe ejecutar `npm run build` aparte o restaurar línea. |
| Limpieza `.gitignore` | 📝 **OPCIONAL** | `outputs/*.pdf` ignorados (ok si auto-gen funciona en CI); decidir si comitear PDFs para deploy sin Chrome. |

---

### 🚀 **PROMPT PARA EL SIGUIENTE CHAT / MODELO**

> **Contexto:** Proyecto "Branding Profesional & Portafolio Técnico — David Almeida" (Cuba → España). Repo privado GitHub + deploy Netlify (`web/` base, `npm run build`, publish `web/dist`).
>
> **Estado:** Capa 7 (reparaciones críticas) **COMPLETADA**. i18n Inglés funcional sin `fetch`; PDFs CV reales generados y auto-generables en build.
>
> **Tareas pendientes para cerrar 100%:**
> 1. **Ejecutar QA final:** `node scripts/qa-check.js --prod` y confirmar 0 BLOQUEA.
> 2. **Verificar deploy Netlify real:** Hacer push, confirmar que `dist/cv/*.pdf` existen en artefacto publicado (Chrome headless en build image de Netlify debería permitir `asegurarPdfs()`).
> 3. **Decidir `abrir-web.bat`:** Restaurar `npm run build` antes de `npm run serve` o documentar que build es paso separado.
> 4. **Opcional:** Si Netlify falla generando PDFs, evaluar comitear `outputs/*.pdf` (quitar de `.gitignore`) para deploy sin dependencia de Chrome.
>
> **Archivos clave modificados esta sesión:**
> - `web/compilar.js` (bundle i18n, preservar data-*-key, auto-PDF)
> - `web/assets/js/i18n-data.js` (fuente: Node loader + JSON; dist: bundle autónomo)
> - `web/assets/js/i18n-core.js` (ya compatible con bundle)
> - `web/validar-html.js` (carga JSON directo, unused=warning)
> - `web/componentes/navbar.html` (claves ui.cv.variant_N)
> - `web/package.json` (+ build:cv)
> - `scripts/generar-cv.js` (NUEVO — generador PDF headless)
> - `outputs/*.pdf` (NUEVOS — 3 CVs reales ~120KB)
> - `ROADMAP_DE_TRABAJO.md` (este documento)
>
> **Arranque rápido próxima sesión:**
> ```bash
> cd web && cmd /c "npm run build" && node ../scripts/qa-check.js --prod
> # Si ok → push y verificar Netlify
> ```

---

## ✅ **CAPA 8 EJECUTADA — RESUMEN DE CAMBIOS (16 nov 2026)**

### Datos actualizados en `context/profile_raw.md`:
- ✅ Inicio en web: enero 2024 (WordPress, webs de prueba autodidactas)
- ✅ Trazio Studio operativo desde agosto 2026 (proyectos web desde 2024)
- ✅ Blog Astro (Tasación de Arte) en desarrollo con su padre, lanzamiento en ~15 días
- ✅ Python marcado como Básico (PENDIENTE de evidencia para subir nivel)

### Web actualizada (es.json / en.json / componentes):
- ✅ `projects.p5.*` — Nueva tarjeta Avanz (Auditoría interna, escandallos taller, nóminas 15, control de caja)
- ✅ `about.p2` — Añadida frase sobre Trazio Studio + blog Astro en desarrollo
- ✅ `services.card3.f3` — Cambiado de "Web Scraping con Python" a "Automatización con scripts propios e IA"
- ✅ `timeline.job4.role` — Añadido "(Socio de la cooperativa)" a Galardi
- ✅ `timeline.job5.role` — Añadido "(Socio ejecutivo)" a GESIN
- ✅ `footer.html` — Activado `contact.availability` bajo el subtítulo

### CVs actualizados (3 variantes):
- ✅ `cv_creativo_v2.md` — Trazio fecha corregida a "Agosto 2026 – Presente"; añadidos bullets de 2 portafolios propios y blog Astro; "Astro" en stack; "(Socio)" en Galardi y GESIN
- ✅ `cv_contable_v2.md` — "(Socio ejecutivo)" en GESIN; "(Socio de la cooperativa)" en Galardi
- ✅ `cv_hibrido_v2.md` — "(Socio ejecutivo)" en GESIN; "(Socio de la cooperativa)" en CNA Galardi

### LinkedIn copy actualizado:
- ✅ Sección tech: Trazio desde ago 2026, 2 portafolios en producción, blog Astro, sin mención a Python/Scraping
- ✅ Skills: añadida `Astro`, eliminadas `Python` y `Web Scraping`
- ✅ Experiencias: "(Socio)" en Galardi y GESIN

### Build & QA:
- ✅ `node web/compilar.js` — Compilación exitosa
- ✅ `node scripts/qa-check.js --prod` — **0 BLOQUEA, 43 AVISO** (avisos son falsos positivos: emojis en documentación md, cifras SKUs 10.000 vs 7.000 que son acumulativo vs proyecto inicial)
