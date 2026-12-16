(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  let cleanup = [];
  let resultsBox = null;
  let progressTouched = false;

  function on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    cleanup.push(() => target.removeEventListener(type, fn, opts));
  }

  function searchWrap() {
    return document.querySelector('.search-wrap');
  }

  function setButtonAria(active) {
    const btn = HSK.el('searchBtn');
    if (btn) btn.setAttribute('aria-label', HSK.t(active ? 'search.clearAria' : 'search.submitAria'));
  }

  function ensureResults() {
    if (resultsBox) return resultsBox;
    resultsBox = document.createElement('section');
    resultsBox.id = 'searchResults';
    resultsBox.className = 'search-results';
    resultsBox.hidden = true;
    const view = HSK.el('view');
    if (view && view.parentNode) view.parentNode.insertBefore(resultsBox, view.nextSibling);
    return resultsBox;
  }

  function isActive() {
    const wrap = searchWrap();
    return Boolean(wrap && wrap.classList.contains('is-active'));
  }

  // Onglets Vocabulaire et À réviser : le filtrage live de features/vocab/index.js reste maître ;
  // la recherche par overlay ne s'y applique pas.
  function isVocabTab() {
    const route = document.body.dataset.route;
    return route === 'vocab' || route === 'review';
  }

  function closeSearch(opts) {
    const wasActive = isActive();
    const input = HSK.el('searchInput');
    if (input) input.value = '';
    const wrap = searchWrap();
    if (wrap) wrap.classList.remove('is-active');
    if (resultsBox) {
      resultsBox.replaceChildren();
      resultsBox.hidden = true;
    }
    const view = HSK.el('view');
    if (view) view.removeAttribute('hidden');
    setButtonAria(false);
    if (wasActive && progressTouched && !(opts && opts.fromHashchange) && HSK.router) {
      HSK.router.rerender();
    }
    progressTouched = false;
  }

  function runSearch(ctx) {
    if (isVocabTab()) return;
    const input = HSK.el('searchInput');
    const query = input.value.toLowerCase().trim();
    if (!query || isActive()) return;
    progressTouched = false;

    const words = ctx.words({ level: ctx.level });
    const wordsById = Object.fromEntries(words.map((w) => [w.id, w]));
    const template = HSK.el('word-card-template');
    const learned = ctx.store.get('learned', {});
    const needle = HSK.vocab.deaccent(query);

    const matches = words
      .slice()
      .sort((a, b) => a.ord - b.ord)
      .map((w) => HSK.vocab.buildCard(w, Boolean(learned[w.id]), ctx, template, wordsById))
      .filter((card) => HSK.vocab.deaccent(card.dataset.search).includes(needle));

    const box = ensureResults();
    box.replaceChildren();

    const title = document.createElement('h2');
    title.className = 'search-title';
    title.textContent = matches.length
      ? ctx.t('search.title', { count: matches.length })
      : ctx.t('search.noResult');
    box.appendChild(title);

    const grid = document.createElement('ul');
    grid.className = 'search-grid';
    matches.forEach((card) => grid.appendChild(card));
    box.appendChild(grid);

    const view = HSK.el('view');
    if (view) view.setAttribute('hidden', '');
    box.hidden = false;
    const wrap = searchWrap();
    if (wrap) wrap.classList.add('is-active');
    setButtonAria(true);
  }

  HSK.registry.register('search', {
    meta: { order: 9, route: null, titleKey: null },

    mount(_view, ctx) {
      const input = HSK.el('searchInput');
      const btn = HSK.el('searchBtn');

      on(input, 'keydown', (e) => {
        if (e.key === 'Enter' && !isActive()) runSearch(ctx);
      });
      on(btn, 'click', () => {
        if (isActive()) {
          closeSearch();
        } else if (isVocabTab()) {
          input.value = '';
          input.dispatchEvent(new Event('input'));
        } else {
          runSearch(ctx);
        }
      });
      on(input, 'input', () => {
        if (isActive() && input.value.trim() === '') closeSearch();
      });
      on(window, 'hashchange', () => closeSearch({ fromHashchange: true }));

      const box = ensureResults();
      on(box, 'click', (e) => {
        const charSpan = e.target.closest('.vocab-char');
        if (charSpan && charSpan.dataset.char) ctx.openChar(charSpan.dataset.char);
      });
      on(box, 'change', (e) => {
        if (!e.target.classList.contains('vocab-check')) return;
        const card = e.target.closest('.vocab-card');
        if (!card) return;
        const learnedMap = ctx.store.get('learned', {});
        if (e.target.checked) learnedMap[card.dataset.id] = Date.now();
        else delete learnedMap[card.dataset.id];
        ctx.store.set('learned', learnedMap);
        card.classList.toggle('learned', e.target.checked);
        progressTouched = true;
        document.dispatchEvent(new CustomEvent('hsk:progress'));
      });

      this.unmount = () => {
        cleanup.forEach((off) => off());
        cleanup = [];
        closeSearch({ fromHashchange: true });
      };
    },

    unmount() {},
  });
})();
