(() => {
  'use strict';
  const { register, assertEqual } = window.HSK.tests;
  const { detectTone } = window.HSK.lib.tones;

  register('tones : 1er ton (mā) → 1', () => assertEqual(detectTone('m\u0101'), 1, 'mā'));
  register('tones : 2e ton (má) → 2', () => assertEqual(detectTone('m\u00e1'), 2, 'má'));
  register('tones : 3e ton (mǎ) → 3', () => assertEqual(detectTone('m\u01ce'), 3, 'mǎ'));
  register('tones : 4e ton (mà) → 4', () => assertEqual(detectTone('m\u00e0'), 4, 'mà'));
  register('tones : ton neutre (ma) → 5', () => assertEqual(detectTone('ma'), 5, 'ma'));
  register('tones : ü caron (nǚ) → 3', () => assertEqual(detectTone('n\u01da'), 3, 'nǚ'));
  register('tones : ü grave (lǜ) → 4', () => assertEqual(detectTone('l\u01dc'), 4, 'lǜ'));
  register('tones : ü macron (lǖ) → 1', () => assertEqual(detectTone('l\u01d6'), 1, 'lǖ'));
  register('tones : majuscule Ǖ → 1', () => assertEqual(detectTone('\u01d5'), 1, 'Ǖ'));
  register('tones : majuscule Ǜ → 4', () => assertEqual(detectTone('\u01db'), 4, 'Ǜ'));
  register('tones : chaîne vide → 5', () => assertEqual(detectTone(''), 5, '""'));
  register('tones : apostrophe (n\u01da\'\u00e9r) \u2192 2 (\u00e9 test\u00e9 en premier)', () => assertEqual(detectTone("n\u01da'\u00e9r"), 2, "n\u01da'\u00e9r"));
  register('tones : apostrophe syllabe creus\u00e9e (n\u01da\'\u011br) \u2192 3', () => assertEqual(detectTone("n\u01da'\u011br"), 3, "n\u01da'\u011br"));
  register('tones : mot composé (xuésheng) → 2', () => assertEqual(detectTone('xu\u00e9sheng'), 2, 'xuésheng'));
})();
