(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const SEARCH_DEBOUNCE_MS = 150;

  HSK.registry.register('vocab', {
    meta: { order: 1, route: 'vocab', titleKey: 'nav.vocab' },

    mount(view, ctx) {
      const store = ctx.store;
      const words = ctx.words({ level: ctx.level });
      const wordsById = Object.fromEntries(words.map((w) => [w.id, w]));
      const groups = HSK.vocab.hydrateGroups(ctx.groups(ctx.level), words);
      const template = HSK.el('word-card-template');
      const listeners = [];
      const on = (target, type, fn, opts) => {
        target.addEventListener(type, fn, opts);
        listeners.push(() => target.removeEventListener(type, fn, opts));
      };
      const deaccent = HSK.vocab.deaccent;

      const fragment = document.createDocumentFragment();

      const legend = document.createElement('div');
      legend.className = 'tone-legend';
      legend.innerHTML =
        '<span style="width:100%; text-align:center; font-size:0.82rem; color:#475569; margin-bottom:0.2rem;">' +
        ctx.t('legend.intro') + '</span><span>' + ctx.t('legend.title') + '</span>';
      [1, 2, 3, 4, 5].forEach((tone) => {
        const item = document.createElement('span');
        item.className = 'tone-legend-item';
        const dot = document.createElement('span');
        dot.className = 'tone-dot tone-' + tone;
        dot.textContent = ctx.t('legend.tone' + tone);
        item.appendChild(dot);
        item.appendChild(document.createTextNode(' ' + ctx.t('legend.color' + tone)));
        legend.appendChild(item);
      });
      fragment.appendChild(legend);

      const emptyMsg = document.createElement('div');
      emptyMsg.id = 'emptyUnlearnedMsg';
      emptyMsg.className = 'vocab-empty';
      emptyMsg.textContent = ctx.t('app.emptyDone');
      fragment.appendChild(emptyMsg);

      groups.forEach((group) => fragment.appendChild(HSK.vocab.buildSection(group, wordsById, ctx, template)));
      view.replaceChildren(fragment);

      // Restaure l'état « appris » de la progression enregistrée (cases cochées + style).
      const learnedAtMount = store.get('learned', {});
      view.querySelectorAll('.vocab-card').forEach((card) => {
        const isLearned = Boolean(learnedAtMount[card.dataset.id]);
        card.classList.toggle('learned', isLearned);
        card.querySelector('.vocab-check').checked = isLearned;
      });

      const tabAll = HSK.el('tabAllWords');
      const tabUnlearned = HSK.el('tabUnlearnedWords');
      const searchInput = HSK.el('searchInput');
      const catFilter = HSK.el('catFilter');
      const btnHidePinyin = HSK.el('btnHidePinyin');
      const btnHideMeaning = HSK.el('btnHideMeaning');
      const labels = {
        pinyin: { on: ctx.t('toolbar.hidePinyinOn'), off: ctx.t('toolbar.hidePinyinOff') },
        meaning: { on: ctx.t('toolbar.hideMeaningOn'), off: ctx.t('toolbar.hideMeaningOff') },
      };
      let currentStatusTab = store.get('settings.statusTab', 'all');

      catFilter.replaceChildren();
      const optAll = document.createElement('option');
      optAll.value = 'all';
      optAll.textContent = ctx.t('toolbar.allCategories', { count: words.length });
      catFilter.appendChild(optAll);
      groups.forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g.id;
        const shortTitle = String(g.displayTitle).split(' (')[0];
        const nums = String(g.range).replace(/^N\u00b0 /, '').replace(/ \u00e0 /, '\u2013');
        opt.textContent = shortTitle + ' (' + nums + ')';
        catFilter.appendChild(opt);
      });
      catFilter.value = store.get('settings.catFilter', 'all');

      function updateReviewBadge() {
        const badge = HSK.el('unlearnedCountBadge');
        if (badge) {
          const learnedMap = store.get('learned', {});
          badge.textContent = String(words.filter((w) => !learnedMap[w.id]).length);
        }
      }

      function filterWords() {
        const query = deaccent(searchInput.value.toLowerCase().trim());
        const selectedCat = catFilter.value;
        let totalVisibleCards = 0;

        view.querySelectorAll('.vocab-section').forEach((sec) => {
          const catMatch = selectedCat === 'all' || sec.dataset.cat === selectedCat;
          if (!catMatch) {
            sec.style.display = 'none';
            return;
          }
          let visibleCardsInSec = 0;
          sec.querySelectorAll('.vocab-subgroup').forEach((sgWrap) => {
            let visibleCardsInSg = 0;
            let allSgLearned = true;
            const visibleIds = new Set();

            sgWrap.querySelectorAll('.vocab-card').forEach((card) => {
              const text = deaccent(card.getAttribute('data-search'));
              const wordId = card.dataset.id;
              const isLearned = Boolean(store.get('learned.' + wordId));
              if (!isLearned) allSgLearned = false;
              const queryMatch = !query || text.includes(query);
              const statusMatch = currentStatusTab === 'all' || !isLearned;
              if (statusMatch && queryMatch) {
                visibleIds.add(wordId);
                card.style.display = 'flex';
                visibleCardsInSg++;
                visibleCardsInSec++;
                totalVisibleCards++;
              } else {
                card.style.display = 'none';
              }
            });

            sgWrap.querySelectorAll('.vocab-examples li').forEach((li) => {
              const id = li.getAttribute('data-id');
              li.style.display = !query || visibleIds.has(id) ? '' : 'none';
              li.classList.toggle('vocab-ex-hit', Boolean(query) && visibleIds.has(id) && deaccent(li.getAttribute('data-search')).includes(query));
            });
            const exBox = sgWrap.querySelector('.vocab-examples');
            if (exBox) exBox.style.display = query && visibleCardsInSg === 0 ? 'none' : '';

            if (currentStatusTab === 'unlearned' && allSgLearned) {
              sgWrap.style.display = 'none';
            } else {
              sgWrap.style.display = visibleCardsInSg > 0 || !query ? 'block' : 'none';
            }
          });
          sec.style.display = visibleCardsInSec > 0 ? 'block' : 'none';
        });

        emptyMsg.style.display = currentStatusTab === 'unlearned' && totalVisibleCards === 0 && !query ? 'block' : 'none';
      }

      function setTab(tab) {
        currentStatusTab = tab;
        store.set('settings.statusTab', tab);
        tabAll.classList.toggle('active', tab === 'all');
        tabUnlearned.classList.toggle('active', tab === 'unlearned');
        filterWords();
      }

      function applyBlur(btn, kind, active) {
        document.body.classList.toggle('hide-' + kind, active);
        btn.classList.toggle('active', active);
        btn.textContent = active ? labels[kind].on : labels[kind].off;
        const key = 'settings.hide' + kind.charAt(0).toUpperCase() + kind.slice(1);
        store.set(key, active);
      }

      function toggleLearned(card, checked) {
        const id = card.dataset.id;
        const learnedMap = store.get('learned', {});
        if (checked) learnedMap[id] = Date.now();
        else delete learnedMap[id];
        store.set('learned', learnedMap);
        card.classList.toggle('learned', checked);
        updateReviewBadge();
        document.dispatchEvent(new CustomEvent('hsk:progress'));
        filterWords();
      }

      const tokenizeExamples = () => {
        const stories = HSK.registry.get('stories');
        const lexicon = stories && stories.api && stories.api.lexicon ? stories.api.lexicon() : {};
        const keys = HSK.lib.tokenizer.buildKeys(lexicon);
        view.querySelectorAll('.vocab-ex-zh').forEach((el) => {
          const tokens = HSK.lib.tokenizer.tokenize(el.textContent, lexicon, keys);
          const frag = document.createDocumentFragment();
          tokens.forEach((tok) => {
            if (tok.word) {
              const span = document.createElement('span');
              span.className = 'story-word' + (tok.info && tok.info.above ? ' story-above' : '');
              span.setAttribute('data-word', tok.word);
              span.textContent = tok.text;
              frag.appendChild(span);
            } else {
              frag.appendChild(document.createTextNode(tok.text));
            }
          });
          el.replaceChildren(frag);
        });
      };

      on(tabAll, 'click', () => setTab('all'));
      on(tabUnlearned, 'click', () => setTab('unlearned'));
      on(searchInput, 'input', HSK.debounce(filterWords, SEARCH_DEBOUNCE_MS));
      on(catFilter, 'change', () => {
        store.set('settings.catFilter', catFilter.value);
        filterWords();
      });
      on(btnHidePinyin, 'click', () => applyBlur(btnHidePinyin, 'pinyin', !document.body.classList.contains('hide-pinyin')));
      on(btnHideMeaning, 'click', () => applyBlur(btnHideMeaning, 'meaning', !document.body.classList.contains('hide-meaning')));
      on(view, 'click', (e) => {
        const charSpan = e.target.closest('.vocab-char');
        if (charSpan && charSpan.dataset.char) ctx.openChar(charSpan.dataset.char);
      });
      on(view, 'change', (e) => {
        if (!e.target.classList.contains('vocab-check')) return;
        const card = e.target.closest('.vocab-card');
        if (card) toggleLearned(card, e.target.checked);
      });

      applyBlur(btnHidePinyin, 'pinyin', Boolean(store.get('settings.hidePinyin')));
      applyBlur(btnHideMeaning, 'meaning', Boolean(store.get('settings.hideMeaning')));
      tabAll.classList.toggle('active', currentStatusTab === 'all');
      tabUnlearned.classList.toggle('active', currentStatusTab === 'unlearned');
      updateReviewBadge();

      tokenizeExamples();
      let detachPopover = null;
      const stories = HSK.registry.get('stories');
      if (stories && stories.api && stories.api.attachPopover) {
        detachPopover = stories.api.attachPopover(view);
      }

      filterWords();

      this.unmount = () => {
        listeners.forEach((off) => off());
        if (detachPopover) detachPopover();
        document.body.classList.remove('hide-pinyin', 'hide-meaning');
      };
    },
  });
})();
