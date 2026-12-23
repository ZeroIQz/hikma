(function () {
  const app = (window.HikmaApp = window.HikmaApp || {});

  app.state = {
    lang: 'ar',
    theme: localStorage.getItem('theme') || 'light'
  };

  app.saveTheme = function (theme) {
    app.state.theme = theme;
    localStorage.setItem('theme', theme);
  };

  app.setLangState = function (lang) {
    app.state.lang = lang;
  };
})();
