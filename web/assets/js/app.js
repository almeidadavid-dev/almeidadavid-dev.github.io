/**
 * @file app.js
 * @description Lógica global y gestor de arranque a prueba de timing para el portafolio estático.
 */

function ready(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

ready(() => {
  console.log('🚀 Portafolio técnico de David Almeida inicializado correctamente.');

  // Event Delegation para interacciones UI (Menú móvil y Dropdowns)
  document.addEventListener('click', (e) => {
    // 1. Control del menú móvil
    const menuToggle = e.target.closest('[data-mobile-menu-toggle]');
    const navMenu = document.querySelector('[data-nav-menu]');
    
    if (menuToggle && navMenu) {
      navMenu.classList.toggle('hidden');
      return;
    }

    // Cerrar menú móvil al hacer click en cualquier enlace de navegación móvil
    if (navMenu && !navMenu.classList.contains('hidden')) {
      const navLink = e.target.closest('[data-nav-menu] a');
      if (navLink) {
        navMenu.classList.add('hidden');
      }
    }

    // 2. Cerrar dropdown de detalles CV al hacer click fuera
    const cvDetails = document.querySelector('header details[open]');
    if (cvDetails && !cvDetails.contains(e.target)) {
      cvDetails.removeAttribute('open');
    }
  });
});
