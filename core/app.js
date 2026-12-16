(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const levelWords = () => (window.DATA.words || []).filter((w) => w.level === HSK.currentLevel);

  // Niveau au démarrage : settings.level du store s'il existe encore dans le manifeste, sinon le premier niveau du manifeste.
  function resolveLevel() {
    const levels = HSK.levels();
    if (!levels.length) return HSK.currentLevel;
    const saved = HSK.store.get('settings.level', null);
    const found = levels.find((l) => l.level === saved);
    return (found || levels[0]).level;
  }

  function buildLevelSelect() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar || HSK.el('levelSelect')) return;
    const row = document.createElement('div');
    row.className = 'level-select-row';
    const select = document.createElement('select');
    select.id = 'levelSelect';
    select.className = 'btn';
    select.setAttribute('aria-label', HSK.t('toolbar.levelAria'));
    HSK.levels().forEach((entry) => {
      const option = document.createElement('option');
      option.value = String(entry.level);
      option.textContent = entry.code || 'HSK' + entry.level;
      select.appendChild(option);
    });
    const barWrap = document.createElement('div');
    barWrap.id = 'levelProgressWrap';
    barWrap.className = 'progress-wrap level-progress';
    barWrap.setAttribute('role', 'progressbar');
    barWrap.setAttribute('aria-label', HSK.t('toolbar.levelProgressAria', { level: levelCode() }));
    barWrap.setAttribute('aria-valuemin', '0');
    barWrap.setAttribute('aria-valuemax', '0');
    barWrap.setAttribute('aria-valuenow', '0');
    const bar = document.createElement('div');
    bar.id = 'levelProgressBar';
    bar.className = 'progress-bar';
    barWrap.appendChild(bar);
    row.append(select, barWrap);
    select.value = String(HSK.currentLevel);
    select.addEventListener('change', () => switchLevel(Number(select.value)));
    sidebar.insertBefore(row, HSK.el('btnSettings'));
  }

  function switchLevel(level) {
    if (level === HSK.currentLevel) return;
    const select = HSK.el('levelSelect');
    if (select) select.disabled = true;
    HSK.loadLevel(level).then(() => {
      HSK.store.set('settings.level', level);
      if (select) {
        select.value = String(HSK.currentLevel);
        select.disabled = false;
      }
      applyI18n();
      updateProgress();
      HSK.router.rerender();
    }, () => {
      if (select) {
        select.value = String(HSK.currentLevel);
        select.disabled = false;
      }
      window.alert(HSK.t('app.loadError'));
    });
  }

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
  }

  // Calcul de progression des fiches « connues » du niveau courant (source unique, réutilisée par la toolbar et le sélecteur).
  function levelProgress() {
    const levelIds = new Set(levelWords().map((w) => w.id));
    const total = levelIds.size;
    const done = Object.keys(HSK.store.get('learned', {})).filter((id) => levelIds.has(id)).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updateLevelProgress(progress) {
    const wrap = HSK.el('levelProgressWrap');
    const bar = HSK.el('levelProgressBar');
    if (wrap && bar) {
      bar.style.width = progress.pct + '%';
      wrap.setAttribute('aria-valuenow', String(progress.done));
      wrap.setAttribute('aria-valuemax', String(progress.total));
    }
    const select = HSK.el('levelSelect');
    if (!select) return;
    HSK.levels().forEach((entry) => {
      const option = select.querySelector('option[value="' + entry.level + '"]');
      if (!option) return;
      const code = entry.code || 'HSK' + entry.level;
      option.textContent = entry.level === HSK.currentLevel
        ? HSK.t('toolbar.levelOption', { level: code, pct: progress.pct })
        : code;
    });
  }

  function updateProgress() {
    const wrap = HSK.el('progressWrap');
    const bar = HSK.el('progressBar');
    const text = HSK.el('progressText');
    const progress = levelProgress();
    updateLevelProgress(progress);
    if (!wrap || !bar || !text) return;
    bar.style.width = progress.pct + '%';
    text.textContent = HSK.t('app.progressPct', { pct: progress.pct });
    wrap.setAttribute('aria-valuenow', String(progress.done));
    wrap.setAttribute('aria-valuemax', String(progress.total));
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

  function buildSettingsContent(dialog) {
    const title = document.createElement('h2');
    title.id = 'settingsTitle';
    title.textContent = HSK.t('nav.settings');
    const list = document.createElement('div');
    list.className = 'settings-list';

    const section = document.createElement('section');
    section.className = 'settings-section';
    const heading = document.createElement('h3');
    heading.textContent = HSK.t('settings.progress');
    section.appendChild(heading);

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.id = 'btnExportProgress';
    exportBtn.className = 'btn';
    exportBtn.dataset.i18n = 'app.export';
    exportBtn.textContent = HSK.t('app.export');

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.id = 'btnImportProgress';
    importBtn.className = 'btn';
    importBtn.dataset.i18n = 'app.import';
    importBtn.textContent = HSK.t('app.import');

    const importInput = document.createElement('input');
    importInput.type = 'file';
    importInput.id = 'importProgressInput';
    importInput.accept = '.json,application/json';
    importInput.style.display = 'none';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'btnResetProgress';
    resetBtn.className = 'btn';
    resetBtn.dataset.i18n = 'toolbar.reset';
    resetBtn.textContent = HSK.t('toolbar.reset');

    section.append(exportBtn, importBtn, importInput, resetBtn);
    list.appendChild(section);
    dialog.append(title, list);
  }

  function setupSettings() {
    const btnSettings = HSK.el('btnSettings');
    if (!btnSettings || !HSK.ui || typeof HSK.ui.createModal !== 'function') return;
    const modal = HSK.ui.createModal({ className: 'settings-modal', ariaLabelledBy: 'settingsTitle' });
    buildSettingsContent(modal.dialog);
    document.body.appendChild(modal.backdrop);
    btnSettings.addEventListener('click', () => modal.open());
  }

  function applyBlur(kind, active) {
    const btn = HSK.el(kind === 'pinyin' ? 'btnHidePinyin' : 'btnHideMeaning');
    if (!btn) return;
    const cap = kind.charAt(0).toUpperCase() + kind.slice(1);
    document.body.classList.toggle('hide-' + kind, active);
    btn.classList.toggle('active', active);
    btn.textContent = HSK.t(active ? 'toolbar.hide' + cap + 'On' : 'toolbar.hide' + cap + 'Off');
    HSK.store.set('settings.hide' + cap, active);
  }

  function bindBlurButtons() {
    [['btnHidePinyin', 'pinyin'], ['btnHideMeaning', 'meaning']].forEach(([id, kind]) => {
      const btn = HSK.el(id);
      if (!btn) return;
      btn.addEventListener('click', () => applyBlur(kind, !document.body.classList.contains('hide-' + kind)));
      applyBlur(kind, Boolean(HSK.store.get('settings.hide' + kind.charAt(0).toUpperCase() + kind.slice(1))));
    });
  }

  function bindShell() {
    buildLevelSelect();
    bindBlurButtons();
    setupSettings();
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
  HSK.loadLevel(resolveLevel()).then(start, (err) => {
    console.error('chargement des données impossible', err);
    const view = HSK.el('view');
    if (view) view.textContent = HSK.t('app.loadError');
  });
})();
