/* lente.js | Lente de perfil: atenúa, reordena y resalta el CV recomendado. */
(() => {
  const set = v => {
    document.body.dataset.lente = v;
    document.querySelectorAll('[data-lente-btn]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lenteBtn === v));
    try { sessionStorage.setItem('lente', v); } catch (_) {}
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-lente-btn]'); if (b) set(b.dataset.lenteBtn); });
  const init = () => { let v = 'todo'; try { v = sessionStorage.getItem('lente') || v; } catch (_) {} set(v); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
