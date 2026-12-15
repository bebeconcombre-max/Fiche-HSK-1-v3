(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const state = { lexicon: null, popover: null, detachAll: [] };

  function buildLexicon() {
    if (state.lexicon) return state.lexicon;
    const lex = {};
    (window.DATA.words || [])
      .filter((w) => w.level === HSK.currentLevel)
      .forEach((w) => {
        const zh = w.zh;
        if (/^[\u4e00-\u9fff]+$/.test(zh) && !lex[zh]) {
          lex[zh] = { py: w.py, fr: w.fr, tag: HSK.t('story.tag', { lvl: w.level, n: w.ord }), above: false };
        }
      });
    Object.entries(window.DATA.storyLexiconOverrides || {}).forEach(([zh, info]) => {
      lex[zh] = { py: info.py, fr: info.fr, tag: info.tag, above: String(info.tag).includes('HSK 2') };
    });
    state.lexicon = lex;
    return lex;
  }

  function tokenizeInto(target, text, lexicon, keys) {
    const frag = document.createDocumentFragment();
    HSK.lib.tokenizer.tokenize(text, lexicon, keys).forEach((tok) => {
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
    target.replaceChildren(frag);
  }

  HSK.registry.register('stories', {
    meta: { order: 2, route: 'stories', titleKey: 'nav.stories' },

    mount(view, ctx) {
      const store = ctx.store;
      const listeners = [];
      const on = (target, type, fn, opts) => {
        target.addEventListener(type, fn, opts);
        listeners.push(() => target.removeEventListener(type, fn, opts));
      };

      const lexicon = buildLexicon();
      const keys = HSK.lib.tokenizer.buildKeys(lexicon);

      const fragment = document.createDocumentFragment();

      ctx.stories(ctx.level).forEach((story) => {
        const section = document.createElement('section');
        section.className = 'story-section';

        const header = document.createElement('div');
        header.className = 'story-header';
        const h2 = document.createElement('h2');
        h2.textContent = ctx.t('story.title', { title: story.title });
        const controls = document.createElement('div');
        controls.className = 'story-controls';
        const btnPy = document.createElement('button');
        btnPy.className = 'story-btn';
        const btnFr = document.createElement('button');
        btnFr.className = 'story-btn';
        controls.appendChild(btnPy);
        controls.appendChild(btnFr);
        header.appendChild(h2);
        header.appendChild(controls);
        section.appendChild(header);

        const intro = document.createElement('div');
        intro.className = 'story-intro';
        const distinct = new Set();
        story.nodes.forEach((node) => {
          HSK.lib.tokenizer.tokenize(node.zh, lexicon, keys).forEach((tok) => {
            if (tok.word) distinct.add(tok.word);
          });
        });
        intro.innerHTML = ctx.t('story.intro', { count: distinct.size });
        section.appendChild(intro);

        const body = document.createElement('div');
        body.className = 'story-body';
        story.nodes.forEach((node) => {
          const para = document.createElement('div');
          para.className = 'story-paragraph';

          const tag = document.createElement('span');
          tag.className = 'story-tag';
          tag.textContent = node.tag;
          para.appendChild(tag);

          const zh = document.createElement('div');
          zh.className = 'story-zh';
          tokenizeInto(zh, node.zh, lexicon, keys);
          para.appendChild(zh);

          const py = document.createElement('div');
          py.className = 'story-py';
          py.textContent = node.py;
          para.appendChild(py);

          const fr = document.createElement('div');
          fr.className = 'story-fr';
          fr.textContent = node.fr;
          para.appendChild(fr);

          body.appendChild(para);
        });
        section.appendChild(body);

        if (story.quiz && story.quiz.length) {
          const quiz = document.createElement('div');
          quiz.className = 'story-quiz';
          const quizTitle = document.createElement('h3');
          quizTitle.textContent = ctx.t('story.quizTitle');
          const ol = document.createElement('ol');
          story.quiz.forEach((item) => {
            const li = document.createElement('li');
            li.appendChild(document.createTextNode(item.q + ' \u2192 '));
            const ans = document.createElement('span');
            ans.className = 'story-quiz-ans';
            ans.textContent = item.a;
            li.appendChild(ans);
            ol.appendChild(li);
          });
          quiz.appendChild(quizTitle);
          quiz.appendChild(ol);
          section.appendChild(quiz);
        }

        fragment.appendChild(section);

        const applyBlur = (btn, kind, active) => {
          section.classList.toggle('blur-story-' + kind, active);
          btn.classList.toggle('active', active);
          btn.textContent = kind === 'py'
            ? ctx.t(active ? 'toolbar.hidePinyinOn' : 'toolbar.hidePinyinOff')
            : ctx.t(active ? 'toolbar.hideMeaningOn' : 'toolbar.hideMeaningOff');
          store.set('settings.storyHide' + (kind === 'py' ? 'Pinyin' : 'Translation'), active);
        };
        btnPy.textContent = ctx.t('toolbar.hidePinyinOff');
        btnFr.textContent = ctx.t('toolbar.hideMeaningOff');
        on(btnPy, 'click', () => applyBlur(btnPy, 'py', !section.classList.contains('blur-story-py')));
        on(btnFr, 'click', () => applyBlur(btnFr, 'fr', !section.classList.contains('blur-story-fr')));
        applyBlur(btnPy, 'py', Boolean(store.get('settings.storyHidePinyin')));
        applyBlur(btnFr, 'fr', Boolean(store.get('settings.storyHideTranslation')));
      });

      view.replaceChildren(fragment);

      const detachPopover = this.api.attachPopover(view);

      this.unmount = () => {
        listeners.forEach((off) => off());
        detachPopover();
      };
    },

    unmount() {},

    api: {
      lexicon: buildLexicon,
      attachPopover(root) {
        if (!state.popover) state.popover = HSK.ui.createWordPopover('story-popover');
        if (!state.popover.el.parentNode) document.body.appendChild(state.popover.el);
        const detach = HSK.ui.attachWordPopover(root, state.popover, buildLexicon);
        state.detachAll.push(detach);
        return () => {
          state.detachAll = state.detachAll.filter((d) => d !== detach);
          detach();
        };
      },
    },
  });
})();
