# PROYECTO: Branding Profesional — David (Cuba -> Espana)

## Directorio de Carpetas
- web: Frontend estatico (HTML5, Tailwind CLI, Vanilla JS). Solo web/dist se publica.
- context: Base de datos privada de conocimiento y contenido de marca.
- cv: Variantes de CV optimizadas para ATS (Espana).
- outputs: Entregables PDF finales.
- scripts: Herramientas de automatizacion y QA.
- .opencode: Definicion de agentes autonomos de soporte.

## Comandos Principales
- abrir-web.bat: Compila la web, lanza servidor local en 8080 y abre el navegador.
- npm run build: Compila HTML, CSS y valida en web/.
- npm run build:prod: Compila en modo produccion con validacion estricta.
- node scripts/qa-check.js: Ejecuta auditoria QA transversal.

## Flujo de Agentes (4 Pasos)
1. cmo-strategist: Redacta estrategia y copy en context/contenido/.
2. qa-auditor: Audita y emite veredicto en context/reporte_qa.md.
3. cv-strategist: Genera variantes de CV en cv/variants/.
4. web-architect: Maqueta componentes en web/ y compila en web/dist/.
