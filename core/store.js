(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const STORAGE_KEY = 'hsk_progress_v2';
  const LEGACY_KEY = 'hsk1_learned_v1';
  const VERSION = 2;

  const defaultSettings = () => ({
    statusTab: 'all',
    catFilter: 'all',
    hidePinyin: false,
    hideMeaning: false,
    storyHidePinyin: false,
    storyHideTranslation: false,
  });

  const defaultState = () => ({
    version: VERSION,
    learned: {},
    settings: defaultSettings(),
    meta: { createdAt: null, updatedAt: null, migratedV1: false },
  });

  const now = () => (typeof Date.now === 'function' ? Date.now() : new Date().getTime());

  function pad5(n) {
    return 'w' + String(n).padStart(5, '0');
  }

  function normalize(state) {
    const base = defaultState();
    const out = base;
    if (state && typeof state === 'object') {
      if (state.learned && typeof state.learned === 'object' && !Array.isArray(state.learned)) {
        for (const [id, date] of Object.entries(state.learned)) {
          if (/^w\d{5}$/.test(id)) out.learned[id] = typeof date === 'number' ? date : now();
        }
      }
      if (state.settings && typeof state.settings === 'object') {
        out.settings = Object.assign(out.settings, state.settings);
      }
      if (state.meta && typeof state.meta === 'object') {
        out.meta = Object.assign(out.meta, state.meta);
      }
      if (typeof state.version === 'number') out.version = state.version;
    }
    if (!out.meta.createdAt) out.meta.createdAt = now();
    return out;
  }

  function migrateLegacyV1(state) {
    if (state.meta.migratedV1) return state;
    try {
      const raw = localStorage.getItem(LEGACY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const n of parsed) {
            if (Number.isInteger(n)) state.learned[pad5(n)] = now();
          }
          state.meta.migratedV1 = true;
        }
      } else {
        state.meta.migratedV1 = true;
      }
    } catch (err) {
      console.warn('Migration de la progression impossible', err);
    }
    return state;
  }

  function load() {
    let state = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) state = normalize(JSON.parse(raw));
    } catch (err) {
      console.warn('Lecture de la progression impossible', err);
      state = null;
    }
    if (!state) state = normalize(null);
    return migrateLegacyV1(state);
  }

  let state = load();

  function persist() {
    state.meta.updatedAt = now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Sauvegarde de la progression impossible', err);
    }
  }

  function get(path, fallback) {
    if (path === undefined || path === null || path === '') return state;
    const parts = String(path).split('.');
    let node = state;
    for (const part of parts) {
      if (node === null || typeof node !== 'object' || !(part in node)) return fallback;
      node = node[part];
    }
    return node === undefined ? fallback : node;
  }

  function set(path, value) {
    const parts = String(path).split('.');
    let node = state;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (node === null || typeof node !== 'object') return;
      if (typeof node[part] !== 'object' || node[part] === null) node[part] = {};
      node = node[part];
    }
    if (node && typeof node === 'object') {
      const last = parts[parts.length - 1];
      if (value === undefined) delete node[last];
      else node[last] = value;
      persist();
    }
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(text) {
    try {
      const parsed = JSON.parse(String(text));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      state = normalize(parsed);
      persist();
      return true;
    } catch (err) {
      console.warn('Import de la progression impossible', err);
      return false;
    }
  }

  function reset(section) {
    if (section === 'learned') {
      state.learned = {};
    } else if (section === 'settings') {
      state.settings = defaultSettings();
    } else {
      const createdAt = state.meta.createdAt;
      state = defaultState();
      state.meta.createdAt = createdAt;
    }
    persist();
  }

  HSK.store = { get, set, exportJSON, importJSON, reset };
})();
