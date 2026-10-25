# DISENO.md: identidad "Del pedido al asiento"

Fuente de verdad visual. Archivos hermanos: `styles.css`, `animations.css`, `pedido.js` y `identidad-pedido-asiento-demo.html` (referencia visual, no se compila).

## Concepto
La web es una línea de proceso vertical. Un token amarillo (el "pedido") recorre la línea mientras se hace scroll. Cada cápsula es una estación con un nodo, una etiqueta y celdas cuyo borde se dibuja solo. Cambia el estado del pedido en la barra superior y en el panel lateral.

## Tokens (definidos en `styles.css`, no inventar otros)
| Token | Ceniza (defecto) | Plano |
|---|---|---|
| `--fondo` | #111A27 | #E8EDF2 |
| `--capa` | #172233 | #F4F7FA |
| `--linea` | #2C3B52 | #C3CDD8 |
| `--trazo` | #6C84A3 | #52657D |
| `--texto` | #E7EDF4 | #14202E |
| `--tenue` | #9AA9BC | #4A5B70 |
| `--senal` | #FFD21F | #FFD21F |
Fuentes: `--f-display` (Big Shoulders Display 800), `--f-num` (IBM Plex Mono 400/600), `--f-text` (sistema).

## Reglas
- Radio 0. Sin sombras, degradados, brillos, blur ni glass. Bordes de 1px.
- Amarillo solo como relleno con texto `--sobre-senal`. Nunca como color de texto o de línea fina.
- Cada tarjeta, métrica o bloque es `.celda`. No crear tarjetas con otras clases.
- Cifras y etiquetas de datos en mono (`.num` o `b[data-fuente]`). Cifra con respaldo lleva `data-fuente="Origen, años"`.
- No cambiar copy ni claves `data-i18n` existentes. Todo texto nuevo de interfaz va a `i18n-data.js` en ES y EN, con claves `ui.*`.
- Sin emojis. Español neutro, tuteo.
- Animación: solo el token y las celdas. Nada más se anima salvo transiciones de estado.
- SVG de proyectos: usar `currentColor` o `var(--trazo)`, `var(--senal)`, `var(--texto)`. Cero hex.

## Contrato de estructura (plantilla)
```html
<html lang="es" data-tema="ceniza">
<div class="marco"></div>
<div class="zv"><span>1</span>...<span>6</span></div>
<div class="zh"><span>A</span>...<span>F</span></div>
<div class="token"></div>
<!-- navbar: <nav class="barra"> con #estado (data-pref), #traza, #tema -->
<main class="plano">
  <div class="riel"><b></b></div>
  <div class="col"> ...cápsulas... </div>
  <aside class="panel"><ol></ol><p id="fuente"></p></aside>
</main>
```
Cada cápsula: `<section class="st" id="..." data-est="..." data-cod="E-01" data-nombre="..."><i class="nodo f-forma"></i><p class="tag"><span>E-01</span></p>...</section>`.

## Mapeo de cápsulas
| Cápsula | id | data-est | data-cod | Forma de nodo | Celdas |
|---|---|---|---|---|---|
| hero | hero | recibido | Entrada | f-pildora | CTAs + lente |
| about | sobre-mi | perfilado | E-01 | f-cuadrado | 3 métricas |
| services | expertise | costeado | E-02 | f-rombo | 3 tarjetas details.celda |
| projects | proyectos | automatizado | E-03 | f-para | 3 tarjetas details.celda |
| timeline | trayectoria | contabilizado | E-04 | f-hexa | hitos + gantt |
| footer | contacto | entregado | E-05 | f-pildora | `.cajetin` con email y redes |

## Nuevos componentes
- **lente**: filtro por `data-perfil` (contable/operaciones/frontend). Botones en hero y panel lateral. Clave `ui.lente.*`.
- **details.celda**: tarjetas plegables usando `<details>` con `data-perfil`. Primer elemento `open`.
- **gantt**: plano de tiempos `.gantt` con barras `.gantt-barra` estilo CSS custom properties `--ini`/`--dur`.
- **data-cv**: enlaces CV descarga con atributo `data-cv="contable|hibrido|frontend"`.

## Mobile bar
En `<48rem` el navbar muestra solo logo y ES/EN/tema/hamburguesa. Trazabilidad y CV al menú hamburguesa. Objetivos táctiles >=44px. #estado fijo abajo.

## Textos de interfaz nuevos (ES / EN)
estados: recibido / received, perfilado / profiled, costeado / costed, automatizado / automated, contabilizado / booked, entregado / delivered. Prefijo del estado: "Pedido 0001:" / "Order 0001:". Botones: Trazabilidad / Traceability, Ceniza / Plano = Ash / Plan. Panel: "Fuente:" / "Source:". Nombres de panel: Inicio, Perfil, Expertise, Proyectos, Trayectoria, Contacto (y su EN).
