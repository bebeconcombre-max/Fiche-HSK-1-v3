(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.lib = HSK.lib || {};

  const TONE_RANGES = [
    /[\u0101\u0113\u012b\u014d\u016b\u01d6\u0100\u0112\u012a\u014c\u016a\u01d5]/,
    /[\u00e1\u00e9\u00ed\u00f3\u00fa\u01d8\u00c1\u00c9\u00cd\u00d3\u00da\u01d7]/,
    /[\u01ce\u011b\u01d0\u01d2\u01d4\u01da\u01cd\u011a\u01cf\u01d1\u01d3\u01d9]/,
    /[\u00e0\u00e8\u00ec\u00f2\u00f9\u01dc\u00c0\u00c8\u00cc\u00d2\u00d9\u01db]/,
  ];

  function detectTone(syllable) {
    const s = String(syllable || '');
    for (let tone = 0; tone < TONE_RANGES.length; tone++) {
      if (TONE_RANGES[tone].test(s)) return tone + 1;
    }
    return 5;
  }

  HSK.lib.tones = { detectTone };
})();
