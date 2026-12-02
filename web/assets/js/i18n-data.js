/**
 * @file i18n-data.js
 * @description Loader universal (Node.js + Browser).
 * En Node.js: exporta via module.exports para uso de compilar.js.
 * En Browser: fetch de assets/data/es.json y en.json, expone window.i18nData.
 *
 * La API expuesta es un objeto aplanado: i18nData.es["hero.title"], etc.
 * los componentes HTML consumen vía data-i18n="hero.title".
 *
 * Fuente única de verdad: web/assets/data/*.json
 */

function loadJSON(file) {
  const fs = require('fs');
  const path = require('path');
  const DATA_DIR = path.resolve(__dirname, '..', 'data');
  const p = path.join(DATA_DIR, file);
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function flatten(obj, prefix, acc) {
  acc = acc || {};
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    const fullKey = prefix ? prefix + '.' + key : key;
    if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
      flatten(val, fullKey, acc);
    } else {
      acc[fullKey] = val;
    }
  }
  return acc;
}

function buildI18n() {
  const esRaw = loadJSON('es.json');
  const enRaw = loadJSON('en.json');
  return {
    es: flatten(esRaw),
    en: flatten(enRaw)
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = buildI18n();
} else if (typeof window !== 'undefined') {
  // Browser: fetch JSON files and assign to window.i18nData
  window.i18nData = { es: {}, en: {} };
  window.i18nReady = false;

  const langPrefix = './assets/data/';
  const promises = ['es.json', 'en.json'].map(langFile =>
    fetch(langPrefix + langFile)
      .then(r => r.json())
      .then(raw => ({ lang: langFile.replace('.json', ''), data: flatten(raw) }))
  );

  Promise.all(promises).then(results => {
    results.forEach(({ lang, data }) => {
      window.i18nData[lang] = data;
    });
    window.i18nReady = true;
    window.dispatchEvent(new Event('i18nReady'));
  }).catch(err => {
    console.error('[i18n-data.js] Error cargando diccionarios:', err);
  });
}
