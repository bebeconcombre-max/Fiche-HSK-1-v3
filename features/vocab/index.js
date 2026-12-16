(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  function reviewCount() {
    const learned = HSK.store.get('learned', {});
    return (window.DATA.words || []).filter((w) => w.level === HSK.currentLevel && !learned[w.id]).length;
  }

  function mountVocab(view, ctx, statusTab) {
    const store = ctx.store;
    const words = ctx.words({ level: ctx.level });
    const wordsById = Object.fromEntries(words.map((w) => [w.id, w]));
    const rawGroups = ctx.groups(ctx.level);
    const groups = rawGroups.length
      ? HSK.vocab.hydrateGroups(rawGroups, words)
      : HSK.vocab.hydrateGroups(
          HSK.vocab.groupsFromCats(words),
          words.map((w) => Object.assign({}, w, { sub: w.cat + '-all' })),
        );
    const template = HSK.el('word-card-template');
    const listeners = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      listeners.push(() => target.removeEventListener(type, fn, opts));
    };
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

    function filterWords() {
      let totalVisibleCards = 0;

      view.querySelectorAll('.vocab-section').forEach((sec) => {
        let visibleCardsInSec = 0;
        sec.querySelectorAll('.vocab-subgroup').forEach((sgWrap) => {
          let visibleCardsInSg = 0;
          let allSgLearned = true;

          sgWrap.querySelectorAll('.vocab-card').forEach((card) => {
            const wordId = card.dataset.id;
            const isLearned = Boolean(store.get('learned.' + wordId));
            if (!isLearned) allSgLearned = false;
            const statusMatch = statusTab === 'all' || !isLearned;
            if (statusMatch) {
              card.style.display = 'flex';
              visibleCardsInSg++;
              visibleCardsInSec++;
              totalVisibleCards++;
            } else {
              card.style.display = 'none';
            }
          });

          if (statusTab === 'unlearned' && allSgLearned) {
            sgWrap.style.display = 'none';
          } else {
            sgWrap.style.display = visibleCardsInSg > 0 ? 'block' : 'none';
          }
        });
        sec.style.display = visibleCardsInSec > 0 ? 'block' : 'none';
      });

      emptyMsg.style.display = statusTab === 'unlearned' && totalVisibleCards === 0 ? 'block' : 'none';
    }

    function toggleLearned(card, checked) {
      const id = card.dataset.id;
      const learnedMap = store.get('learned', {});
      if (checked) learnedMap[id] = Date.now();
      else delete learnedMap[id];
      store.set('learned', learnedMap);
      card.classList.toggle('learned', checked);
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

    on(view, 'click', (e) => {
      const charSpan = e.target.closest('.vocab-char');
      if (charSpan && charSpan.dataset.char) ctx.openChar(charSpan.dataset.char);
    });
    on(view, 'change', (e) => {
      if (!e.target.classList.contains('vocab-check')) return;
      const card = e.target.closest('.vocab-card');
      if (card) toggleLearned(card, e.target.checked);
    });

    tokenizeExamples();
    let detachPopover = null;
    const stories = HSK.registry.get('stories');
    if (stories && stories.api && stories.api.attachPopover) {
      detachPopover = stories.api.attachPopover(view);
    }

    filterWords();

    return () => {
      listeners.forEach((off) => off());
      if (detachPopover) detachPopover();
    };
  }

  HSK.registry.register('vocab', {
    meta: { order: 1, route: 'vocab', titleKey: 'nav.vocab' },

    mount(view, ctx) {
      this.unmount = mountVocab(view, ctx, 'all');
    },
  });

  // Onglet « À réviser » : même vue que le vocabulaire, filtrée sur les mots non cochés.
  HSK.registry.register('review', {
    meta: { order: 2, route: 'review', titleKey: 'nav.review', badgeCount: reviewCount },

    mount(view, ctx) {
      this.unmount = mountVocab(view, ctx, 'unlearned');
    },
  });
})();
