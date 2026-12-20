(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const features = {};
  const order = [];

  // Données : remplies par les fichiers de data/ via HSK.addWords/addGroups/addStories (voir docs/CONTRACT.md).
  const DATA = (window.DATA = window.DATA || {});
  DATA.words = DATA.words || [];
  DATA.groups = DATA.groups || [];
  DATA.stories = DATA.stories || [];
  const loadedChunks = new Set();
  HSK.currentLevel = 1;

  HSK.setManifest = (manifest) => { DATA.manifest = manifest; };
  HSK.addWords = (chunkId, list) => {
    if (loadedChunks.has(chunkId)) return;
    loadedChunks.add(chunkId);
    DATA.words.push(...list);
  };
  HSK.addGroups = (level, list) => {
    DATA.groups = DATA.groups.filter((g) => g.level !== level).concat(list.map((g) => Object.assign({ level }, g)));
  };
  HSK.addStories = (level, list) => {
    DATA.stories = DATA.stories.filter((s) => s.level !== level).concat(list.map((s) => Object.assign({ level }, s)));
  };
  HSK.levelEntry = (level) => ((DATA.manifest && DATA.manifest.levels) || []).find((l) => l.level === level) || null;

  // Liste des niveaux : unique source = DATA.manifest.levels (triée par niveau croissant).
  HSK.levels = () => ((DATA.manifest && DATA.manifest.levels) || []).slice().sort((a, b) => a.level - b.level);

  HSK.features = features;
  HSK.registry = {
    register(name, module) {
      module.name = name;
      features[name] = module;
      if (!order.includes(name)) order.push(name);
      order.sort((a, b) => {
        const oa = features[a].meta && features[a].meta.order ? features[a].meta.order : 0;
        const ob = features[b].meta && features[b].meta.order ? features[b].meta.order : 0;
        return oa - ob;
      });
    },
    list() {
      return order.map((n) => features[n]);
    },
    get(name) {
      return features[name];
    },
  };

  HSK.i18n = HSK.i18n || {};
  HSK.t = (key, vars) => {
    let text = HSK.i18n[key] !== undefined ? HSK.i18n[key] : key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, (match, name) => (vars[name] !== undefined ? String(vars[name]) : match));
    }
    return text;
  };

  HSK.el = (id) => document.getElementById(id);
  HSK.svgEl = (tag, attrs = {}) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  HSK.escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  HSK.escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  HSK.debounce = (fn, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  const scriptPromises = {};
  HSK.loadScript = (url) => {
    if (!scriptPromises[url]) {
      scriptPromises[url] = new Promise((resolve, reject) => {
        const versionedUrl = !url.startsWith('http') && window.HSK_V
          ? url + '?v=' + window.HSK_V
          : url;
        const script = document.createElement('script');
        script.src = versionedUrl;
        script.async = true;
        script.onload = () => resolve(url);
        script.onerror = () => {
          delete scriptPromises[url];
          reject(new Error('chargement impossible : ' + url));
        };
        document.head.appendChild(script);
      });
    }
    return scriptPromises[url];
  };

  // Charge à la demande tous les fichiers d'un niveau déclarés dans le manifeste (fonctionne en file://).
  HSK.loadLevel = (level) => {
    const entry = HSK.levelEntry(level);
    if (!entry) return Promise.reject(new Error('niveau inconnu : ' + level));
    const files = entry.chunks.map((c) => c.file);
    if (entry.groups) files.push(entry.groups);
    if (entry.stories) files.push(entry.stories);
    return Promise.all(files.map((f) => HSK.loadScript('data/' + f))).then(() => {
      DATA.words.sort((a, b) => a.level - b.level || a.ord - b.ord);
      HSK.currentLevel = level;
    });
  };

  HSK.createCtx = (featureName) => ({
    feature: featureName,
    get level() {
      return HSK.currentLevel;
    },
    levelCode: () => (HSK.levelEntry(HSK.currentLevel) || {}).code || 'HSK' + HSK.currentLevel,
    t: HSK.t,
    store: HSK.store,
    words: ({ level } = {}) => (window.DATA.words || []).filter((w) => !level || w.level === level),
    wordById: (id) => (window.DATA.words || []).find((w) => w.id === id) || null,
    groups: (level) => (window.DATA.groups || []).filter((g) => !level || g.level === level),
    stories: (level) => (window.DATA.stories || []).filter((s) => !level || s.level === level),
    characters: () => window.DATA.characters || {},
    overrides: () => window.DATA.storyLexiconOverrides || {},
    openChar: (ch) => {
      const chars = features.chars;
      if (chars && chars.api && typeof chars.api.openChar === 'function') chars.api.openChar(ch);
    },
    ui: HSK.ui,
  });
})();
