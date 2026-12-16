(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.vocab = HSK.vocab || {};

  const HANZI_RE = /[\u4e00-\u9fff]/;

  HSK.vocab.resolveTokens = (text, wordsById) =>
    String(text)
      .replace(/\{w(\d{5})-w(\d{5})\}/g, (m, a, b) => 'N\u00b0 ' + parseInt(a, 10) + '\u2013' + parseInt(b, 10))
      .replace(/\{w(\d{5})\}/g, (m, a) => {
        const w = wordsById['w' + a];
        return w ? w.zh + ' (' + w.ord + ')' : m;
      });

  HSK.vocab.deaccent = (text) =>
    String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Regroupe les mots par sous-groupe (word.cat + word.sub) : les groupes ne contiennent aucune liste de mots.
  // Calcule aussi les plages « N° a à b » et la numérotation des titres, qui ne sont donc jamais écrites en dur.
  HSK.vocab.hydrateGroups = (groups, words) =>
    groups.map((g, gi) => {
      const subgroups = g.subgroups.map((sg) => {
        const ws = words.filter((w) => w.cat === g.id && w.sub === sg.id).sort((a, b) => a.ord - b.ord);
        const span = ws.length ? '(' + ws[0].ord + '–' + ws[ws.length - 1].ord + ')' : '';
        return Object.assign({}, sg, {
          words: ws.map((w) => w.id),
          displayName: sg.name.replace('{range}', span).replace(/\s+/g, ' ').trim(),
        });
      });
      const ords = words.filter((w) => w.cat === g.id).map((w) => w.ord);
      const range = ords.length ? 'N° ' + Math.min.apply(null, ords) + ' à ' + Math.max.apply(null, ords) : '';
      return Object.assign({}, g, { subgroups, range, displayTitle: gi + 1 + '. ' + g.title });
    });

  // Repli sans groupes : un pseudo-groupe par catégorie présente dans les mots, ordonnés par plus petit ord.
  // Titre via la clé i18n vocab.cat.<cat> (repli sur l'id si la clé manque) ; sous-groupe unique sans nom.
  HSK.vocab.groupsFromCats = (words) => {
    const cats = new Map();
    words.forEach((w) => {
      if (!w || !w.cat || cats.has(w.cat)) return;
      cats.set(w.cat, w.ord);
    });
    return Array.from(cats, ([id, minOrd]) => ({ id, minOrd }))
      .sort((a, b) => a.minOrd - b.minOrd)
      .map(({ id }) => {
        const key = 'vocab.cat.' + id;
        const title = HSK.t(key);
        return {
          id: id,
          title: title === key ? id : title,
          logic: '',
          subgroups: [{ id: id + '-all', name: '' }],
        };
      });
  };

  // form = { zh, syl } : le mot lui-même ou sa variante `alt`.
  function appendHanzi(frag, form, ctx) {
    HSK.lib.pinyin.hanziTones(form).forEach(({ ch, tone }) => {
      if (!HANZI_RE.test(ch)) {
        frag.appendChild(document.createTextNode(ch));
        return;
      }
      const span = document.createElement('span');
      span.className = 'tone-char vocab-char tone-' + tone;
      span.setAttribute('title', ctx.t('vocab.charTitle'));
      span.dataset.char = ch;
      span.textContent = ch;
      frag.appendChild(span);
    });
  }

  function buildHanziContent(word, ctx) {
    const frag = document.createDocumentFragment();
    appendHanzi(frag, word, ctx);
    if (word.alt) {
      frag.appendChild(document.createTextNode(' ('));
      appendHanzi(frag, word.alt, ctx);
      frag.appendChild(document.createTextNode(')'));
    }
    return frag;
  }

  const pinyinOf = (word) =>
    HSK.lib.pinyin.displayPinyin(word) + (word.alt ? ' (' + HSK.lib.pinyin.displayPinyin(word.alt) + ')' : '');

  HSK.vocab.buildCard = (word, isLearned, ctx, template, wordsById) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.id = 'card-' + word.id;
    card.dataset.id = word.id;
    card.dataset.search = [
      word.ord, word.zh, word.alt ? word.alt.zh : '', word.py, word.alt ? word.alt.py : '', word.fr, word.en,
      pinyinOf(word), HSK.vocab.deaccent(word.py),
    ].join(' ').toLowerCase();
    card.classList.toggle('learned', isLearned);
    card.querySelector('.vocab-num').textContent = ctx.t('vocab.cardNum', { n: word.ord });
    const check = card.querySelector('.vocab-check');
    check.checked = isLearned;
    check.setAttribute('aria-label', ctx.t('vocab.learnAria'));
    check.setAttribute('title', ctx.t('vocab.learnAria'));
    const hanzi = card.querySelector('.vocab-hanzi');
    hanzi.replaceChildren(buildHanziContent(word, ctx));
    card.querySelector('.vocab-pinyin').textContent = pinyinOf(word);
    card.querySelector('.vocab-meaning').textContent = word.fr;
    card.querySelector('.vocab-meaning-en').textContent = '(' + word.en + ')';
    card.querySelector('.vocab-tip').textContent = ctx.t('vocab.tip', {
      text: HSK.vocab.resolveTokens(word.tip || '', wordsById || {}),
    });
    return card;
  };

  HSK.vocab.buildExamplesBox = (group, subgroup, wordsById, ctx) => {
    const box = document.createElement('div');
    box.className = 'vocab-examples';

    const heading = document.createElement('h3');
    heading.textContent = ctx.t('vocab.examplesTitle');

    const list = document.createElement('ul');
    subgroup.words.forEach((id) => {
      const word = wordsById[id];
      if (!word || !Array.isArray(word.ex)) return;
      word.ex.forEach((ex) => {
        const li = document.createElement('li');
        li.dataset.id = word.id;
        li.dataset.search = [ex.zh, ex.py, ex.fr].join(' ').toLowerCase();

        const label = document.createElement('span');
        label.className = 'vocab-ex-num';
        label.textContent = ctx.t('vocab.exNum', { n: word.ord });
        li.appendChild(label);
        li.appendChild(document.createTextNode(' '));

        const zh = document.createElement('span');
        zh.className = 'vocab-ex-zh';
        zh.textContent = ex.zh;
        li.appendChild(zh);

        li.appendChild(document.createTextNode(' (' + ex.py + ' - ' + ex.fr + ')'));
        list.appendChild(li);
      });
    });
    void group;

    box.appendChild(heading);
    box.appendChild(list);
    return box;
  };

  HSK.vocab.buildSection = (group, wordsById, ctx, template) => {
    const section = document.createElement('section');
    section.className = 'vocab-section';
    section.dataset.cat = group.id;

    const header = document.createElement('div');
    header.className = 'vocab-header';
    const h2 = document.createElement('h2');
    h2.textContent = group.displayTitle || group.title;
    const badge = document.createElement('span');
    badge.className = 'vocab-badge';
    badge.textContent = ctx.t('vocab.badge', { range: group.range, count: wordsCount(group, wordsById) });
    header.appendChild(h2);
    header.appendChild(badge);
    section.appendChild(header);

    if (group.logic) {
      const logic = document.createElement('div');
      logic.className = 'vocab-logic';
      logic.innerHTML = HSK.vocab.resolveTokens(group.logic, wordsById);
      section.appendChild(logic);
    }

    group.subgroups.forEach((sg) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'vocab-subgroup';
      wrapper.dataset.subgroupName = sg.displayName || sg.name;

      if (sg.displayName || sg.name) {
        const title = document.createElement('div');
        title.className = 'vocab-subgroup-title';
        title.textContent = sg.displayName || sg.name;
        wrapper.appendChild(title);
      }

      const grid = document.createElement('ul');
      grid.className = 'vocab-grid';
      sg.words.forEach((id) => {
        const word = wordsById[id];
        if (word) grid.appendChild(HSK.vocab.buildCard(word, false, ctx, template, wordsById));
      });
      wrapper.appendChild(grid);

      wrapper.appendChild(HSK.vocab.buildExamplesBox(group, sg, wordsById, ctx));
      section.appendChild(wrapper);
    });

    return section;
  };

  function wordsCount(group, wordsById) {
    return group.subgroups.reduce((acc, sg) => acc + sg.words.filter((id) => wordsById[id]).length, 0);
  }
})();
