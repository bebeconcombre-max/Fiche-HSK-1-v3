(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.lib = HSK.lib || {};

  function buildKeys(lexicon) {
    return Object.keys(lexicon || {}).sort((a, b) => b.length - a.length);
  }

  function tokenize(text, lexicon, keys) {
    const raw = String(text == null ? '' : text);
    const sortedKeys = keys || buildKeys(lexicon);
    const tokens = [];
    let buffer = '';
    let i = 0;
    const flush = () => {
      if (buffer) {
        tokens.push({ text: buffer });
        buffer = '';
      }
    };
    while (i < raw.length) {
      let matched = null;
      for (const key of sortedKeys) {
        if (key && raw.startsWith(key, i)) {
          matched = key;
          break;
        }
      }
      if (matched) {
        flush();
        tokens.push({ text: matched, word: matched, info: lexicon[matched] });
        i += matched.length;
      } else {
        buffer += raw[i];
        i++;
      }
    }
    flush();
    return tokens;
  }

  HSK.lib.tokenizer = { buildKeys, tokenize };
})();
