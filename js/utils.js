/* ============================================
   ManyToOne Community - Utilidades
   Funciones compartidas para todo el sitio
   ============================================ */

// Esperar a que el DOM esté listo
function onReady(callback) {
  if (document.readyState !== 'loading') {
    callback();
  } else {
    document.addEventListener('DOMContentLoaded', callback);
  }
}

// Obtener elemento(s)
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Agregar evento a múltiples elementos
function on(selector, event, handler) {
  const elements = $$(selector);
  elements.forEach((el) => el.addEventListener(event, handler));
}

// Crear elemento con clases
function createElement(tag, className, content) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content) el.innerHTML = content;
  return el;
}

// Verificar si elemento tiene clase
function hasClass(el, className) {
  return el.classList.contains(className);
}

// Agregar clase
function addClass(el, className) {
  if (el) el.classList.add(className);
}

// Remover clase
function removeClass(el, className) {
  if (el) el.classList.remove(className);
}

// Toggle clase
function toggleClass(el, className) {
  if (el) el.classList.toggle(className);
}

// Scroll suave a elemento
function scrollTo(elementId) {
  const element = $(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Scroll a x posición
function scrollToPosition(x) {
  window.scrollTo({ top: x, behavior: 'smooth' });
}

// Obtener posición del scroll
function getScrollPosition() {
  return window.scrollY || window.pageYOffset;
}

// Escuchar scroll
function onScroll(callback) {
  window.addEventListener('scroll', callback, false);
}

// Verificar si elemento está en viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
         rect.bottom >= 0;
}

// Cerrar menú móvil cuando se hace click en un link
function closeMobileMenu() {
  const toggle = $('.navbar-toggle');
  const mobileNav = $('.navbar-mobile');
  if (mobileNav && toggle) {
    removeClass(mobileNav, 'active');
    removeClass(toggle, 'active');
  }
}

// Cerrar menú al hacer click en un link
function setupLinkClickHandlers() {
  const links = $$('.navbar-mobile a');
  links.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

// Detectar scroll en navbar
function setupNavbarScroll() {
  const navbar = $('.navbar');
  if (!navbar) return;

  onScroll(() => {
    if (getScrollPosition() > 50) {
      addClass(navbar, 'scrolled');
    } else {
      removeClass(navbar, 'scrolled');
    }
  });
}

// Log para debugging
function log(...args) {
  console.log('[MTO Community]', ...args);
}

// Exportar para uso global
window.MTO = {
  onReady,
  $,
  $$,
  on,
  createElement,
  hasClass,
  addClass,
  removeClass,
  toggleClass,
  scrollTo,
  scrollToPosition,
  getScrollPosition,
  onScroll,
  isInViewport,
  closeMobileMenu,
  setupLinkClickHandlers,
  setupNavbarScroll,
  log
};
