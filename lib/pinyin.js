(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.lib = HSK.lib || {};

  const HANZI_RE = /[\u4e00-\u9fff]/;

  function syllables(word) {
    return Array.isArray(word && word.syl) ? word.syl : [];
  }

  function colorizeSyllables(word) {
    return syllables(word).map((text) => ({ text, tone: HSK.lib.tones.detectTone(text) }));
  }

  function displayPinyin(word) {
    return syllables(word).join('');
  }

  function hanziTones(word) {
    const syl = syllables(word);
    let sylIdx = 0;
    return Array.from(String(word && word.zh) || '').map((ch) => {
      if (!HANZI_RE.test(ch)) return { ch, tone: 0 };
      if (ch === '\u513f' && sylIdx > 0 && syl[sylIdx - 1] && /r$/.test(syl[sylIdx - 1])) {
        return { ch, tone: HSK.lib.tones.detectTone(syl[sylIdx - 1]) };
      }
      const sylText = syl[sylIdx] !== undefined ? syl[sylIdx] : syl[syl.length - 1] || '';
      sylIdx++;
      return { ch, tone: HSK.lib.tones.detectTone(sylText) };
    });
  }

  HSK.lib.pinyin = { colorizeSyllables, displayPinyin, hanziTones };
})();
