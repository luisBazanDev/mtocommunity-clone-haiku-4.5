/* ============================================
   ManyToOne Community - Navbar
   ============================================ */

MTO.onReady(() => {
  // Elementos
  const toggle = MTO.$('.navbar-toggle');
  const mobileNav = MTO.$('.navbar-mobile');

  if (!toggle || !mobileNav) return;

  // Abrir/cerrar menú móvil
  toggle.addEventListener('click', () => {
    MTO.toggleClass(mobileNav, 'active');
    MTO.toggleClass(toggle, 'active');
  });

  // Cerrar menú cuando se hace click en un link
  MTO.setupLinkClickHandlers();

  // Cerrar menú cuando se hace click fuera
  document.addEventListener('click', (e) => {
    // Si está abierto y no es el toggle ni el menú, cerrar
    if (MTO.hasClass(mobileNav, 'active') && 
        e.target !== toggle && 
        !mobileNav.contains(e.target)) {
      MTO.closeMobileMenu();
    }
  });

  // Scroll en navbar
  MTO.setupNavbarScroll();

  // Scroll suave en links de anclaje
  const links = MTO.$$('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href');
      MTO.scrollTo(target);
    });
  });
});
