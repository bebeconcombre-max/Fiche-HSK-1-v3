(() => {
  'use strict';
  const { register, assertEqual, assertDeepEqual, assertOk } = window.HSK.tests;
  const { buildKeys, tokenize } = window.HSK.lib.tokenizer;

  const LEXICON = {
    '\u4f60\u597d': { py: 'n\u01d0 h\u01ceo', fr: 'bonjour' },
    '\u6211': { py: 'w\u01d2', fr: 'je' },
    '\u662f': { py: 'sh\u00ec', fr: '\u00eatre' },
    '\u4e2d\u56fd': { py: 'Zh\u014dnggu\u00f3', fr: 'Chine' },
    '\u4e2d\u56fd\u4eba': { py: 'Zh\u014dnggu\u00f3r\u00e9n', fr: 'Chinois' },
    '\u5b66\u751f': { py: 'xu\u00e9sheng', fr: '\u00e9tudiant' },
    '\u4e1c\u897f': { py: 'd\u014dngxi', fr: 'chose' },
  };

  register('tokenizer : buildKeys trie du plus long au plus court', () => {
    const keys = buildKeys(LEXICON);
    assertEqual(keys[0], '\u4e2d\u56fd\u4eba', 'première clé');
    assertOk(keys.indexOf('\u6211') > keys.indexOf('\u4e2d\u56fd'), '我 après 中国');
  });

  register('tokenizer : plus long match (中国人 en un seul mot)', () => {
    const tokens = tokenize('\u4e2d\u56fd\u4eba', LEXICON);
    assertEqual(tokens.length, 1, 'un token');
    assertEqual(tokens[0].word, '\u4e2d\u56fd\u4eba');
    assertEqual(tokens[0].info.fr, 'Chinois');
  });

  register('tokenizer : préférence du plus long (东西 vs rien)', () => {
    const tokens = tokenize('\u4e70\u4e1c\u897f', LEXICON);
    assertEqual(tokens[0].text, '\u4e70');
    assertEqual(tokens[1].word, '\u4e1c\u897f');
  });

  register('tokenizer : phrase mixte avec ponctuation', () => {
    const tokens = tokenize('\u4f60\u597d\uff0c\u6211\u662f\u5b66\u751f\u3002', LEXICON);
    const words = tokens.filter((t) => t.word).map((t) => t.word);
    assertDeepEqual(words, ['\u4f60\u597d', '\u6211', '\u662f', '\u5b66\u751f']);
    assertDeepEqual(tokens.filter((t) => !t.word).map((t) => t.text), ['\uff0c', '\u3002']);
  });

  register('tokenizer : texte sans correspondance → un seul bloc', () => {
    const tokens = tokenize('\uff01\uff1f', LEXICON);
    assertEqual(tokens.length, 1, 'un token');
    assertOk(!tokens[0].word, 'pas de word');
    assertEqual(tokens[0].text, '\uff01\uff1f');
  });

  register('tokenizer : texte vide → []', () => assertDeepEqual(tokenize('', LEXICON), []));

  register('tokenizer : clés pré-calculées réutilisables', () => {
    const keys = buildKeys(LEXICON);
    const tokens = tokenize('\u4e2d\u56fd\u4eba', LEXICON, keys);
    assertEqual(tokens.length, 1, 'un token');
    assertEqual(tokens[0].word, '\u4e2d\u56fd\u4eba');
  });

  register('tokenizer : info attachée au token', () => {
    const tokens = tokenize('\u4e1c\u897f', LEXICON);
    assertEqual(tokens[0].info.py, 'd\u014dngxi');
  });

  register('tokenizer : chevauchement (名学生)', () => {
    const tokens = tokenize('\u4e24\u540d\u5b66\u751f', { '\u540d': {}, '\u5b66\u751f': LEXICON['\u5b66\u751f'] });
    assertEqual(tokens[0].text, '\u4e24');
    assertEqual(tokens[1].word, '\u540d');
    assertEqual(tokens[2].word, '\u5b66\u751f');
  });

  register('tokenizer : lexique vide → blocs bruts', () => {
    const tokens = tokenize('\u4f60\u597d', {});
    assertDeepEqual(tokens, [{ text: '\u4f60\u597d' }]);
  });
})();
