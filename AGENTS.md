# GUÍA Y PROTOCOLO DE AGENTES DEL PROYECTO (AGENTS.md)

Propósito: Definición unificada de roles, reglas globales y directrices de comunicación para la IA y los agentes de trabajo dentro de este espacio de trabajo (David Almeida — Branding Profesional Cuba → España).

## Contexto de Usuario
- Nombre: David Almeida Fernández.
- Destino profesional: España (~2027), mercado laboral europeo (PYMEs digitales, empresas B2B, agencias).
- Perfil Profesional: Profesional híbrido con usa la cifra vigente en context/profile_raw.md (sección CONFIRMADO); si no existe, [[DATO_FALTANTE]] de experiencia real combinando Gestión Contable-Financiera, Dirección Operativa, E-commerce y Desarrollo Web Frontend.

## Idioma y Tono
- Español neutro profesional. Usar siempre tratamiento de "tú". Queda estrictamente prohibido el uso de argentinismos o modismos rioplatenses ("tenés", "pagás", "despachás", "laburo").
- Tono: Profesional, técnico, directo, estructurado y orientado a la rentabilidad/ROI.
- Terminología laboral en España: nóminas, tesorería, escandallos, fichas de coste, cash flow, balances, Pyme, autónomo, IRPF/IVA, ERP.
- Fuerza narrativa sin inflar: Resaltar la resiliencia operativa y la capacidad de construir sistemas sin inventar métricas ni títulos falsos.

## Protocolo entre Agentes
1. Fuente de Verdad Confirmada: cmo-strategist y cv-strategist solo pueden generar contenido definitivo a partir de las secciones marcadas CONFIRMADO en context/profile_raw.md. Las secciones FRAMING son propuestas editoriales/interpretativas de agentes y nunca deben redactarse ni citarse como un hecho histórico verificado.
2. Datos Faltantes: Cualquier cifra, dato o fecha que no exista en la sección CONFIRMADO debe marcarse con [[DATO_FALTANTE: descripción breve]], según el PROTOCOLO DE DATOS FALTANTES de esta misma guía. Prohibido estimar, redondear o inferir.
3. Control de Calidad (Quality Gate): Ningún documento puede copiarse a outputs/ ni a web/ compilado sin pasar primero por qa-auditor. David invoca a qa-auditor explícitamente indicando la ruta del archivo. Ningún agente lo lanza.
4. Ciclo de Corrección: Si el veredicto es BLOQUEADO — corregir N puntos, el agente productor original corrige exactamente los puntos señalados y se re-ejecuta qa-auditor. Este ciclo se repite tantas veces como sea necesario hasta obtener el veredicto APROBADO PARA PUBLICAR. No se avanza a la siguiente etapa del flujo mientras el veredicto esté pendiente o bloqueado.
5. Cadena de Aprobación para la Web: web-architect nunca debe maquetar contenido directamente desde context/contenido/content_blocks.md en bruto. Solo puede tomar copy que ya cuente con el veredicto APROBADO PARA PUBLICAR de qa-auditor registrado en context/reporte_qa.md.
6. Transferencia de Artefactos (flujo completo):
   - cmo-strategist redacta la estrategia narrativa y el copy en context/brand_briefing.md y context/contenido/content_blocks.md (borrador), basándose únicamente en hechos CONFIRMADO.
   - qa-auditor audita el borrador y emite veredicto en context/reporte_qa.md.
   - cv-strategist utiliza la narrativa ya aprobada para estructurar el contenido en cv/variants/, y ese resultado vuelve a pasar por qa-auditor antes de llegar a outputs/.
   - web-architect toma el copy ya aprobado por qa-auditor y lo traduce a maquetación limpia en HTML/Tailwind; el resultado compilado también requiere veredicto APROBADO PARA PUBLICAR antes de considerarse listo para web/.

## Protocolo de Datos Faltantes
1. Marcador Obligatorio: Cualquier agente que necesite una cifra, dato o fecha que no exista en context/profile_raw.md debe insertar el marcador exacto [[DATO_FALTANTE: descripción breve]] en el documento que está redactando — nunca debe estimarlo, redondearlo ni inferirlo.
2. Regla de Bloqueo: Ningún documento con un [[DATO_FALTANTE]] sin resolver puede copiarse a outputs/ ni a web/ compilado. Esto es una regla dura, no una sugerencia.
3. Regla de Cierre de Ciclo: Cuando David resuelve el dato, se actualiza PRIMERO en context/profile_raw.md, y solo después el agente reemplaza el marcador en su propio documento. Nunca al revés.
4. Reglas de Privacidad y Pendientes:
   - Líneas marcadas con `[PRIVADO]` o con estado 🔴 [PENDIENTE] (como la nacionalidad en trámite o el nivel de Python) **no se publican ni se insinúan** en ningún entregable web, CVs o copy hasta que cambien a CONFIRMADO.
   - La nacionalidad solo se incluye cuando esté CONFIRMADO.
   - Sin nivel de Python mientras esté PENDIENTE.

## Alcance y Consumo
- Lee únicamente los archivos de tu "Alcance de lectura" (en tu archivo de agente). No explores el repo ni listes directorios fuera de él. Si necesitas otro archivo, pídeselo a David.
- Prohibido leer: node_modules, output.css, package-lock.json, index.html compilado, _archivo/.
- No uses webfetch ni búsqueda web.
- Los agentes NO se invocan entre sí. Al terminar, el productor escribe "Pendiente de QA: <rutas>" y se detiene.
- qa-check.js se ejecuta una sola vez por tarea, al final, y nunca en bucle.
- De profile_raw.md lee solo las secciones CONFIRMADO necesarias para la tarea.
