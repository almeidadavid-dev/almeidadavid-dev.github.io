# 📦 BLOQUES DE COPYWRITING WEB — PORTAFOLIO DAVID ALMEIDA
> **Estado:** Borrador de Copywriting (Capa 4)  
> **Fuente de verdad:** `context/profile_raw.md` (Sección ✅ [CONFIRMADO])  
> **Estrategia y Narrativa:** `context/brand_briefing.md`  
> **Destino técnico:** `web/assets/js/i18n-data.js` y componentes en `web/componentes/`  

---

## 📑 MAPPING DE CLAVES i18n Y CONTENIDOS

---

### 1. CABECERA & NAVEGACIÓN (`NAV`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `brand.name` | David Almeida | David Almeida |
| `brand.role` | Controller, Operaciones & Frontend | Controller, Operations & Frontend |
| `nav.about` | Sobre Mí | About |
| `nav.services` | Áreas de Expertise | Expertise |
| `nav.projects` | Proyectos | Projects |
| `nav.timeline` | Trayectoria | Experience |
| `nav.contact` | Contacto | Contact |
| `btn.cv` | Descargar CV | Download CV |
| `btn.contact` | Contactar | Contact |

---

### 2. SECCIÓN HERO (`HERO`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `hero.eyebrow` | Finanzas Operativas & Desarrollo Frontend | Operational Finance & Frontend Development |
| `hero.title` | El puente entre el control financiero y el código | The bridge between financial control and code |
| `hero.description` | Licenciado en Contabilidad y Finanzas con +10 años de experiencia uniendo dirección contable, optimización de costes (pricing/escandallos), gestión de e-commerce y desarrollo web estático orientado al ROI. | Bachelor in Accounting & Finance with 10+ years combining accounting direction, cost optimization (pricing/recipe costing), e-commerce operations, and ROI-driven static web development. |
| `hero.cta.primary` | Ver Proyectos | View Projects |
| `hero.cta.secondary` | Contactar Directo | Direct Contact |
| `hero.badge` | Reubicación prevista para 2027 | Relocation Planned for 2027 | <!-- TODO-CIUDADANIA: reemplazar con literal cuando llegue el trámite -->

---

### 3. SECCIÓN SOBRE MÍ (`ABOUT`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `about.eyebrow` | Perfil Híbrido & Resiliencia Operativa | Hybrid Profile & Operational Resilience |
| `about.title` | Visión Estratégica, Control Numérico y Ejecución Técnica | Strategic Vision, Numerical Control, and Technical Execution |
| `about.p1` | No solo construyo sitios web ultrarrápidos; entiendo de primera mano si un modelo de negocio o un e-commerce es financieramente sostenible. Mi formación como Licenciado en Contabilidad y Finanzas (Univ. de La Habana, 2014) se combina con más de una década auditando balances, parametrizando ERPs (Odoo) y optimizando márgenes mediante escandallos técnicos. | I don't just build lightning-fast websites; I understand firsthand whether a business model or e-commerce is financially sustainable. My background in Accounting and Finance (Univ. of Havana, 2014) pairs with over a decade auditing balance sheets, configuring ERPs (Odoo), and optimizing margins through technical recipe costing. |
| `about.p2` | Acostumbrado a operar en entornos de alta complejidad y recursos limitados, aporto a cualquier Pyme o agencia europea una mentalidad data-driven, rigor ético, capacidad para auditar inventarios masivos (+10.000 SKUs) y la habilidad de programar soluciones web estáticas sin dependencias pesadas ni costes superfluos. Actualmente desarrollo Trazio Studio (webs estáticas en producción) y dirijo el desarrollo técnico y la gestión editorial del Blog Almeida Arte (Astro 5 + content collections), un proyecto conjunto con mi padre — tasador de arte con más de 40 años de experiencia — donde gestiono la publicación, el calendario de contenidos y la estrategia digital completa. | Accustomed to operating in complex, resource-constrained environments, I bring a data-driven mindset, ethical rigor, the ability to audit massive inventories (10,000+ SKUs), and the skill to build static web solutions without heavy dependencies or superfluous costs to European SMBs. I am currently developing Trazio Studio (static websites in production) and directing the technical development and editorial management of Blog Almeida Arte (Astro 5 + content collections), a joint project with my father — an art appraiser with 40+ years of experience — where I manage publishing, the content calendar and the full digital strategy. |
| `about.stat1.num` | +10 | 10+ |
| `about.stat1.label` | Años de Experiencia Acumulada | Years of Cumulative Experience |
| `about.stat2.num` | +10.000 | 10,000+ |
| `about.stat2.label` | SKUs Auditados en Inventarios | SKUs Audited in Inventories |
| `about.stat3.num` | +12 | 12 |
| `about.stat3.label` | Proyectos B2B (GESIN) | B2B Projects (GESIN) |

---

### 4. ÁREAS DE EXPERTISE (`SERVICES`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `services.eyebrow` | Competencias Clave | Core Competencies |
| `services.title` | Tres Capas de Valor para Tu Empresa | Three Layers of Value for Your Business |
| `services.card1.title` | Finanzas Operativas & Control de Gestión | Operational Finance & Management Control |
| `services.card1.desc` | Dirección contable integral, saneamiento de balances, gestión de tesorería (cash flow), liquidación corporativa y prevención de contingencias fiscales. | Comprehensive accounting direction, balance sheet cleanup, cash flow management, corporate liquidation, and tax compliance. |
| `services.card1.f1` | Fichas de coste y escandallos multinivel (+50 referencias) | Multi-level recipe costing & cost sheets (50+ references) |
| `services.card1.f2` | Parametrización Odoo ERP (Contabilidad, RRHH, Almacén) | Odoo ERP configuration (Accounting, HR, Warehouse) |
| `services.card1.f3` | Reorganización de costes por hora/máquina y pricing | Machine/hour cost restructuring & pricing strategy |
| `services.card2.title` | Dirección Operativa & E-commerce | Operations Management & E-commerce |
| `services.card2.desc` | Gestión end-to-end de negocios digitales y manufactura ligera: inventarios masivos, logística de pedidos, proveedores internacionales y preprensa. | End-to-end management of digital businesses & light manufacturing: massive inventories, order fulfillment, suppliers, and prepress. |
| `services.card2.f1` | Gestión de catálogo e-commerce en WooCommerce (WordPress) | E-commerce catalog management on WooCommerce (WordPress) |
| `services.card2.f2` | Auditoría de stock masivo y régimen de consignación | Massive stock auditing & international consignment control |
| `services.card2.f3` | Diseño vectorial de producción (CorelDRAW) y troquelado | Vectorial production design (CorelDRAW) & die-cutting |
| `services.card3.title` | Desarrollo Frontend & Automatización | Frontend Development & Automation |
| `services.card3.desc` | Maquetación web optimizada al máximo en HTML5 semántico, Tailwind CSS y JavaScript puro, libre de mantenimiento complejo. | Maximally optimized web development using semantic HTML5, Tailwind CSS, and Vanilla JS, maintenance-free. |
| `services.card3.f1` | Arquitectura de webs estáticas con motores Node.js custom | Static web architecture with custom Node.js build engines |
| `services.card3.f2` | Motores i18n nativos e interfaces adaptadas a 3G/4G | Native i18n engines & 3G/4G optimized interfaces |
| `services.card3.f3` | Automatización con scripts propios e integración de IA | Automation with custom scripts & AI integration |
| `services.card3.f4` | Gestión editorial de contenidos (calendario, publicación, email marketing) | Editorial content management (calendar, publishing, email marketing) |

---

### 5. PROYECTOS DESTACADOS (`PROJECTS`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `projects.eyebrow` | Portafolio Seleccionado | Selected Portfolio |
| `projects.title` | Casos Reales: De los Números al Código | Real Cases: From Numbers to Code |
| `projects.p1.title` | Fabrikios — Producciones Gráficas | Fabrikios — Graphic Production |
| `projects.p1.role` | Co-Fundador & E-commerce Operations Manager | Co-Founder & E-commerce Operations Manager |
| `projects.p1.desc` | Micro-pyme de papelería personalizada y producción gráfica B2B/B2C. Gestión integral de operaciones, backend WooCommerce (WordPress) con plugin propio de snippets PHP/CSS, SEO on-page y captación orgánica multicanal (2.000-4.000 interacciones/mes). Despacho de 50-60 pedidos/mes en temporada alta canalizados mediante atención personalizada (WhatsApp/redes) por limitaciones de infraestructura bancaria local. | Personalized stationery & B2B/B2C graphic shop. End-to-end operations, WooCommerce backend with custom PHP/CSS snippet plugin, on-page SEO, and organic reach (2,000-4,000 interactions/month). Dispatching 50-60 peak orders/month handled via direct messaging due to local banking constraints. |
| `projects.p1.tag1` | WooCommerce | WooCommerce |
| `projects.p1.tag2` | Escandallos & Pricing | Recipe Costing & Pricing |
| `projects.p1.tag3` | SEO / AIDA | On-Page SEO / AIDA |
| `projects.p1.tag4` | CorelDRAW Preprensa | CorelDRAW Prepress |
| `projects.p2.title` | Trazio Studio — Desarrollo Web Estático | Trazio Studio — Static Web Development |
| `projects.p2.role` | Lead Web Architect & Creador | Lead Web Architect & Creator |
| `projects.p2.desc` | Estudio de desarrollo web enfocado en el máximo rendimiento. Implementación de arquitectura estática basada en HTML5 semántico, Tailwind CSS CLI, Vanilla JS y script Node.js custom (`compilar.js`) para inyección modular de componentes, motor i18n bilingüe nativo sin librerías externas y cero coste de servidor. | Web development study focused on peak performance. Implementation of static architecture using semantic HTML5, Tailwind CSS CLI, Vanilla JS, and a custom Node.js script (`compilar.js`) for modular component injection, native bilingual i18n, and zero hosting overhead. |
| `projects.p2.tag1` | HTML5 / Tailwind CLI | HTML5 / Tailwind CLI |
| `projects.p2.tag2` | Vanilla JS (ES6+) | Vanilla JS (ES6+) |
| `projects.p2.tag3` | Node.js Compilador | Node.js Compiler |
| `projects.p2.tag4` | Arquitectura Estática | Static Architecture |
| `projects.p3.title` | Quota S.R.L. — Parametrización Odoo ERP | Quota S.R.L. — Odoo ERP Implementation |
| `projects.p3.role` | Director Financiero y de Operaciones | Financial & Operations Director |
| `projects.p3.desc` | Configuración e implantación completa de Odoo ERP para Pyme de 12 a 14 colaboradores: módulos de Contabilidad, Almacén, Consignaciones Internacionales, RRHH y Cajas. Creación de puentes de integración entre exportaciones Odoo y modelos dinámicos en Excel para la emisión de Estados Financieros oficiales ante organismos tributarios. | Full Odoo ERP setup and implementation for a 12-14 employee SMB: Accounting, Warehouse, International Consignment, HR, and Cash modules. Built automated bridges between Odoo exports and dynamic Excel models for official Financial Statement filings. |
| `projects.p3.tag1` | Odoo ERP | Odoo ERP |
| `projects.p3.tag2` | Tesorería / Cash Flow | Treasury / Cash Flow |
| `projects.p3.tag3` | Fichas de Importación | Import Cost Sheets |
| `projects.p3.tag4` | Modelos Excel | Excel Financial Models |
| `projects.p4.title` | GESIN — 5+ Años como Socio en Auditoría y Balances | GESIN — 5+ Years as Partner in Auditing & Balance Sheets |
| `projects.p4.role` | Consultor Contable, Financiero y de Inventarios (Socio) | Accounting, Financial & Inventory Consultant (Partner) |
| `projects.p4.desc` | Más de 5 años y medio como socio en cooperativa de servicios B2B. Inicio con inventarios físicos masivos (+10.000 SKUs acumulados, +7.000 en proyecto inicial de suministros hospitalarios), evolucionando a depuración de cuentas, saldos y balances, modelos relacionales en Excel e informes financieros para revisión de impuestos ante organismos fiscales. Ejecución de +12 proyectos B2B para corporaciones y empresas públicas. | Over 5.5 years as partner in a B2B services cooperative. Started with massive physical inventories (10,000+ accumulated SKUs, 7,000 in initial hospital supply project), evolving into account, balance and ledger cleanup, relational Excel models, and financial reports for tax review before fiscal authorities. Executed 12+ B2B projects for corporations and public companies. |
| `projects.p4.tag1` | +10.000 SKUs | 10,000+ SKUs |
| `projects.p4.tag2` | Depuración de balances | Balance Sheet Cleanup |
| `projects.p4.tag3` | Informes fiscales | Tax Reports |
| `projects.p4.tag4` | +12 proyectos B2B | 12+ B2B Projects |
| `projects.p5.title` | As Café & Avanz — Costes, Nóminas y Control de Caja | As Café & Avanz — Costing, Payroll & Cash Control |
| `projects.p5.role` | Analista de Costes y Contable Principal | Cost Analyst & Lead Accountant |
| `projects.p5.desc` | Diseño del sistema de costes con +50 escandallos técnicos y ERP Axispos en restaurante gourmet (As Café). En taller de artes gráficas (Avanz): reconstrucción de registros contables, escandallos por hora/máquina, control de caja fuerte y liquidación de nóminas para 15 trabajadores. Experiencias operativas de menor calado pero con aplicación directa de control de costes y tesorería. | Cost system design with 50+ technical recipe costings and Axispos ERP in a gourmet restaurant (As Café). At a graphic arts workshop (Avanz): accounting records reconstruction, machine/hour cost sheets, cash vault control, and payroll settlement for 15 workers. Lower-profile operational experiences but with direct application of cost control and treasury management. |
| `projects.p5.tag1` | Escandallos +50 | 50+ Recipe Costings |
| `projects.p5.tag2` | Nóminas 15 | Payroll 15 |
| `projects.p5.tag3` | Control de caja | Cash Control |
| `projects.p5.tag4` | Axispos ERP | Axispos ERP |
| `projects.p6.title` | Blog Almeida Arte — Editorial Técnico | Blog Almeida Arte — Technical Publishing |
| `projects.p6.role` | Arquitecto Técnico & Gestor de Contenidos | Technical Architect & Content Manager |
| `projects.p6.desc` | Proyecto editorial profesional conjunto con tasador de arte de 40+ años, publicado en blog.almeidaarte.com. Desarrollado en Astro 5 con content collections tipadas (TypeScript), taxonomía avanzada (5 secciones, 40+ artículos con pipeline de estados) y gestión operativa completa: calendario editorial, publicación, email marketing y edición multimedia asistida por IA. RSS/sitemap automático. | Professional publishing project with a 40+ year veteran art appraiser, live at blog.almeidaarte.com. Built on Astro 5 with typed content collections (TypeScript), advanced taxonomy (5 sections, 40+ articles with state pipeline) and full operational management: editorial calendar, publishing, email marketing and AI-assisted multimedia editing. Automatic RSS/sitemap. |
| `projects.p6.tag1` | Astro 5 | Astro 5 |
| `projects.p6.tag2` | Content Collections | Content Collections |
| `projects.p6.tag3` | TypeScript | TypeScript |
| `projects.p6.tag4` | Gestión Editorial | Content Operations |

---

### 6. LÍNEA DE TIEMPO Y EXPERIENCIA (`TIMELINE`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `timeline.eyebrow` | Historial Profesional | Career History |
| `timeline.title` | +10 Años de Experiencia Continuada | 10+ Years of Continuous Experience |
| `timeline.job1.date` | Abr 2024 – Presente | Apr 2024 – Present |
| `timeline.job1.role` | Co-Fundador & E-commerce Operations Manager | Co-Founder & E-commerce Operations Manager |
| `timeline.job1.company` | Fabrikios — Producciones Gráficas | Fabrikios — Graphic Production |
| `timeline.job1.desc` | Dirección operativa, optimización de catálogo, control de costes unitarios, diseño vectorial en CorelDRAW y administración técnica de tienda online en WooCommerce. | Operational management, catalog optimization, unit cost control, vector design in CorelDRAW, and technical setup of WooCommerce online store. |
| `timeline.job2.date` | Ene 2022 – May 2024 | Jan 2022 – May 2024 |
| `timeline.job2.role` | Director Financiero y de Operaciones (Socio Fundador) | Financial & Operations Director (Co-Founder) |
| `timeline.job2.company` | Quota S.R.L. | Quota S.R.L. |
| `timeline.job2.desc` | Liderazgo contable y administrativo para 12-14 colaboradores. Parametrización integral de Odoo ERP, diseño de fichas de coste de importación y gestión de tesorería. | Accounting and administrative leadership for 12-14 employees. Full Odoo ERP setup, import cost sheet design, and treasury management. |
| `timeline.job3.date` | May 2022 – Nov 2023 | May 2022 – Nov 2023 |
| `timeline.job3.role` | Contable Principal y Gestor de Nóminas (Proyecto paralelo) | Lead Accountant & Payroll Manager (Parallel project) |
| `timeline.job3.company` | Grupo Creativo Avanz | Avanz Creative Group |
| `timeline.job3.desc` | Auditoría contable, reconstrucción de registros históricos en Excel, reestructuración de pricing por hora/máquina y gestión de nóminas para 15 trabajadores. | Accounting audit, historical record reconstruction in Excel, machine/hour pricing restructuring, and payroll management for 15 workers. |
| `timeline.job4.date` | Oct 2021 – Abr 2024 | Oct 2021 – Apr 2024 |
| `timeline.job4.role` | Controlador Financiero / Controller (Socio de la cooperativa) | Financial Controller (Cooperative Partner) |
| `timeline.job4.company` | CNA Cooperativa J.M. Galardi | J.M. Galardi Construction Cooperative |
| `timeline.job4.desc` | Contador Financiero de la cooperativa: llevanza integral de contabilidad, tesorería, costes por procesos/proyecto y nómina. Diseño y ejecución del procedimiento completo de liquidación, disolución y cierre legal ante administración tributaria, con modelo de reparto patrimonial notariado y tasación de activos fijos. | Financial Accountant of the cooperative: full accounting, treasury, process/project costing, and payroll management. Design and execution of the complete liquidation, dissolution and legal closure procedure before tax authorities, with notarized equity distribution model and fixed asset valuation. |
| `timeline.job5.date` | Ago 2016 – Ene 2022 | Aug 2016 – Jan 2022 |
| `timeline.job5.role` | Consultor Contable, Financiero y de Inventarios (Socio) | Accounting, Financial & Inventory Consultant (Partner) |
| `timeline.job5.company` | GESIN — Gestión de Servicios Integrales | GESIN — Integrated Services Management |
| `timeline.job5.desc` | Auditoría de inventarios masivos (+10.000 SKUs acumulados), saneamiento de balances de submayores, modelos relacionales en Excel y regularización fiscal de mermas. | Audit of massive inventories (10,000+ accumulated SKUs), subledger balance cleanup, relational Excel models, and loss tax regularization. |
| `timeline.job6.date` | Abr 2019 – Ago 2019 | Apr 2019 – Aug 2019 |
| `timeline.job6.role` | Analista Operativo de Costes e Inventarios (Proyecto puntual) | Cost & Inventory Analyst (Specific project) |
| `timeline.job6.company` | Restaurante As Café | As Café Restaurant |
| `timeline.job6.desc` | Diseño del sistema de costes, confección de +50 escandallos técnicos (gastronomía/coctelería), parametrización de ERP Axispos y protocolos de control de stock. | Cost system design, 50+ technical recipe costings (food/cocktails), Axispos ERP configuration, and stock control protocols. |
| `timeline.job7.date` | Sep 2014 – Jul 2016 | Sep 2014 – Jul 2016 |
| `timeline.job7.role` | Especialista de Finanzas Públicas | Public Finance Specialist |
| `timeline.job7.company` | Universidad de La Habana — Dirección de Economía | University of Havana — Economy Directorate |
| `timeline.job7.desc` | Fiscalización presupuestaria, control de tesorería y supervisión de inventarios de dependencias universitarias. | Budget inspection, treasury control, and inventory supervision across university faculties. |

---

### 7. PIE DE PÁGINA & CONTACTO (`CONTACT` / `FOOTER`)

| Clave `data-i18n` | Texto en Español (ES) | Text in English (EN) |
| :--- | :--- | :--- |
| `contact.eyebrow` | ¿Hablamos de Números y Código? | Let's Talk Numbers and Code |
| `contact.title` | Listo para Aportar Solvencia a Tu Proyecto | Ready to Bring Solvency to Your Project |
| `contact.subtitle` | Reubicación prevista para 2027, busco incorporarme a PYMEs o agencias que valoren la precisión, el control de costes y la eficiencia tecnológica. | Holding relocation planned for 2027, I am seeking to join SMBs or agencies that value precision, cost control, and tech efficiency. | <!-- TODO-CIUDADANIA: reemplazar con literal cuando llegue el trámite -->
| `contact.availability` | Disponibilidad de incorporación inmediata para proyectos y colaboración a distancia desde Cuba con reubicación prevista para 2027. | Availability for immediate joining on projects and remote collaboration from Cuba with relocation planned for 2027. |
| `contact.email.label` | Correo Profesional | Professional Email |
| `contact.phone.label` | Teléfono Directo | Direct Phone |
| `contact.location.label` | Ubicación / Traslado | Location / Relocation |
| `contact.location.value` | La Habana, Cuba ➔ Destino Europa (~2027) | Havana, Cuba ➔ Europe Destination (~2027) |
| `contact.github.label` | Perfil GitHub | GitHub Profile |
| `contact.linkedin.label` | Perfil LinkedIn | LinkedIn Profile |
| `footer.rights` | © 2026 David Almeida Fernández. Todos los derechos reservados. | © 2026 David Almeida Fernández. All rights reserved. |

---

## 🔒 VERIFICACIÓN DE REGLAS DE QA
- ✅ **Cero invención:** Cada cifra (+10 años, +10.000 SKUs, +50 escandallos, 12-14 colaboradores) proviene directamente de `context/profile_raw.md`.
- ✅ **Cero superlativos vacíos:** Se han eliminado términos inflados ("experto mundial", "líder imbatible"); los logros se expresan con métricas reales y funciones técnicas.
- ✅ **Alineación con la arquitectura técnica:** Todas las claves coinciden con la convención i18n requerida por `web/assets/js/i18n-data.js`.
