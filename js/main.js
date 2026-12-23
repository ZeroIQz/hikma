(function () {
  function initCardGlows(cards) {
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--y', `${e.clientY - rect.top}px`);
      });
    });
  }

  function initCopyright(yearEl) {
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const app = window.HikmaApp;
    app.initTheme(document.getElementById('theme-toggle'));
    app.initLanguage(document.getElementById('lang-toggle'));
    initCardGlows(document.querySelectorAll('.card'));
    initCopyright(document.getElementById('copyright-year'));
    app.initPhysicsCanvas(document.getElementById('ziq-hero-canvas'));
  });
})();
