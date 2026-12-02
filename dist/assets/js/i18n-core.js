/**
 * @file i18n-core.js
 * @description Motor de traducción ultraligero y vanilla JS para gestionar ES/EN y placeholders dinámicos.
 */

(function () {
  const STORAGE_KEY = 'david_portfolio_lang';
  let currentLang = 'es';

  function getStoredLang() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && (stored === 'es' || stored === 'en')) {
        return stored;
      }
    } catch (e) {
      // Ignorar error de localStorage
    }
    const browserLang = navigator.language || navigator.userLanguage;
    return browserLang && browserLang.startsWith('en') ? 'en' : 'es';
  }

  function setLang(lang) {
    if (lang !== 'es' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.setAttribute('lang', lang);
    translatePage();
    if (typeof window.pedidoRefrescar === 'function') window.pedidoRefrescar();
    
    // Disparar evento personalizado para componentes reactivos
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }

  function translatePage() {
    if (typeof i18nData === 'undefined' || Object.keys(i18nData[currentLang] || {}).length === 0) return;
    const dictionary = i18nData[currentLang];
    if (!dictionary) return;

    const elements = document.querySelectorAll('[data-i18n]');
    const currentYear = new Date().getFullYear();

    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      let text = dictionary[key];
      if (text) {
        // Reemplazar placeholders como {year}
        text = text.replace(/{year}/g, currentYear);

        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('placeholder')) {
            el.setAttribute('placeholder', text);
          }
        } else {
          el.innerHTML = text;
        }
      }
    });
  }

  function toggleLang() {
    setLang(currentLang === 'es' ? 'en' : 'es');
  }

  // Inicialización al cargar el DOM
  function init() {
    currentLang = getStoredLang();
    document.documentElement.setAttribute('lang', currentLang);
    if (window.i18nReady) {
      translatePage();
    } else {
      window.addEventListener('i18nReady', translatePage);
    }

    // Event delegation para botones de cambio de idioma [data-lang-toggle] o [data-set-lang]
    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-lang-toggle]');
      if (toggleBtn) {
        toggleLang();
        return;
      }
      const setBtn = e.target.closest('[data-set-lang]');
      if (setBtn) {
        const lang = setBtn.getAttribute('data-set-lang');
        setLang(lang);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.i18n = {
    setLang,
    toggleLang,
    getCurrentLang: () => currentLang,
    translatePage
  };
})();
