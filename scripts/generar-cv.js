/* generar-cv.js | Genera los PDFs de CV (ATS) desde cv/variants/*.md.
 *
 * Pipeline: Markdown -> HTML profesional -> PDF con navegador headless
 * (Microsoft Edge / Google Chrome `--print-to-pdf`). Sin dependencias npm.
 *
 * Uso:  node scripts/generar-cv.js
 * Salida: outputs/cv_contable_final.pdf, cv_hibrido_final.pdf, cv_creativo_final.pdf
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const VARIANTS_DIR = path.join(ROOT, 'cv', 'variants');
const OUTPUTS_DIR = path.join(ROOT, 'outputs');

const VARIANTES = [
  { src: 'cv_contable_v2.md', out: 'cv_contable_final.pdf', label: 'Contable / Financiero' },
  { src: 'cv_hibrido_v2.md', out: 'cv_hibrido_final.pdf', label: 'Híbrido / Operaciones' },
  { src: 'cv_creativo_v2.md', out: 'cv_creativo_final.pdf', label: 'Creativo / Frontend' }
];

/* ---------- Utilidades ---------- */

function escaparHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function limpiarInline(texto) {
  // Limpieza previa: comentarios HTML y pseudo-matemáticas ($m^2$ -> m²)
  let t = texto.replace(/<!--[\s\S]*?-->/g, '');
  t = t.replace(/\$([^$]+)\$/g, (m, inner) => inner.replace(/\^2/g, '²').replace(/\^3/g, '³'));
  t = escaparHtml(t);
  // Enlaces markdown [txt](url) -> texto (ATS-friendly: sin URL cruda salvo si es el propio texto)
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
  // Negrita y cursiva
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return t;
}

function markdownAHtml(md) {
  const lineas = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let enLista = false;
  let headerParrafos = 0; // párrafos tras el H1 (contacto / tagline)

  const cerrarLista = () => { if (enLista) { html.push('</ul>'); enLista = false; } };

  for (const linea of lineas) {
    const ln = linea.trimEnd();
    if (!ln.trim()) { cerrarLista(); continue; }
    if (/^---+$/.test(ln.trim())) { cerrarLista(); continue; }

    if (ln.startsWith('### ')) {
      cerrarLista();
      html.push(`<h3>${limpiarInline(ln.slice(4))}</h3>`);
    } else if (ln.startsWith('## ')) {
      cerrarLista();
      headerParrafos = 99; // ya no estamos en cabecera
      html.push(`<h2>${limpiarInline(ln.slice(3))}</h2>`);
    } else if (ln.startsWith('# ')) {
      cerrarLista();
      html.push(`<h1>${limpiarInline(ln.slice(2))}</h1>`);
    } else if (/^\s*[-*]\s+/.test(ln)) {
      if (!enLista) { html.push('<ul>'); enLista = true; }
      html.push(`<li>${limpiarInline(ln.replace(/^\s*[-*]\s+/, ''))}</li>`);
    } else {
      cerrarLista();
      // Cabecera: primer párrafo = contacto, siguientes = tagline/nota
      const cls = headerParrafos === 0 ? ' class="contacto"' : (headerParrafos === 1 ? ' class="tagline"' : '');
      if (headerParrafos < 99) headerParrafos++;
      html.push(`<p${cls}>${limpiarInline(ln)}</p>`);
    }
  }
  cerrarLista();
  return html.join('\n');
}

function plantillaHtml(titulo, cuerpo) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${escaparHtml(titulo)}</title>
<style>
  @page { size: A4; margin: 13mm 15mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Calibri", "Segoe UI", Arial, sans-serif;
    font-size: 10.4pt; line-height: 1.40; color: #1c1c1c;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  h1 {
    font-size: 21pt; font-weight: 800; letter-spacing: .8px; text-transform: uppercase;
    margin: 0 0 3px; color: #111;
  }
  h2 {
    font-size: 11.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: .7px;
    color: #111; border-bottom: 1.4px solid #333; padding-bottom: 2px;
    margin: 15px 0 7px; break-after: avoid;
  }
  h3 { font-size: 10.8pt; font-weight: 700; margin: 11px 0 1px; color: #111; break-after: avoid; }
  p { margin: 0 0 5px; }
  p.contacto { font-size: 9.2pt; color: #333; margin: 0 0 1px; }
  p.tagline { font-size: 9.2pt; color: #555; font-style: italic; margin: 0 0 4px; }
  ul { margin: 3px 0 7px; padding-left: 15px; }
  li { margin: 0 0 2.5px; break-inside: avoid; }
  strong { font-weight: 700; }
  em { color: #555; font-style: italic; }
  h3 + p { margin-top: 0; }
</style>
</head>
<body>
${cuerpo}
</body>
</html>
`;
}

/* ---------- Navegador headless ---------- */

function encontrarNavegador() {
  const candidatos = [
    process.env.CV_PDF_BROWSER || '',
    process.env.CHROME_BIN || '',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/opt/google/chrome/chrome'
  ].filter(Boolean);
  for (const c of candidatos) { if (fs.existsSync(c)) return c; }
  return null;
}

function htmlAPdf(navegador, rutaHtml, rutaPdf) {
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cvpdf-'));
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--no-pdf-header-footer',
    `--user-data-dir=${userDir}`,
    `--print-to-pdf=${rutaPdf}`,
    pathToFileURL(rutaHtml).href
  ];
  const res = spawnSync(navegador, args, { stdio: 'ignore', timeout: 90000 });
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch (_) { /* noop */ }
  return res;
}

/* ---------- Main ---------- */

function main() {
  try { fs.mkdirSync(OUTPUTS_DIR, { recursive: true }); } catch (_) { /* noop */ }

  const navegador = encontrarNavegador();
  if (!navegador) {
    console.error('[generar-cv.js] ❌ No se encontró Microsoft Edge ni Google Chrome para generar PDFs.');
    process.exit(1);
  }
  console.log(`[generar-cv.js] Navegador: ${navegador}`);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cvhtml-'));
  let errores = 0;

  for (const v of VARIANTES) {
    const rutaMd = path.join(VARIANTS_DIR, v.src);
    if (!fs.existsSync(rutaMd)) {
      console.error(`[generar-cv.js] ❌ Falta fuente: cv/variants/${v.src}`);
      errores++; continue;
    }
    const md = fs.readFileSync(rutaMd, 'utf-8');
    const cuerpo = markdownAHtml(md);
    const titulo = `CV ${v.label} — David Almeida Fernández`;
    const rutaHtml = path.join(tmpDir, v.src.replace(/\.md$/, '.html'));
    fs.writeFileSync(rutaHtml, plantillaHtml(titulo, cuerpo), 'utf-8');

    const rutaPdf = path.join(OUTPUTS_DIR, v.out);
    try { fs.rmSync(rutaPdf, { force: true }); } catch (_) { /* noop */ }
    htmlAPdf(navegador, rutaHtml, rutaPdf);

    if (fs.existsSync(rutaPdf) && fs.statSync(rutaPdf).size > 2000) {
      const kb = (fs.statSync(rutaPdf).size / 1024).toFixed(1);
      console.log(`  ✅ ${v.src} ➔ outputs/${v.out} (${kb} KB)`);
    } else {
      console.error(`[generar-cv.js] ❌ No se generó correctamente: ${v.out}`);
      errores++;
    }
  }

  try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (_) { /* noop */ }

  if (errores > 0) {
    console.error(`[generar-cv.js] ❌ ${errores} PDF(s) con error.`);
    process.exit(1);
  }
  console.log('✨ PDFs de CV generados correctamente en outputs/.');
}

if (require.main === module) {
  main();
} else {
  module.exports = { markdownAHtml, plantillaHtml, limpiarInline };
}
