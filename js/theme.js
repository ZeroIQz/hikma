(function () {
  const app = (window.HikmaApp = window.HikmaApp || {});

  function updateThemeSwitcherUI(toggleEl, theme) {
    if (!toggleEl) return;

    toggleEl.classList.remove('active-dark', 'active-light');
    toggleEl.classList.add(`active-${theme}`);

    const buttons = toggleEl.querySelectorAll('.theme-btn');
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
    });
  }

  function syncTooltipTheme(theme) {
    const fx = window.SakugaFX;
    if (!fx) return;
    fx.tune.theme = 'Manga Ink';
    fx.tune.accent = theme === 'light' ? '#0f2344' : '#d4af37';
    fx.applyTune();
    if (theme !== 'light') {
      fx.P.fill = '#1a1c23';
      fx.P.shade = '#252831';
      fx.P.shadeDeep = '#d4af37';
      fx.P.line = '#e2e8f0';
      fx.P.ink = '#d4af37';
      fx.P.sfx = ['#1a1c23', '#d4af37'];
    }
    const s = document.documentElement.style;
    s.removeProperty('--sk-ink');
    s.removeProperty('--sk-soft');
    s.removeProperty('--sk-pri');
    s.removeProperty('--sk-acc');
    s.removeProperty('--sk-dim');
  }

  function applyTheme(toggleEl, theme, isInitialLoad = false) {
    const htmlEl = document.documentElement;
    const commit = () => {
      htmlEl.classList.toggle('light-theme', theme === 'light');
      app.saveTheme(theme);
      updateThemeSwitcherUI(toggleEl, theme);
      syncTooltipTheme(theme);
    };

    if (!isInitialLoad && document.startViewTransition) {
      const toDark = theme === 'dark';
      htmlEl.classList.toggle('theme-transitioning-to-dark', toDark);
      htmlEl.classList.toggle('theme-transitioning-to-light', !toDark);

      const transition = document.startViewTransition(commit);
      transition.finished.finally(() => {
        htmlEl.classList.remove(
          'theme-transitioning-to-dark',
          'theme-transitioning-to-light'
        );
      });
    } else {
      commit();
    }
  }

  app.initTheme = function (toggleEl) {
    applyTheme(toggleEl, app.state.theme, true);

    if (!toggleEl) return;

    toggleEl.addEventListener('click', (e) => {
      const clickedBtn = e.target.closest('.theme-btn');
      if (!clickedBtn) return;

      const newTheme = clickedBtn.getAttribute('data-theme');
      if (newTheme) {
        applyTheme(toggleEl, newTheme);
      }
    });
  };
})();
