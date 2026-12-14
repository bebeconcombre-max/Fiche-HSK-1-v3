(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const cases = [];

  function format(value) {
    try {
      return JSON.stringify(value);
    } catch (e) {
      return String(value);
    }
  }

  function fail(message) {
    throw new Error(message);
  }

  function assertOk(value, message) {
    if (!value) fail(message || 'attendu : valeur véridique');
  }

  function assertEqual(actual, expected, message) {
    if (actual !== expected) {
      fail((message || 'assertEqual') + ' : attendu ' + format(expected) + ', obtenu ' + format(actual));
    }
  }

  function assertDeepEqual(actual, expected, message) {
    const a = format(actual);
    const b = format(expected);
    if (a !== b) fail((message || 'assertDeepEqual') + ' : attendu ' + b + ', obtenu ' + a);
  }

  HSK.tests = {
    register(name, fn) {
      cases.push({ name, fn });
    },
    assertOk,
    assertEqual,
    assertDeepEqual,
    runAll(report) {
      const results = cases.map((c) => {
        try {
          c.fn();
          return { name: c.name, ok: true };
        } catch (err) {
          return { name: c.name, ok: false, error: err && err.message ? err.message : String(err) };
        }
      });
      const summary = {
        total: results.length,
        passed: results.filter((r) => r.ok).length,
        failed: results.filter((r) => !r.ok).length,
        results,
      };
      if (typeof report === 'function') report(summary);
      return summary;
    },
  };
})();
