/* qa-check.js | Control determinista sin IA, rápido y completo.
   Uso: node scripts/qa-check.js [--prod] [--sin-cache] [--solo <ruta>]
   Sin dependencias. No recorre el árbol: solo FUENTES_GLOBS. Caché por contenido (SHA1). */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const QA_VERSION = '4';               // súbela al cambiar reglas: invalida la caché
const MAX_BYTES = 300 * 1024, MAX_MS = 5000, MIN_ARCHIVOS = 8;
const CACHE = path.join(ROOT, '_archivo', '.qa-cache.json');

const FUENTES_GLOBS = [
  'web/componentes/*.html', 'web/plantillas/*.html', 'web/assets/js/i18n-data.js',
  'web/dist/index.html', 'context/contenido/*.md', 'cv/variants/*.md', 'outputs/*.md'
];
const PERMITIDAS = ['GESIN', 'As Café', 'Quota', 'Fabrikios', 'Trazio', 'Trayectoria profesional', 'Blog Almeida Arte', 'Almeida Arte'];
const VOSEO = ['vos', 'tenés', 'querés', 'podés', 'sabés', 'pagás', 'despachás', 'hacés', 'decís', 'vení', 'mirá', 'fijate', 'laburo'];
const VACIAS = ['líder', 'experto en', 'apasionad[oa]', 'proactiv[oa]', 'innovador(?:a)?', 'disruptiv[oa]', 'excelente',
  'rockstar', 'ninja', 'sinergia', 'orientad[oa] a resultados', 'alto rendimiento', 'de primer nivel'];
const PDFS = ['contable', 'hibrido', 'creativo'];

const REGLAS = {
  faltante: { n: 'BLOQUEA', m: 'marcador [[DATO_FALTANTE]] sin resolver' },
  emoji_b: { n: 'BLOQUEA', m: 'emoji en CV/outputs' },
  emoji_a: { n: 'AVISO', m: 'emoji (desaconsejado)' },
  voseo: { n: 'BLOQUEA', m: 'voseo o rioplatense' },
  privado: { n: 'BLOQUEA', m: 'dato privado en entregable' },
  telefono: { n: 'BLOQUEA', m: 'teléfono +53 en web o contenido' },
  fuente_md: { n: 'BLOQUEA', m: 'data-fuente apunta a archivo interno' },
  fuente_no: { n: 'BLOQUEA', m: 'data-fuente fuera de la lista permitida' },
  seo_title: { n: 'BLOQUEA', m: '<title> supera 60 caracteres' },
  seo_desc: { n: 'BLOQUEA', m: 'meta description supera 155 caracteres' },
  vacia: { n: 'AVISO', m: 'frase vacía o superlativo' },
  cifra: { n: 'AVISO', m: 'cifra inconsistente entre archivos' },
  metrica: { n: 'AVISO', p: 'BLOQUEA', m: 'métrica de rendimiento no verificada' },
  nacion: { n: 'AVISO', p: 'BLOQUEA', m: 'afirmación verificable (ciudadanía/nacionalidad/residencia)' },
  python: { n: 'AVISO', m: 'nivel de Python declarado sin evidencia' },
  pdf: { n: 'AVISO', p: 'BLOQUEA', m: 'CV sin PDF en outputs' }
};

// Regex precompiladas (sin cuantificadores anidados)
const RE = {
  emoji: /\p{Emoji_Presentation}|\uFE0F/u,   // emojis reales; no flechas ni ✓ de interfaz
  voseo: new RegExp('(?<![\\p{L}])(?:' + VOSEO.join('|') + ')(?![\\p{L}])', 'iu'),
  disc: /(?<![\p{L}])DISC(?![\p{L}])/u,
  priv2: /psicosocial|disputas?|\[PRIVADO/i,
  salario: /(?<![\d.])(?:32|42)\.000(?!\d)/,
  tel: /\+53/,
  fuente: /data-fuente=["']([^"']*)["']/g,
  vacia: new RegExp('(?<![\\p{L}])(?:' + VACIAS.join('|') + ')(?![\\p{L}])', 'iu'),
  metrica: /PageSpeed|Lighthouse|98-100/i,
  nacion: /nacionalidad|ciudadanía|ciudadano español|residencia legal/i,
  py: /python/i, nivel: /intermedio|avanzado|intermediate|advanced/i,
  cifra: /\+?\s?(\d{1,3}(?:[.,]\d{3})+|\d+)\s*(SKUs?|años|years)/giu,
  title: /<title[^>]*>([^<]*)<\/title>/i,
  desc: /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i
};

const args = process.argv.slice(2);
const PROD = args.includes('--prod'), SIN_CACHE = args.includes('--sin-cache');
const si = args.indexOf('--solo');
const SOLO = si >= 0 ? path.resolve(ROOT, args[si + 1] || '') : null;

function expandir(g) {
  const i = g.lastIndexOf('/'), dir = path.join(ROOT, g.slice(0, i)), base = g.slice(i + 1);
  if (!fs.existsSync(dir)) return [];
  if (!base.includes('*')) { const f = path.join(dir, base); return fs.existsSync(f) ? [f] : []; }
  const re = new RegExp('^' + base.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
  return fs.readdirSync(dir).filter(n => re.test(n)).map(n => path.join(dir, n)).filter(f => fs.statSync(f).isFile());
}

function escanear(txt, rel) {
  const esCV = /^(cv\/variants|outputs)\//.test(rel);
  const esCopy = /^(context\/contenido|cv\/variants)\//.test(rel);
  const esWeb = /^(web|context\/contenido)\//.test(rel);
  const out = [], lines = txt.split(/\r?\n/);
  lines.forEach((ln, k) => {
    const l = k + 1, add = (r, t) => out.push({ r, l, t: (t || ln).trim().slice(0, 60) });
    if (ln.includes('[[DATO_FALTANTE')) add('faltante');
    if (RE.emoji.test(ln)) add(esCV ? 'emoji_b' : 'emoji_a');
    if (RE.voseo.test(ln)) add('voseo');
    if (RE.disc.test(ln) || RE.priv2.test(ln) || RE.salario.test(ln)) add('privado');
    if (esWeb && RE.tel.test(ln)) add('telefono');
    for (const m of ln.matchAll(RE.fuente)) {
      const v = m[1];
      if (/\.md|profile_raw/i.test(v)) add('fuente_md', v);
      else if (!PERMITIDAS.some(p => v.toLowerCase().includes(p.toLowerCase()))) add('fuente_no', v);
    }
    if (esCopy && RE.vacia.test(ln)) add('vacia');
    if (RE.metrica.test(ln)) add('metrica');
    if (RE.nacion.test(ln)) add('nacion');
    if (RE.py.test(ln) && RE.nivel.test(ln)) add('python');
    for (const m of ln.matchAll(RE.cifra)) {
      const u = /sku/i.test(m[2]) ? 'SKUs' : 'años';
      if (u === 'SKUs' && m[1].replace(/\D/g, '') === '7000' && /inicial|inicia|central|nave/i.test(ln)) continue; // +7.000 válido como proyecto inicial
      out.push({ r: 'cifra', l, u, v: m[1].replace(/\D/g, ''), t: m[0].trim() });
    }
  });
  if (rel === 'web/dist/index.html') {
    const t = RE.title.exec(txt), d = RE.desc.exec(txt);
    if (t && [...t[1].trim()].length > 60) out.push({ r: 'seo_title', l: 1, t: t[1].trim().slice(0, 40) });
    if (d && [...d[1].trim()].length > 155) out.push({ r: 'seo_desc', l: 1, t: d[1].trim().slice(0, 40) });
  }
  return out;
}

function main() {
  const t0 = Date.now();
  let cache = { version: QA_VERSION, files: {} };
  if (!SIN_CACHE) {
    try { const c = JSON.parse(fs.readFileSync(CACHE, 'utf8')); if (c.version === QA_VERSION) cache = c; } catch (_) { /* sin caché */ }
  }
  let archivos = [...new Set(FUENTES_GLOBS.flatMap(expandir))];
  if (SOLO) archivos = archivos.filter(f => f === SOLO);
  const hall = []; let n = 0, deCache = 0, cambio = false;
  for (const f of archivos) {
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    if (Date.now() - t0 > MAX_MS) { console.error('ABORTADO: supera 5 s en ' + rel); process.exit(2); }
    const st = fs.statSync(f);
    if (st.size > MAX_BYTES) { console.log('[AVISO] omitido por tamaño (>300 KB): ' + rel); continue; }
    const txt = fs.readFileSync(f, 'utf8'), sha = crypto.createHash('sha1').update(txt).digest('hex');
    const c = cache.files[rel];
    let h;
    if (c && c.sha1 === sha) { h = c.h; deCache++; }
    else { h = escanear(txt, rel); cache.files[rel] = { sha1: sha, h }; cambio = true; }
    n++; h.forEach(x => hall.push({ ...x, rel }));
  }
  if (cambio) { try { fs.mkdirSync(path.dirname(CACHE), { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify(cache)); } catch (_) { /* caché opcional */ } }

  // Cifras: mismo concepto con valores distintos entre archivos
  const porU = {};
  hall.filter(x => x.r === 'cifra').forEach(x => { (porU[x.u] = porU[x.u] || new Set()).add(x.v); });
  const incons = new Set(Object.keys(porU).filter(u => porU[u].size > 1));
  const lista = hall.filter(x => x.r !== 'cifra' || incons.has(x.u));
  // PDFs de CV (solo comprobación de existencia)
  if (!SOLO) PDFS.forEach(v => { if (!fs.existsSync(path.join(ROOT, 'outputs', `cv_${v}_final.pdf`))) lista.push({ r: 'pdf', rel: 'outputs', l: 0, t: `cv_${v}_final.pdf` }); });

  const nivel = r => (PROD && REGLAS[r].p) ? REGLAS[r].p : REGLAS[r].n;
  const grupos = {};
  lista.forEach(x => { const k = nivel(x.r) + '|' + x.r; (grupos[k] = grupos[k] || []).push(x); });
  let bloquea = 0, aviso = 0; const lineas = [];
  Object.keys(grupos).sort().forEach(k => {
    const [nv, r] = k.split('|'), g = grupos[k];
    nv === 'BLOQUEA' ? bloquea += g.length : aviso += g.length;
    let msg = REGLAS[r].m;
    if (r === 'cifra') msg += ' (' + [...incons].map(u => u + ': ' + [...porU[u]].join(' vs ')).join('; ') + ')';
    const loc = g.slice(0, 3).map(x => x.rel + ':' + x.l + (x.v ? '=' + x.v : '')).join(', ');
    lineas.push(`[${nv}] (${g.length}) ${msg} - ${loc}${g.length > 3 ? ' ...+' + (g.length - 3) + ' más' : ''}`);
  });
  lineas.slice(0, 40).forEach(l => console.log(l));
  console.log(`Resumen${PROD ? ' (--prod)' : ''}: ${n} archivos revisados (${deCache} desde caché) en ${Date.now() - t0} ms. ${bloquea} BLOQUEA, ${aviso} AVISO.`);
  if (!SOLO && n < MIN_ARCHIVOS) { console.error(`ERROR: solo ${n} archivos revisados (mínimo ${MIN_ARCHIVOS}). Revisa FUENTES_GLOBS.`); process.exit(1); }
  process.exit(bloquea > 0 ? 1 : 0);
}
main();