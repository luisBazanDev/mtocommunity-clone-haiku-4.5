/* ============================================
   ManyToOne Community - Team Cards Flip
   ============================================ */

MTO.onReady(() => {
  // Obtener todas las tarjetas de equipo
  const cards = MTO.$$('.team-card:not(.disabled)');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Toggle la clase flipped para voltear la tarjeta
      MTO.toggleClass(card, 'flipped');
    });

    // También flip con Enter/Space en teclado
    card.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        MTO.toggleClass(card, 'flipped');
      }
    });

    // Hacer clickeable con teclado
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Click para voltear');
  });

  // Efecto hover en staff cards
  const staffCards = MTO.$$('.staff-card');
  staffCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      MTO.addClass(card, 'hover');
    });
    card.addEventListener('mouseleave', () => {
      MTO.removeClass(card, 'hover');
    });
  });
});
