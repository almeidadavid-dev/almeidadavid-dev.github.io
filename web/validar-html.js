/**
 * @file validar-html.js
 * @description Validador automatizado pre-deploy para HTML compilado en /dist/.
 * Conserva todas las comprobaciones anteriores y añade validaciones nuevas.
 * Flag --prod: Warnings se convierten en errores bloqueantes.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DIST_DIR = path.join(__dirname, 'dist');
const I18N_PATH = path.join(__dirname, 'assets', 'js', 'i18n-data.js');
const PLANTILLAS_DIR = path.join(__dirname, 'plantillas');
const COMPONENTES_DIR = path.join(__dirname, 'componentes');

const isProd = process.argv.includes('--prod');

let hasErrors = false;
let hasWarnings = false;

let i18nKeys = null;
let i18nError = null;

function aplanarDiccionario(obj, prefix, acc) {
  acc = acc || {};
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    const full = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) aplanarDiccionario(v, full, acc);
    else acc[full] = v;
  }
  return acc;
}

function cargarDiccionarioI18n() {
  // Fuente única de verdad: assets/data/*.json (ya no se depende de fetch en i18n-data.js).
  const esPath = path.join(__dirname, 'assets', 'data', 'es.json');
  const enPath = path.join(__dirname, 'assets', 'data', 'en.json');
  if (!fs.existsSync(esPath) || !fs.existsSync(enPath)) {
    i18nError = 'No se encontraron assets/data/es.json o en.json.';
    return;
  }
  try {
    const es = aplanarDiccionario(JSON.parse(fs.readFileSync(esPath, 'utf-8')));
    const en = aplanarDiccionario(JSON.parse(fs.readFileSync(enPath, 'utf-8')));
    i18nKeys = { es: new Set(Object.keys(es)), en: new Set(Object.keys(en)) };
  } catch (e) {
    i18nError = `Error parseando diccionarios i18n: ${e.message}`;
  }
}

function getHtmlFiles(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      if (!['node_modules', 'plantillas', 'componentes'].includes(file)) {
        results = results.concat(getHtmlFiles(filePath));
      }
    } else {
      if (path.extname(file) === '.html' && !file.startsWith('google')) {
        results.push(filePath);
      }
    }
  });
  return results;
}

function validateHtmlFile(filePath) {
  const relativeName = path.relative(path.join(__dirname, 'dist'), filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  let fileErrors = [];
  let fileWarnings = [];
  const idsEnArchivo = new Set();
  const hrefsEnArchivo = [];

  // 1. Includes sin procesar
  if (/@@include\s*\(/.test(content)) {
    fileErrors.push('Directiva "@@include" sin procesar detectada.');
  }

  // 2. Estructura básica
  if (!/<!DOCTYPE html>/i.test(content)) {
    fileErrors.push('Falta <!DOCTYPE html>.');
  }
  if (!/<html[\s>]/i.test(content) || !/<\/html>/i.test(content)) {
    fileErrors.push('Estructura <html> incompleta o faltante.');
  }
  if (!/<head[\s>]/i.test(content) || !/<\/head>/i.test(content)) {
    fileErrors.push('Estructura <head> incompleta o faltante.');
  }
  if (!/<body[\s>]/i.test(content) || !/<\/body>/i.test(content)) {
    fileErrors.push('Estructura <body> incompleta o faltante.');
  }

  // 3. Meta tags esenciales
  if (!/<meta\s+charset=["']?utf-8["']?/i.test(content)) {
    fileWarnings.push('Falta meta charset="UTF-8".');
  }
  if (!/<meta\s+name=["']viewport["']/i.test(content)) {
    fileWarnings.push('Falta meta name="viewport".');
  }

  // 4. H1 check
  const h1Matches = content.match(/<h1[\s>]/gi);
  const h1Count = h1Matches ? h1Matches.length : 0;
  if (h1Count === 0) {
    fileWarnings.push('No se encontró ninguna etiqueta <h1> en la página.');
  } else if (h1Count > 1) {
    fileWarnings.push(`Se encontraron múltiples etiquetas <h1> (${h1Count}). Lo recomendado es exactamente 1.`);
  }

  // 5. IDs duplicados (regex corregido para comillas simples y dobles)
  const idRegex = /\sid=(["'])([^"']+)\1/gi;
  let idMatch;
  const idCounts = {};
  while ((idMatch = idRegex.exec(content)) !== null) {
    const id = idMatch[2];
    if (idCounts[id]) {
      idCounts[id].count++;
    } else {
      idCounts[id] = { count: 1 };
    }
    idsEnArchivo.add(id);
  }
  const duplicateIds = Object.entries(idCounts).filter(([, v]) => v.count > 1).map(([k]) => k);
  if (duplicateIds.length > 0) {
    fileErrors.push(`IDs duplicados detectados: ${duplicateIds.join(', ')}.`);
  }

  // 6. Balanceo de etiquetas principales
  const tagsToCheck = ['main', 'header', 'footer', 'nav', 'section', 'article'];
  tagsToCheck.forEach(tag => {
    const opens = (content.match(new RegExp(`<${tag}[\\s>]`, 'gi')) || []).length;
    const closes = (content.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (opens !== closes) {
      fileWarnings.push(`Desbalance de etiquetas <${tag}>: ${opens} aperturas vs ${closes} cierres.`);
    }
  });

  // 7. Atributos alt en imágenes
  const imgTags = content.match(/<img\b[^>]*>/gi) || [];
  imgTags.forEach(img => {
    if (!/alt\s*=\s*["'][^"']*["']/i.test(img)) {
      fileWarnings.push(`Etiqueta <img> sin atributo alt: ${img.substring(0, 40)}...`);
    }
  });

  // 8. Nuevas validaciones
  // 8a. Restos {{, [[DATO_FALTANTE, "Componente no encontrado"
  if (/\{\{/.test(content)) {
    fileErrors.push('Resto de plantilla detectado: "{{" sin cerrar.');
  }
  if (/\[\[DATO_FALTANTE/.test(content)) {
    fileErrors.push('Marcador [[DATO_FALTANTE]] sin resolver detectado.');
  }
  if (/Componente no encontrado/.test(content)) {
    fileErrors.push('Marcador "Componente no encontrado" sin resolver detectado.');
  }

  // 8b. href="#x" sin id="x" en el mismo archivo
  const anchorRegex = /href="#([^"#]+)"/gi;
  let anchorMatch;
  while ((anchorMatch = anchorRegex.exec(content)) !== null) {
    const anchorId = anchorMatch[1];
    hrefsEnArchivo.push(anchorId);
    if (!idsEnArchivo.has(anchorId)) {
      fileErrors.push(`href="#${anchorId}" pero no existe id="${anchorId}" en este archivo.`);
    }
  }

  // 8c. JSON-LD que no pase JSON.parse
  const ldJsonRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let ldMatch;
  let ldCount = 0;
  while ((ldMatch = ldJsonRegex.exec(content)) !== null) {
    ldCount++;
    try {
      JSON.parse(ldMatch[1]);
    } catch (e) {
      fileErrors.push(`JSON-LD inválido: ${e.message}`);
    }
  }

  // 8d. data-i18n* que no exista en todos los idiomas
  const i18nErrors = [];
  const i18nUsage = [];
  const i18nRegex = /data-i18n=["']([^"']+)["']/gi;
  let i18nMatch;
  while ((i18nMatch = i18nRegex.exec(content)) !== null) {
    i18nUsage.push(i18nMatch[1]);
    if (i18nKeys) {
      if (!i18nKeys.es.has(i18nMatch[1])) {
        i18nErrors.push(`Clave "${i18nMatch[1]}" falta en ES`);
      }
      if (!i18nKeys.en.has(i18nMatch[1])) {
        i18nErrors.push(`Clave "${i18nMatch[1]}" falta en EN`);
      }
    }
  }
  if (i18nErrors.length > 0 && !i18nError) {
    i18nErrors.forEach(e => fileErrors.push(`data-i18n inválido: ${e}`));
  }

  // 8e. src/href local que no exista en dist/
  const siteUrl = 'https://dalmeida.com';
  const srcRegex = /(?:src|href)=["']([^"']+)["']/gi;
  let srcMatch;
  while ((srcMatch = srcRegex.exec(content)) !== null) {
    const val = srcMatch[1];
    if (val.startsWith('http') || val.startsWith('mailto:') || val.startsWith('tel:') || val.startsWith('#')) continue;
    // 8e-i. href a .md es ERROR
    if (val.endsWith('.md')) {
      fileErrors.push(`href local apunta a archivo .md: ${val}`);
      continue;
    }
    // 8e-ii. href con ../ sale de dist/ es ERROR
    if (val.startsWith('../')) {
      fileErrors.push(`href con ../ sale de dist/: ${val}`);
      continue;
    }
    if (val.startsWith('./') || val.startsWith('/')) {
      const resolved = path.join(DIST_DIR, val.replace(/^\.\//, '').replace(/^\//, ''));
      if (!fs.existsSync(resolved)) {
        fileWarnings.push(`src/href local no existe en dist/: ${val}`);
      }
    } else if (val.startsWith(siteUrl)) {
      const rel = val.replace(siteUrl, '');
      const resolved = path.join(DIST_DIR, rel.replace(/^\//, ''));
      if (!fs.existsSync(resolved)) {
        fileWarnings.push(`src/href con SITE_URL no existe en dist/: ${rel}`);
      }
    }
  }

  // 8f. canonical/og no absolutos https
  const canonicalMatch = content.match(/<link rel="canonical" href="([^"]+)"/) || content.match(/<link rel="canonical" href='([^']+)'/);
  if (canonicalMatch && !canonicalMatch[1].startsWith('https://')) {
    fileWarnings.push(`canonical no es URL absoluta https: ${canonicalMatch[1]}`);
  }
  const ogUrlMatch = content.match(/<meta property="og:url" content="([^"]+)"/) || content.match(/<meta property="og:url" content='([^']+)'/);
  if (ogUrlMatch && !ogUrlMatch[1].startsWith('https://')) {
    fileWarnings.push(`og:url no es URL absoluta https: ${ogUrlMatch[1]}`);
  }
  const ogImageMatch = content.match(/<meta property="og:image" content="([^"]+)"/) || content.match(/<meta property="og:image" content='([^']+)'/);
  if (ogImageMatch && !ogImageMatch[1].startsWith('https://')) {
    fileWarnings.push(`og:image no es URL absoluta https: ${ogImageMatch[1]}`);
  }

  // 8g. SEO warnings
  if (!/<html[^>]*lang=/i.test(content)) {
    fileWarnings.push('Falta atributo lang en <html>.');
  }
  if (!canonicalMatch) {
    fileWarnings.push('Falta <link rel="canonical">.');
  }
  if (!ogUrlMatch) {
    fileWarnings.push('Falta <meta property="og:url">.');
  }
  const ogTitleMatch = content.match(/<meta property="og:title"/i);
  if (!ogTitleMatch) {
    fileWarnings.push('Falta <meta property="og:title">.');
  }
  const ogDescMatch = content.match(/<meta property="og:description"/i);
  if (!ogDescMatch) {
    fileWarnings.push('Falta <meta property="og:description">.');
  }
  if (!ogImageMatch) {
    fileWarnings.push('Falta <meta property="og:image">.');
  }

  // 8h. Title > 60
  const titleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (titleMatch && titleMatch[1].trim().length > 60) {
    fileWarnings.push(`<title> supera 60 caracteres (${titleMatch[1].trim().length}).`);
  }

  // 8i. Meta description > 155
  const metaDescMatch = content.match(/<meta\s+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i);
  if (metaDescMatch && metaDescMatch[1].trim().length > 155) {
    fileWarnings.push(`<meta name="description"> supera 155 caracteres (${metaDescMatch[1].trim().length}).`);
  }

  // Reportar
  if (fileErrors.length > 0) {
    hasErrors = true;
    console.log(`❌ [ERROR] ${relativeName}`);
    fileErrors.forEach(err => console.log(`   - ${err}`));
  }
  if (fileWarnings.length > 0) {
    if (isProd) {
      hasErrors = true;
      console.log(`❌ [ERROR] ${relativeName} (WARN elevado a ERROR en --prod)`);
    } else {
      hasWarnings = true;
      console.log(`⚠ [WARN]  ${relativeName}`);
    }
    fileWarnings.forEach(warn => console.log(`   - ${warn}`));
  }
  if (fileErrors.length === 0 && fileWarnings.length === 0) {
    console.log(`✓ [OK]    ${relativeName}`);
  }
}

function validarRobots() {
  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    hasErrors = true;
    console.log('❌ [ERROR] robots.txt');
    console.log('   - Falta dist/robots.txt');
  }
}

function validarSitemap() {
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    hasErrors = true;
    console.log('❌ [ERROR] sitemap.xml');
    console.log('   - Falta dist/sitemap.xml');
  }
}

function reportarClavesNoUsadas() {
  if (!i18nKeys) return;
  const allHtml = getHtmlFiles(DIST_DIR).map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const used = new Set();
  let m;
  const usageRegex = /data-(?:i18n|pref-key|est-key|nombre-key)=["']([^"']+)["']/gi;
  while ((m = usageRegex.exec(allHtml)) !== null) used.add(m[1]);
  // Claves consumidas dinámicamente por pedido.js: 'ui.' + data-est
  const dynamicRegex = /data-est=["']([^"']+)["']/gi;
  while ((m = dynamicRegex.exec(allHtml)) !== null) used.add('ui.' + m[1]);
  const noUsadasEs = [...i18nKeys.es].filter(k => !used.has(k));
  if (noUsadasEs.length > 0) {
    console.log('⚠ [WARN]  Claves i18n no usadas en ES:');
    noUsadasEs.slice(0, 8).forEach(k => console.log(`   - ${k}`));
    if (noUsadasEs.length > 8) console.log(`   ... +${noUsadasEs.length - 8} más`);
    hasWarnings = true; // NUNCA bloquea: las claves de reserva son válidas.
  }
}

function run() {
  console.log('🔍 Iniciando validación automatizada de HTML en /dist/...');
  cargarDiccionarioI18n();
  if (i18nError) {
    console.log(`⚠ [WARN] No se pudo cargar diccionario i18n: ${i18nError}`);
  }

  const htmlFiles = getHtmlFiles(DIST_DIR);
  if (htmlFiles.length === 0) {
    console.log('⚠ No se encontraron archivos .html en dist/ para validar.');
    validarRobots();
    validarSitemap();
    if (hasErrors) process.exit(1);
    return;
  }
  htmlFiles.forEach(validateHtmlFile);

  validarRobots();
  validarSitemap();
  reportarClavesNoUsadas();

  console.log('\n----------------------------------------');
  if (hasErrors) {
    console.log('❌ Validación completada con ERRORES bloqueantes.');
    process.exit(1);
  } else if (hasWarnings) {
    console.log('⚠ Validación completada con advertencias (Warnings).');
    process.exit(0);
  } else {
    console.log('✨ Validación completada con éxito. Todos los HTML son impecables.');
    process.exit(0);
  }
}

run();
