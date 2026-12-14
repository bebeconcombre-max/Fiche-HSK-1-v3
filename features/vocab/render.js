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
        return w ? w.zh : m;
      });

  HSK.vocab.deaccent = (text) =>
    String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function buildHanziContent(word, ctx) {
    const frag = document.createDocumentFragment();
    HSK.lib.pinyin.hanziTones(word).forEach(({ ch, tone }) => {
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
    return frag;
  }

  HSK.vocab.buildCard = (word, isLearned, ctx, template, wordsById) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.id = 'card-' + word.n;
    card.dataset.n = String(word.n);
    card.dataset.search = [
      word.n, word.zh, word.py, word.fr, word.en,
      HSK.lib.pinyin.displayPinyin(word), HSK.vocab.deaccent(word.py),
    ].join(' ').toLowerCase();
    card.classList.toggle('learned', isLearned);
    card.querySelector('.vocab-num').textContent = ctx.t('vocab.cardNum', { n: word.n });
    const check = card.querySelector('.vocab-check');
    check.checked = isLearned;
    check.setAttribute('aria-label', ctx.t('vocab.learnAria'));
    check.setAttribute('title', ctx.t('vocab.learnAria'));
    const hanzi = card.querySelector('.vocab-hanzi');
    hanzi.replaceChildren(buildHanziContent(word, ctx));
    card.querySelector('.vocab-pinyin').textContent = HSK.lib.pinyin.displayPinyin(word);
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
    subgroup.words.forEach((id, idx) => {
      const word = wordsById[id];
      if (!word || !word.example) return;
      const ex = word.example;
      const colonIdx = ex.indexOf(':');
      const rest = colonIdx !== -1 ? ex.slice(colonIdx + 1).trim() : ex;
      const parenIdx = rest.indexOf('(');
      const zhPart = parenIdx !== -1 ? rest.slice(0, parenIdx).trim() : rest;
      const transPart = parenIdx !== -1 ? rest.slice(parenIdx).trim() : '';

      const li = document.createElement('li');
      li.dataset.n = String(word.n);
      li.dataset.search = ex.toLowerCase();

      const label = document.createElement('span');
      label.className = 'vocab-ex-num';
      label.textContent = ctx.t('vocab.exNum', { n: word.n });
      li.appendChild(label);
      li.appendChild(document.createTextNode(' '));

      const zh = document.createElement('span');
      zh.className = 'vocab-ex-zh';
      zh.textContent = zhPart;
      li.appendChild(zh);

      if (transPart) li.appendChild(document.createTextNode(' ' + transPart));
      list.appendChild(li);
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
    h2.textContent = group.title;
    const badge = document.createElement('span');
    badge.className = 'vocab-badge';
    badge.textContent = ctx.t('vocab.badge', { range: group.range, count: wordsCount(group, wordsById) });
    header.appendChild(h2);
    header.appendChild(badge);
    section.appendChild(header);

    const logic = document.createElement('div');
    logic.className = 'vocab-logic';
    logic.innerHTML = HSK.vocab.resolveTokens(group.logic || '', wordsById);
    section.appendChild(logic);

    group.subgroups.forEach((sg) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'vocab-subgroup';
      wrapper.dataset.subgroupName = sg.name;

      const title = document.createElement('div');
      title.className = 'vocab-subgroup-title';
      title.textContent = sg.name;
      wrapper.appendChild(title);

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
