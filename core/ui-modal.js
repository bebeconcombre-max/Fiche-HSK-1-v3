(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.ui = HSK.ui || {};

  HSK.ui.createModal = ({ className, ariaLabelledBy } = {}) => {
    const backdrop = document.createElement('div');
    backdrop.className = className + '-backdrop';
    const dialog = document.createElement('div');
    dialog.className = className;
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    if (ariaLabelledBy) dialog.setAttribute('aria-labelledby', ariaLabelledBy);
    backdrop.appendChild(dialog);

    let lastFocused = null;
    let built = false;

    function focusables() {
      return dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    }

    function onKeydown(e) {
      if (!backdrop.classList.contains('open')) return;
      if (e.key === 'Escape') {
        api.close();
        return;
      }
      if (e.key === 'Tab') {
        const list = focusables();
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function onBackdropClick(e) {
      if (e.target === backdrop) api.close();
    }

    const api = {
      backdrop,
      dialog,
      isOpen: () => backdrop.classList.contains('open'),
      open(buildContent) {
        if (!backdrop.parentNode) document.body.appendChild(backdrop);
        if (!built) {
          if (typeof buildContent === 'function') buildContent(dialog);
          built = true;
          document.addEventListener('keydown', onKeydown);
          backdrop.addEventListener('click', onBackdropClick);
        }
        lastFocused = document.activeElement;
        backdrop.classList.add('open');
        const list = focusables();
        if (list.length) list[0].focus();
      },
      close() {
        backdrop.classList.remove('open');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
        lastFocused = null;
      },
    };
    return api;
  };
})();
