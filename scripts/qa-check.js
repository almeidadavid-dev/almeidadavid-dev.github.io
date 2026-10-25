const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = process.cwd();

const BLOQUEA_VOSEO = ['vos', 'tenés', 'querés', 'podés', 'sabés', 'pagás', 'despachás', 'hacés', 'decís', 'vení', 'mirá', 'fijate', 'laburo'];

const AVISO_FRASES = [
  'líder', 'experto en', 'apasionado', 'proactivo',
  'innovador', 'disruptivo', 'excelente', 'rockstar', 'ninja',
  'sinergia', 'orientado a resultados', 'alto rendimiento', 'de primer nivel', 'a medida'
];

const CIFRA_RE = /([+\d][\d.,]*)\s*(SKUs?|años|clientes|proyectos)/gi;
const METRICA_RE = /(PageSpeed|Lighthouse)[^\d]{0,40}?(\d{1,3})/gi;
const DATO_FALTANTE_RE = /\[\[DATO_FALTANTE/;
const EMOJI_RE = /\p{Extended_Pictographic}/u;

const FUENTES_VALIDA = ['GESIN 2016-22', 'As Café 2019', 'Quota 2022-24', 'Fabrikios', 'Trazio', 'profile_raw.md'];

const FILES = [
  'context/profile_raw.md',
  'context/brand_briefing.md',
  'context/contenido/content_blocks.md',
  'cv/variants'
];

const AVISO_FILES = [
  'context/contenido/linkedin_copy.md',
  'web/assets/js/i18n-data.js'
];

const findings = [];
let soloPath = null;
const si = process.argv.indexOf('--solo');
if (si !== -1 && process.argv[si + 1]) soloPath = path.resolve(process.argv[si + 1]);

function relOf(p) { return path.relative(ROOT, p); }

function collect(dir, base, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '_archivo' || e.name === 'dist') continue;
    const full = path.join(dir, e.name);
    const rel = path.join(base, e.name);
    if (e.isDirectory()) collect(full, rel, out);
    else if (e.isFile()) {
      if (rel.endsWith('package-lock.json') || rel === 'web/assets/css/output.css') continue;
      out.push(rel);
    }
  }
}

function collectFiles() {
  const out = [];
  for (const entry of FILES) {
    const full = path.resolve(ROOT, entry);
    if (!fs.existsSync(full)) continue;
    const st = fs.statSync(full);
    if (st.isFile()) out.push(path.relative(ROOT, full));
    else if (st.isDirectory()) collect(full, entry, out);
  }
  const headBase = 'web/componentes/head-base.html';
  const indexPath = 'web/index.html';
  if (fs.existsSync(path.resolve(ROOT, indexPath))) out.push(path.relative(ROOT, path.resolve(ROOT, indexPath)));
  else if (fs.existsSync(path.resolve(ROOT, headBase))) out.push(path.relative(ROOT, path.resolve(ROOT, headBase)));
  return out;
}

function getGitModifiedFiles() {
  try {
    const gitDir = path.join(ROOT, '.git');
    if (!fs.existsSync(gitDir)) return null;

    execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
    
    const diffFiles = execSync('git diff --name-only HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
    const diffCached = execSync('git diff --name-only --cached', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
    const untracked = execSync('git ls-files --others --exclude-standard', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
    
    const all = [...new Set([...diffFiles, ...diffCached, ...untracked])];
    
    return all.filter(f => fs.existsSync(path.resolve(ROOT, f)) && 
                          !f.includes('node_modules') && 
                          !f.includes('dist') &&
                          !f.endsWith('package-lock.json'));
  } catch (e) {
    return null; // No es repo git o hubo error, fallback a collectFiles
  }
}

function add(kind, rel, line, msg) {
  findings.push({ kind, rel, line: line || 0, msg });
}

function esPublico(rel) {
  return rel.startsWith('web/') || rel.startsWith('context/contenido/') || rel.startsWith('cv/variants/') || rel.startsWith('outputs/');
}

function readLines(rel) {
  const p = path.resolve(ROOT, rel);
  if (!fs.existsSync(p)) return null;
  const content = fs.readFileSync(p, 'utf8');
  return { p, rel, content, lines: content.split(/\r?\n/) };
}

function checkFile(rel) {
  rel = rel.replace(/\\/g, '/');
  const data = readLines(rel);
  if (!data) return;
  const text = data.content;
  const lines = data.lines;

  const publico = esPublico(rel);

  // 1. DATO_FALTANTE (solo en público o siempre? Requisito: no bloquear profile_raw.md)
  if (publico && text.includes('[[DATO_FALTANTE')) {
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('[[DATO_FALTANTE')) add('BLOQUEA', rel, i + 1, 'contiene [[DATO_FALTANTE sin resolver');
      }
  }

  // 2. Patrones BLOQUEA: DISC, psicosocial, disputa(s), 32.000, 42.000, [PRIVADO (SOLO EN PÚBLICO)
  if (publico) {
    const bloqueaPatterns = [
      { re: /\bDISC\b/gi, label: 'DISC' },
      { re: /\bpsicosocial\b/gi, label: 'psicosocial' },
      { re: /\bdisputa(s)?\b/gi, label: 'disputa(s)' },
      { re: /32\.000/g, label: '32.000' },
      { re: /42\.000/g, label: '42.000' },
      { re: /\[PRIVADO/g, label: '[PRIVADO' }
    ];

    for (const pat of bloqueaPatterns) {
      pat.re.lastIndex = 0;
      let m;
      while ((m = pat.re.exec(text)) !== null) {
        const linea = text.substring(0, m.index).split(/\r?\n/).length;
        add('BLOQUEA', rel, linea, 'contiene término restringido/privado: "' + pat.label + '"');
      }
    }

    // 3. Teléfono "+53" en web o contenido
    if (rel.startsWith('web/') || rel.startsWith('context/contenido')) {
      const phone53Re = /\+53(?=\s|\d)/g;
      phone53Re.lastIndex = 0;
      let m;
      while ((m = phone53Re.exec(text)) !== null) {
        const linea = text.substring(0, m.index).split(/\r?\n/).length;
        add('BLOQUEA', rel, linea, 'contiene teléfono (+53) prohibido en web y contenido corporativo');
      }
    }
  }

  // 4. Chequeo data-fuente en componentes
  if (rel.startsWith('web/componentes/')) {
    const fuenteRe = /data-fuente=["']([^"']+)["']/g;
    let m;
    while ((m = fuenteRe.exec(text)) !== null) {
      const src = m[1];
      const matchFound = FUENTES_VALIDA.some(f => src.includes(f));
      if (!matchFound) {
        const linea = text.substring(0, m.index).split(/\r?\n/).length;
        add('BLOQUEA', rel, linea, 'data-fuente no válido: "' + src + '"');
      }
    }
  }
}

function checkSeo(rel) {
  const data = readLines(rel);
  if (!data) return;
  const text = data.content;
  const titleM = text.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM && titleM[1].trim().length > 60) {
    add('BLOQUEA', rel, 1, '<title> supera 60 caracteres (' + titleM[1].trim().length + ')');
  }
  const descM = text.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i);
  if (descM && descM[1].trim().length > 155) {
    add('BLOQUEA', rel, 1, '<meta name="description"> supera 155 caracteres (' + descM[1].trim().length + ')');
  }
}

function main() {
  let files;
  if (soloPath) {
    const rel = path.relative(ROOT, soloPath);
    if (!fs.existsSync(soloPath)) {
      console.error('[ERROR] archivo no encontrado: ' + rel);
      process.exit(2);
    }
    files = [rel];
  } else {
    const gitFiles = getGitModifiedFiles();
    if (gitFiles !== null) {
      if (gitFiles.length === 0) {
        console.log('[QA] No se detectaron archivos modificados en git.');
        process.exit(0);
      }
      files = gitFiles;
      console.log('[QA] Validando ' + files.length + ' archivo(s) modificado(s) según git.');
    } else {
      files = collectFiles();
    }
  }
  for (const f of files) checkFile(f);
  const seoFile = fs.existsSync(path.resolve(ROOT, 'web/dist/index.html')) ? 'web/dist/index.html' : 'web/componentes/head-base.html';
  checkSeo(seoFile);

  let nBloquea = 0, nAviso = 0;
  
  // Agrupar findings por tipo y mensaje/término
  const grouped = {};
  for (const f of findings) {
    const key = f.kind + '::' + f.msg;
    if (!grouped[key]) grouped[key] = { kind: f.kind, msg: f.msg, items: [] };
    grouped[key].items.push(f);
  }

  for (const key of Object.keys(grouped)) {
    const g = grouped[key];
    const total = g.items.length;
    console.log('[' + g.kind + '] (' + total + ' ocurrencia' + (total > 1 ? 's' : '') + ') ' + g.msg);
    const shown = g.items.slice(0, 3);
    for (const item of shown) {
      console.log('  - ' + item.rel + (item.line ? ':' + item.line : ''));
    }
    if (total > 3) {
      console.log('  - ... +' + (total - 3) + ' más');
    }
    if (g.kind === 'BLOQUEA') nBloquea += total;
    else nAviso += total;
  }

  console.log('Resumen: ' + nBloquea + ' BLOQUEA, ' + nAviso + ' AVISO en ' + files.length + ' archivo(s) revisado(s).');
  process.exit(nBloquea > 0 ? 1 : 0);
}

main();
