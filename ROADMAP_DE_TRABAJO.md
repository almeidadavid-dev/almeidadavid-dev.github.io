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
