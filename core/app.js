(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const levelWords = () => (window.DATA.words || []).filter((w) => w.level === HSK.currentLevel);

  function levelCode() {
    return (HSK.levelEntry(HSK.currentLevel) || {}).code || 'HSK' + HSK.currentLevel;
  }

  function i18nVars() {
    return { level: levelCode(), count: levelWords().length };
  }

  function applyI18n() {
    const vars = i18nVars();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = HSK.t(el.dataset.i18n, vars);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = HSK.t(el.dataset.i18nHtml, vars);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', HSK.t(el.dataset.i18nPlaceholder, vars));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', HSK.t(el.dataset.i18nAria, vars));
    });
    document.title = HSK.t('app.title', vars);
  }

  function updateProgress() {
    const wrap = HSK.el('progressWrap');
    const bar = HSK.el('progressBar');
    const text = HSK.el('progressText');
    if (!wrap || !bar || !text) return;
    const levelIds = new Set(levelWords().map((w) => w.id));
    const total = levelIds.size;
    const done = Object.keys(HSK.store.get('learned', {})).filter((id) => levelIds.has(id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    bar.style.width = pct + '%';
    text.textContent = HSK.t('app.progressText', { done, count: total, pct });
    wrap.setAttribute('aria-valuenow', String(done));
    wrap.setAttribute('aria-valuemax', String(total));
  }

  function resetProgress() {
    if (!window.confirm(HSK.t('app.confirmReset'))) return;
    HSK.store.reset('learned');
    updateProgress();
    HSK.router.rerender();
  }

  function exportProgress() {
    const blob = new Blob([HSK.store.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hsk-progress-v2.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      if (HSK.store.importJSON(String(reader.result))) {
        updateProgress();
        HSK.router.rerender();
      } else {
        window.alert(HSK.t('app.importError'));
      }
    };
    reader.onerror = () => window.alert(HSK.t('app.importError'));
    reader.readAsText(file);
  }

  function bindShell() {
    const tabUnlearned = HSK.el('tabUnlearnedWords');
    if (tabUnlearned) {
      tabUnlearned.innerHTML = HSK.t('toolbar.review', { count: '<span id="unlearnedCountBadge"></span>' });
    }
    const btnReset = HSK.el('btnResetProgress');
    if (btnReset) btnReset.addEventListener('click', resetProgress);
    const btnExport = HSK.el('btnExportProgress');
    if (btnExport) btnExport.addEventListener('click', exportProgress);
    const btnImport = HSK.el('btnImportProgress');
    const inputImport = HSK.el('importProgressInput');
    if (btnImport && inputImport) {
      btnImport.addEventListener('click', () => inputImport.click());
      inputImport.addEventListener('change', () => {
        if (inputImport.files && inputImport.files[0]) importProgress(inputImport.files[0]);
        inputImport.value = '';
      });
    }
    document.addEventListener('hsk:progress', updateProgress);
  }

  function start() {
    applyI18n();
    bindShell();
    updateProgress();
    HSK.router.start(HSK.el('view'));
    HSK.registry
      .list()
      .filter((f) => !f.meta || !f.meta.route)
      .forEach((f) => f.mount(document.createElement('div'), HSK.createCtx(f.name)));
  }

  // Les données du niveau sont chargées à la demande (manifeste), puis l'app démarre.
  HSK.loadLevel(HSK.currentLevel).then(start, (err) => {
    console.error('chargement des données impossible', err);
    const view = HSK.el('view');
    if (view) view.textContent = HSK.t('app.loadError');
  });
})();
