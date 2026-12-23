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

  function applyTheme(toggleEl, theme, isInitialLoad = false) {
    const htmlEl = document.documentElement;
    const commit = () => {
      htmlEl.classList.toggle('light-theme', theme === 'light');
      app.saveTheme(theme);
      updateThemeSwitcherUI(toggleEl, theme);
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
