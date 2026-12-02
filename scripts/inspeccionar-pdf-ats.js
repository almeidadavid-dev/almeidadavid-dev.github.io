/* inspeccionar-pdf-ats.js
 * Auditoría binaria de extracción de texto ATS para los PDFs en outputs/*.pdf.
 *
 * Simula el motor de parseo de un sistema ATS (Workday, Taleo, Greenhouse, InfoJobs):
 * 1. Descomprime flujos de objetos PDF (zlib FlateDecode).
 * 2. Parsea las tablas CMap ToUnicode (/CIDInit) asociadas a las fuentes incrustadas.
 * 3. Reconstruye el texto continuo de los bloques de texto (BT...ET / Tj / TJ).
 * 4. Valida la presencia de datos de contacto, palabras clave críticas y ausencia de corrupción.
 *
 * Uso: node scripts/inspeccionar-pdf-ats.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const OUTPUTS_DIR = path.join(ROOT, 'outputs');

const PRUEBAS_VARIANTE = [
  {
    archivo: 'cv_contable_final.pdf',
    label: 'Contable / Financiero',
    keywords: [
      'DAVID ALMEIDA',
      'dalmeida.cu@gmail.com',
      '+53 53200426',
      'Contabilidad y Finanzas',
      'Odoo',
      'auditoría',
      'inventarios',
      'SKUs',
      'márgenes',
      'escandallos',
      'cash flow',
      'tesorería'
    ]
  },
  {
    archivo: 'cv_hibrido_final.pdf',
    label: 'Híbrido / Operaciones',
    keywords: [
      'DAVID ALMEIDA',
      'dalmeida.cu@gmail.com',
      '+53 53200426',
      'WooCommerce',
      'Odoo',
      'inventarios',
      'SKUs',
      'pricing',
      'escandallos',
      'CorelDRAW',
      'Silhouette',
      'operaciones'
    ]
  },
  {
    archivo: 'cv_creativo_final.pdf',
    label: 'Creativo / Frontend',
    keywords: [
      'DAVID ALMEIDA',
      'dalmeida.cu@gmail.com',
      '+53 53200426',
      'HTML5',
      'Tailwind CSS',
      'Vanilla JS',
      'WooCommerce',
      'CorelDRAW',
      'm²',
      'Node.js',
      'frontend',
      'SEO'
    ]
  }
];

function parseToUnicodeCMap(cmapStream) {
  const cmap = {};
  
  // 1. Single character mappings: beginbfchar ... endbfchar
  const bfcharBlocks = cmapStream.match(/beginbfchar[\s\S]*?endbfchar/g) || [];
  for (const block of bfcharBlocks) {
    const lines = block.split('\n');
    for (const line of lines) {
      const m = line.match(/<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>/);
      if (m) {
        const src = parseInt(m[1], 16);
        const dstHex = m[2];
        let dstStr = '';
        for (let i = 0; i < dstHex.length; i += 4) {
          dstStr += String.fromCharCode(parseInt(dstHex.substr(i, 4), 16));
        }
        cmap[src] = dstStr;
      }
    }
  }

  // 2. Range mappings: beginbfrange ... endbfrange
  const bfrangeBlocks = cmapStream.match(/beginbfrange[\s\S]*?endbfrange/g) || [];
  for (const block of bfrangeBlocks) {
    const lines = block.split('\n');
    for (const line of lines) {
      const m = line.match(/<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>/);
      if (m) {
        const start = parseInt(m[1], 16);
        const end = parseInt(m[2], 16);
        const dstStart = parseInt(m[3], 16);
        for (let c = start; c <= end; c++) {
          cmap[c] = String.fromCharCode(dstStart + (c - start));
        }
      }
    }
  }

  return cmap;
}

function extraerTextoPdf(rutaPdf) {
  if (!fs.existsSync(rutaPdf)) return null;
  const buf = fs.readFileSync(rutaPdf);

  // Extraer y descomprimir todos los streams PDF
  const streams = [];
  let idx = 0;
  while ((idx = buf.indexOf('stream', idx)) !== -1) {
    const endIdx = buf.indexOf('endstream', idx);
    if (endIdx === -1) break;
    let start = idx + 6;
    if (buf[start] === 13) start++;
    if (buf[start] === 10) start++;
    const streamBuf = buf.subarray(start, endIdx);
    let inflated;
    try { inflated = zlib.inflateSync(streamBuf); } catch (_) {}
    if (!inflated) {
      try { inflated = zlib.unzipSync(streamBuf); } catch (_) {}
    }
    if (inflated) streams.push(inflated.toString('latin1'));
    idx = endIdx + 9;
  }

  // Unificar las tablas ToUnicode CMap de las fuentes del PDF
  const cmapGlobal = {};
  for (const s of streams) {
    if (s.includes('begincmap') || s.includes('ToUnicode')) {
      Object.assign(cmapGlobal, parseToUnicodeCMap(s));
    }
  }

  // Decodificar bloques de texto (BT ... ET)
  let textoExtraido = '';
  for (const s of streams) {
    if (!s.includes('BT')) continue;
    const btBlocks = s.match(/BT[\s\S]*?ET/g) || [];
    for (const block of btBlocks) {
      const instrRegex = /<([0-9A-Fa-f]+)>\s*Tj|\[([\s\S]*?)\]\s*TJ/g;
      let match;
      while ((match = instrRegex.exec(block)) !== null) {
        if (match[1]) {
          const hex = match[1];
          for (let i = 0; i < hex.length; i += 4) {
            const code = parseInt(hex.substr(i, 4), 16);
            textoExtraido += cmapGlobal[code] || '';
          }
        } else if (match[2]) {
          const inner = match[2];
          const hexes = inner.matchAll(/<([0-9A-Fa-f]+)>/g);
          for (const h of hexes) {
            const hex = h[1];
            for (let i = 0; i < hex.length; i += 4) {
              const code = parseInt(hex.substr(i, 4), 16);
              textoExtraido += cmapGlobal[code] || '';
            }
          }
        }
      }
      textoExtraido += ' ';
    }
    textoExtraido += '\n';
  }

  return textoExtraido;
}

function auditarPdfAts(config) {
  const rutaPdf = path.join(OUTPUTS_DIR, config.archivo);
  console.log(`\n📄 Auditando ATS: ${config.label} (${config.archivo})`);

  if (!fs.existsSync(rutaPdf)) {
    console.error(`  ❌ ERROR: No existe el archivo ${config.archivo}`);
    return false;
  }

  const tamanoKb = (fs.statSync(rutaPdf).size / 1024).toFixed(1);
  if (tamanoKb < 10) {
    console.error(`  ❌ ERROR: El archivo PDF es demasiado pequeño (${tamanoKb} KB), posible placeholder vacío.`);
    return false;
  }

  const texto = extraerTextoPdf(rutaPdf);
  if (!texto || texto.trim().length < 200) {
    console.error(`  ❌ ERROR: No se pudo extraer suficiente texto del PDF (${texto ? texto.length : 0} caracteres).`);
    return false;
  }

  function normalizarTextoAts(str) {
    return str
      .replace(/\uFB01/g, 'fi')
      .replace(/\uFB02/g, 'fl')
      .replace(/\uFB00/g, 'ff')
      .replace(/\uFB03/g, 'ffi')
      .replace(/\uFB04/g, 'ffl')
      .normalize('NFC')
      .toLowerCase();
  }

  const textoNormalizado = normalizarTextoAts(texto);
  let faltantes = 0;

  console.log(`  ✓ Tamaño: ${tamanoKb} KB | Texto extraído: ${texto.trim().length} caracteres`);

  for (const kw of config.keywords) {
    const encontrada = textoNormalizado.includes(kw.toLowerCase());
    if (encontrada) {
      console.log(`    ✅ Keyword "${kw}": Detectada por el parser ATS`);
    } else {
      console.error(`    ❌ Keyword "${kw}": NO detectada en el flujo de texto PDF`);
      faltantes++;
    }
  }

  if (faltantes === 0) {
    console.log(`  ✨ VEREDICTO: ${config.label} ➔ 100% APTO PARA ATS (0 palabras clave perdidas)`);
    return true;
  } else {
    console.error(`  ⚠️ VEREDICTO: ${config.label} ➔ BLOQUEADO (${faltantes} palabras clave no detectables)`);
    return false;
  }
}

function main() {
  console.log('====================================================');
  console.log('  AUDITORÍA BINARIA DE EXTRACCIÓN DE TEXTO ATS (PDF)');
  console.log('====================================================');

  let exitosos = 0;
  for (const cfg of PRUEBAS_VARIANTE) {
    if (auditarPdfAts(cfg)) exitosos++;
  }

  console.log('\n----------------------------------------------------');
  if (exitosos === PRUEBAS_VARIANTE.length) {
    console.log(`✅ ÉXITO TOTAL: ${exitosos}/${PRUEBAS_VARIANTE.length} CVs validados correctamente para escaneo ATS.`);
    process.exit(0);
  } else {
    console.error(`❌ FALLO: Solo ${exitosos}/${PRUEBAS_VARIANTE.length} CVs superaron la auditoría ATS.`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
} else {
  module.exports = { extraerTextoPdf, auditarPdfAts };
}
