/* pedido.js | Línea de proceso, estados, panel, trazabilidad, tema y contadores. Sin dependencias. */
(() => {
  const R = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, fmt = new Intl.NumberFormat('es-ES');

  function init() {
    // Tema: ceniza (oscuro, por defecto) / plano (claro), con revelado circular
    const tema = $('#tema');
    if (tema) tema.addEventListener('click', e => {
      const n = R.dataset.tema === 'plano' ? 'ceniza' : 'plano';
      const set = () => { R.dataset.tema = n; try { localStorage.setItem('tema', n); } catch (_) {} };
      if (!document.startViewTransition || reduce) return set();
      const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(set).ready.then(() => R.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'ease-in', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    });

    // Trazabilidad: cada cifra con data-fuente muestra su origen
    const botonesTraza = $$('#traza, #traza-movil');
    document.body.classList.add('traza');
    botonesTraza.forEach(b => b.setAttribute('aria-pressed', 'true'));
    botonesTraza.forEach(btn => {
      btn.addEventListener('click', e => {
        const on = document.body.classList.toggle('traza');
        botonesTraza.forEach(b => b.setAttribute('aria-pressed', on));
      });
    });
    const fb = $('#fuente');
    const mostrar = e => { const f = e.target.closest && e.target.closest('[data-fuente]'); if (f && fb) fb.textContent = 'Fuente: ' + f.dataset.fuente; };
    document.addEventListener('pointerover', mostrar); document.addEventListener('focusin', mostrar); document.addEventListener('click', mostrar);

    // Línea de proceso
    const plano = $('.plano'), barra = $('.riel b'), est = $('#estado'), sts = $$('.st');
    if (!plano || !barra || !sts.length) return;
    const upd = () => { barra.style.height = Math.max(0, innerHeight * .35 - plano.getBoundingClientRect().top) + 'px'; };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();

    // Panel lateral generado a partir de las estaciones
    const ol = $('.panel ol');
    const getT = key => (window.i18nData && window.i18nData[window.i18n.getCurrentLang()] && window.i18nData[window.i18n.getCurrentLang()][key]) || key;
    const textoPanel = s => {
      const cod = s.dataset.cod ? s.dataset.cod + ' ' : '';
      const name = getT(s.dataset.nombreKey || s.dataset.nombre);
      return (cod + name).trim();
    };
    if (ol) sts.forEach(s => { const li = document.createElement('li'), a = document.createElement('a'); a.href = '#' + s.id; a.textContent = textoPanel(s); li.append(a); ol.append(li); s._li = li; });
    // i18n-core puede llamar a window.pedidoRefrescar() tras cambiar de idioma
    window.pedidoRefrescar = () => { 
      sts.forEach(s => { if (s._li) s._li.firstChild.textContent = textoPanel(s); }); 
      const a = $('.st.act'); 
      if (a && est) {
        const pref = getT(est.dataset.prefKey || est.dataset.pref);
        const status = getT(a.dataset.estKey || 'ui.' + a.dataset.est);
        est.textContent = pref + ' ' + status;
      }
    };

    // Contadores con formato es-ES
    if (!reduce) $$('.n[data-n]').forEach(n => { n.textContent = '+0'; });
    const io = new IntersectionObserver(es => es.forEach(x => {
      if (!x.isIntersecting) return;
      const s = x.target;
      sts.forEach(o => { o.classList.remove('act'); if (o._li) o._li.classList.remove('act'); });
      s.classList.add('act'); if (s._li) s._li.classList.add('act');
      if (est) {
        const pref = getT(est.dataset.prefKey || est.dataset.pref || '');
        const status = getT(s.dataset.estKey || s.dataset.est || '');
        est.textContent = pref + ' ' + status;
      }
      s.querySelectorAll('.n[data-n]').forEach(n => {
        if (n.dataset.hecho) return; n.dataset.hecho = 1;
        const v = +n.dataset.n;
        if (reduce) { n.textContent = '+' + fmt.format(v); return; }
        const t0 = performance.now();
        (function f(t) { const k = Math.min((t - t0) / 1100, 1); n.textContent = '+' + fmt.format(Math.round(v * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); })(t0);
      });
    }), { rootMargin: '-35% 0px -64% 0px' });
    sts.forEach(s => io.observe(s));

    // Fallback de las celdas cuando el navegador no soporta scroll-driven animations
    if (!CSS.supports('animation-timeline', 'view()')) {
      const co = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); co.unobserve(x.target); } }), { threshold: .2 });
      $$('.celda').forEach(c => co.observe(c));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
