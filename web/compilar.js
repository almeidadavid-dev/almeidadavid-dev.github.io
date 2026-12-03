/**
 * Compilador estático modular para Portafolio Web (David Almeida)
 * Lee las plantillas en /plantillas, inyecta los componentes recursivamente
 * y genera los archivos HTML finales en /dist/.
 *
 * Soporta plantillas de sustitución {{SITE_URL}} y {{BUILD_DATE}}.
 * Flag --prod: falla si el siteUrl configurado contiene "PENDIENTE".
 */

const fs = require('fs');
const path = require('path');

const DIR_PLANTILLAS = path.join(__dirname, 'plantillas');
const DIR_COMPONENTES = path.join(__dirname, 'componentes');
const DIR_OUTPUT = path.join(__dirname, 'dist');
const DIR_ASSETS = path.join(__dirname, 'assets');
const SITE_CONFIG_PATH = path.join(__dirname, 'site.config.json');

const INCLUDE_REGEX = /<!--\s*@@include\((['"]?)(.*?)\1\)\s*-->/g;

let includeErrors = 0;

function cargarSiteConfig() {
  let siteUrl = 'https://PENDIENTE-DOMINIO';
  if (fs.existsSync(SITE_CONFIG_PATH)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(SITE_CONFIG_PATH, 'utf-8'));
      if (cfg.siteUrl) siteUrl = cfg.siteUrl;
    } catch (e) {
      console.warn('[compilar.js] ⚠ No se pudo parsear site.config.json.');
    }
  }
  return { siteUrl };
}

function procesarInclusiones(contenido, archivoOrigen, nivel = 0) {
  if (nivel > 10) {
    console.warn(`[compilar.js] ⚠️ Posible inclusión circular en ${archivoOrigen}`);
    return contenido;
  }

  return contenido.replace(INCLUDE_REGEX, (match, quote, rutaRelativa) => {
    let rutaArchivo = path.join(__dirname, rutaRelativa);
    if (!fs.existsSync(rutaArchivo)) {
      rutaArchivo = path.join(DIR_COMPONENTES, rutaRelativa.replace(/^componentes[\\/]/, ''));
    }

    if (fs.existsSync(rutaArchivo)) {
      const contenidoHijo = fs.readFileSync(rutaArchivo, 'utf-8');
      return procesarInclusiones(contenidoHijo, rutaArchivo, nivel + 1);
    } else {
      includeErrors++;
      console.error(`[compilar.js] ❌ Componente no encontrado: "${rutaRelativa}" (llamado desde ${path.basename(archivoOrigen)})`);
      return `<!-- Componente no encontrado: ${rutaRelativa} -->`;
    }
  });
}

function reemplazarPlaceholders(html, siteUrl, buildDate) {
  return html
    .replace(/\{\{SITE_URL\}\}/g, siteUrl.replace(/\/+$/, ''))
    .replace(/\{\{BUILD_DATE\}\}/g, buildDate);
}

function cargarI18n() {
  const loaderPath = path.join(__dirname, 'assets', 'js', 'i18n-data.js');
  return require(loaderPath);
}

function generarBundleI18n(i18n) {
  // Embebe los diccionarios (ES + EN) en dist para eliminar la dependencia de
  // fetch() en el navegador: funciona también bajo file:// y sin carrera de carga.
  const destino = path.join(DIR_OUTPUT, 'assets', 'js', 'i18n-data.js');
  const contenido = `/* GENERADO AUTOMÁTICAMENTE por compilar.js — NO EDITAR.
 * Diccionario i18n embebido (ES + EN). Fuente única de verdad: web/assets/data/*.json
 */
window.i18nData = ${JSON.stringify(i18n, null, 2)};
window.i18nReady = true;
`;
  fs.writeFileSync(destino, contenido, 'utf-8');
}

function inyectarTraducciones(html, traducciones) {
  // Pre-render ES en el contenido visible (SEO / primer pintado sin JS).
  // IMPORTANTE: NO se tocan los atributos data-*-key (data-pref-key, data-est-key,
  // data-nombre-key). Deben conservar la CLAVE para que pedido.js pueda re-traducir
  // dinámicamente al cambiar de idioma (ES <-> EN).
  return html.replace(/(data-i18n="([^"]+)"[^>]*>)([^<]*)(<)/g, (match, prefix, key, oldContent, suffix) => {
    const val = traducciones[key];
    if (val !== undefined) {
      const safeVal = val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return prefix + safeVal + suffix;
    }
    return match;
  });
}

function generarRobots(siteUrl) {
  return `User-agent: *
Allow: /
Sitemap: ${siteUrl.replace(/\/+$/, '')}/sitemap.xml
`;
}

function generarSitemap(htmlFiles, siteUrl, buildDate) {
  let urls = htmlFiles.map(f => {
    let route = f === 'index.html' ? '' : f;
    return `  <url>
    <loc>${siteUrl.replace(/\/+$/, '')}/${route}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${f === 'index.html' ? '1.0' : '0.8'}</priority>
  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

function prepararDist() {
  if (fs.existsSync(DIR_OUTPUT)) {
    fs.rmSync(DIR_OUTPUT, { recursive: true, force: true });
  }
  fs.mkdirSync(DIR_OUTPUT, { recursive: true });
  fs.mkdirSync(path.join(DIR_OUTPUT, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(DIR_OUTPUT, 'assets', 'css'), { recursive: true });
}

function asegurarPdfs() {
  // Verifica que existan los PDFs en assets/cv/ (fuente única dentro del repo web).
  // Best-effort: solo avisa, no aborta la compilación.
  const rutaCv = path.join(DIR_ASSETS, 'cv');
  const esperados = ['cv_contable_final.pdf', 'cv_hibrido_final.pdf', 'cv_creativo_final.pdf'];
  const faltan = esperados.filter(f => !fs.existsSync(path.join(rutaCv, f)));
  if (faltan.length > 0) {
    console.warn(`[compilar.js] ⚠ Faltan PDFs de CV en assets/cv/: ${faltan.join(', ')}`);
  }
}

function copiarAssets(isProd) {
  asegurarPdfs();

  // Copiar archivos públicos (raíz del sitio: verificación Google, etc.)
  const publicSrc = path.join(__dirname, 'public');
  if (fs.existsSync(publicSrc)) {
    fs.cpSync(publicSrc, DIR_OUTPUT, { recursive: true });
  }

  const jsSrc = path.join(DIR_ASSETS, 'js');
  const jsDst = path.join(DIR_OUTPUT, 'assets', 'js');
  if (fs.existsSync(jsSrc)) fs.cpSync(jsSrc, jsDst, { recursive: true });

  const dataSrc = path.join(DIR_ASSETS, 'data');
  const dataDst = path.join(DIR_OUTPUT, 'assets', 'data');
  if (fs.existsSync(dataSrc)) fs.cpSync(dataSrc, dataDst, { recursive: true });

  const imgSrc = path.join(DIR_ASSETS, 'img');
  if (fs.existsSync(imgSrc)) {
    fs.cpSync(imgSrc, path.join(DIR_OUTPUT, 'assets', 'img'), { recursive: true });
  }

  const fontsSrc = path.join(DIR_ASSETS, 'fonts');
  if (fs.existsSync(fontsSrc)) {
    fs.cpSync(fontsSrc, path.join(DIR_OUTPUT, 'assets', 'fonts'), { recursive: true });
  }

// Copiar PDFs de CV desde assets/cv/ a dist/cv/
  const cvSrc = path.join(DIR_ASSETS, 'cv');
  const cvDst = path.join(DIR_OUTPUT, 'cv');
  const pdfsEsperados = ['cv_contable_final.pdf', 'cv_hibrido_final.pdf', 'cv_creativo_final.pdf'];
  if (fs.existsSync(cvSrc)) {
    if (!fs.existsSync(cvDst)) fs.mkdirSync(cvDst, { recursive: true });
    for (const f of fs.readdirSync(cvSrc)) {
      if (f.endsWith('.pdf')) {
        fs.cpSync(path.join(cvSrc, f), path.join(cvDst, f), { force: true });
      }
    }
  }
  for (const pdf of pdfsEsperados) {
    const pdfPath = path.join(cvDst, pdf);
    if (!fs.existsSync(pdfPath)) {
      const msg = `PDF no encontrado: ${pdf}`;
      if (isProd) {
        console.error(`[compilar.js] ❌ ${msg}`);
        includeErrors++;
      } else {
        console.warn(`[compilar.js] ⚠ ${msg}`);
      }
    }
  }
}

function compilar() {
  const isProd = process.argv.includes('--prod');
  const { siteUrl } = cargarSiteConfig();
  const buildDate = new Date().toISOString().slice(0, 10);

  if (isProd && siteUrl.includes('PENDIENTE')) {
    console.error('[compilar.js] ❌ build:prod requiere site.config.json con un siteUrl válido.');
    process.exit(1);
  }

  console.log(`🚀 Iniciando compilación (${isProd ? 'producción' : 'desarrollo'})...`);
  prepararDist();

  if (!fs.existsSync(DIR_PLANTILLAS)) {
    console.error(`[compilar.js] ❌ No existe la carpeta de plantillas: ${DIR_PLANTILLAS}`);
    process.exit(1);
  }

  const archivos = fs.readdirSync(DIR_PLANTILLAS);
  let totalCompilados = 0;
  const htmlFiles = [];
  const i18n = cargarI18n();
  const traducciones = i18n.es || {};

  archivos.forEach((archivo) => {
    if (archivo.endsWith('.template.html')) {
      const rutaTemplate = path.join(DIR_PLANTILLAS, archivo);
      const nombreSalida = archivo.replace('.template.html', '.html');
      const rutaSalida = path.join(DIR_OUTPUT, nombreSalida);

      const contenidoTemplate = fs.readFileSync(rutaTemplate, 'utf-8');
      const htmlConIncludes = procesarInclusiones(contenidoTemplate, rutaTemplate);
      const htmlConTraducciones = inyectarTraducciones(htmlConIncludes, traducciones);
      const htmlFinal = reemplazarPlaceholders(htmlConTraducciones, siteUrl, buildDate);

      fs.writeFileSync(rutaSalida, htmlFinal, 'utf-8');
      console.log(`  ✅ ${archivo} ➔ dist/${nombreSalida}`);
      totalCompilados++;
      htmlFiles.push(nombreSalida);
    }
  });

  copiarAssets(isProd);
  generarBundleI18n(i18n);

  const robotsPath = path.join(DIR_OUTPUT, 'robots.txt');
  fs.writeFileSync(robotsPath, generarRobots(siteUrl), 'utf-8');

  const sitemapPath = path.join(DIR_OUTPUT, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, generarSitemap(htmlFiles, siteUrl, buildDate), 'utf-8');

  console.log(`✨ Compilación completada: ${totalCompilados} HTML(s), robots.txt y sitemap.xml generados en dist/.`);

  if (includeErrors > 0) {
    console.error(`❌ ${includeErrors} error(es) de componentes no encontrados.`);
    process.exit(1);
  }
}

compilar();
