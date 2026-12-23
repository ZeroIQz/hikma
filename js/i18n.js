(function () {
  const app = (window.HikmaApp = window.HikmaApp || {});

  const META_COPY = {
    ar: {
      title: 'بوابة كلية الحكمة الجامعة الرقمية',
      desc: 'الدليل الرسمي لقنوات التواصل الاجتماعي والخدمات الطلابية لكلية الحكمة الجامعة. تابع آخر الأخبار، خطوط النقل، والسكن الجامعي.'
    },
    en: {
      title: 'Al-Hikma University Digital Portal',
      desc: 'Official social media and student services directory for Al-Hikma University College. Find news, transportation routes, and student housing.'
    }
  };

  function applyLanguage(toggleEl, lang) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    document.body.setAttribute('dir', dir);

    if (toggleEl) {
      toggleEl.classList.remove('active-ar', 'active-en');
      toggleEl.classList.add(`active-${lang}`);

      const buttons = toggleEl.querySelectorAll('.lang-btn');
      buttons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
      });
    }

    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    const copy = META_COPY[lang] || META_COPY.ar;
    document.title = copy.title;
    const metaDesc = document.getElementById('meta-desc');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.desc);
    }
  }

  app.initLanguage = function (toggleEl) {
    applyLanguage(toggleEl, app.state.lang);

    if (!toggleEl) return;

    toggleEl.addEventListener('click', (e) => {
      const clickedBtn = e.target.closest('.lang-btn');
      if (!clickedBtn) return;

      const newLang = clickedBtn.getAttribute('data-lang');
      if (newLang && newLang !== app.state.lang) {
        app.setLangState(newLang);
        applyLanguage(toggleEl, newLang);
      }
    });
  };
})();
