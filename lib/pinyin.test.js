(() => {
  'use strict';
  const { register, assertEqual, assertDeepEqual } = window.HSK.tests;
  const { colorizeSyllables, displayPinyin, hanziTones } = window.HSK.lib.pinyin;

  register('pinyin : colorize (dōng xi) → tons [1, 5]', () => {
    assertDeepEqual(colorizeSyllables({ syl: ['d\u014dng', 'xi'] }), [
      { text: 'd\u014dng', tone: 1 },
      { text: 'xi', tone: 5 },
    ]);
  });
  register('pinyin : colorize mot composé (wǒ men) → tons [3, 5]', () => {
    assertDeepEqual(colorizeSyllables({ syl: ['w\u01d2', 'men'] }), [
      { text: 'w\u01d2', tone: 3 },
      { text: 'men', tone: 5 },
    ]);
  });
  register('pinyin : colorize sans syl → []', () => assertDeepEqual(colorizeSyllables({ zh: '东西' }), []));
  register('pinyin : displayPinyin recolle sans espaces (dōng xi → dōngxi)', () => {
    assertEqual(displayPinyin({ syl: ['d\u014dng', 'xi'] }), 'd\u014dngxi');
  });
  register('pinyin : displayPinyin trois syllabes (bú kè qi → búkèqi)', () => {
    assertEqual(displayPinyin({ syl: ['b\u00fa', 'k\u00e8', 'qi'] }), 'b\u00fak\u00e8qi');
  });
  register("pinyin : displayPinyin apostrophe (nǚ ér → nǚér)", () => {
    assertEqual(displayPinyin({ syl: ['n\u01da', '\u00e9r'] }), 'n\u01da\u00e9r');
  });
  register('pinyin : displayPinyin sans syl → chaîne vide', () => assertEqual(displayPinyin({ zh: '东西' }), ''));
  register('pinyin : hanziTones (东西) → [1, 5]', () => {
    assertDeepEqual(hanziTones({ zh: '\u4e1c\u897f', syl: ['d\u014dng', 'xi'] }), [
      { ch: '\u4e1c', tone: 1 },
      { ch: '\u897f', tone: 5 },
    ]);
  });
  register('pinyin : hanziTones 儿 suffixe (哪儿 nǎr) → [3, 3]', () => {
    assertDeepEqual(hanziTones({ zh: '\u54ea\u513f', syl: ['n\u01cer'] }), [
      { ch: '\u54ea', tone: 3 },
      { ch: '\u513f', tone: 3 },
    ]);
  });
  register('pinyin : hanziTones 儿 syllabe propre (女儿 nǚ ér) → [3, 2]', () => {
    assertDeepEqual(hanziTones({ zh: '\u5973\u513f', syl: ['n\u01da', '\u00e9r'] }), [
      { ch: '\u5973', tone: 3 },
      { ch: '\u513f', tone: 2 },
    ]);
  });
  register('pinyin : hanziTones syllabe sans marque → tone 5 (气)', () => {
    assertDeepEqual(hanziTones({ zh: '\u4e0d\u5ba2\u6c14', syl: ['b\u00fa', 'k\u00e8', 'qi'] })[2].tone, 5);
  });
  register('pinyin : hanziTones sans syl → tone 5 (neutre)', () => {
    assertDeepEqual(hanziTones({ zh: '\u6c49' }), [{ ch: '\u6c49', tone: 5 }]);
  });
})();
