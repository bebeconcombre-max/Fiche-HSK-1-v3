(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const features = {};
  const order = [];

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
        const script = document.createElement('script');
        script.src = url;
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

  HSK.createCtx = (featureName) => ({
    feature: featureName,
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
