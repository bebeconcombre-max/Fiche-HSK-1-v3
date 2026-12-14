(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});
  HSK.ui = HSK.ui || {};

  HSK.ui.createWordPopover = (className = 'story-popover') => {
    const pop = document.createElement('div');
    pop.className = className;
    pop.setAttribute('role', 'tooltip');

    const header = document.createElement('div');
    header.className = className + '-header';
    const zh = document.createElement('span');
    zh.className = className + '-zh';
    const py = document.createElement('span');
    py.className = className + '-py';
    header.appendChild(zh);
    header.appendChild(py);

    const fr = document.createElement('div');
    fr.className = className + '-fr';
    const badge = document.createElement('div');
    badge.className = className + '-badge';

    pop.appendChild(header);
    pop.appendChild(fr);
    pop.appendChild(badge);

    let activeAnchor = null;

    function show(anchor, info) {
      if (activeAnchor) activeAnchor.classList.remove('active-word');
      activeAnchor = anchor;
      anchor.classList.add('active-word');
      zh.textContent = info.zh || anchor.getAttribute('data-word') || '';
      py.textContent = info.py || '';
      fr.textContent = info.fr || '';
      badge.textContent = info.tag || '';
      pop.style.display = 'block';
      const rect = anchor.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      let left = rect.left + rect.width / 2 - popRect.width / 2;
      left = Math.max(10, Math.min(left, window.innerWidth - popRect.width - 10));
      let top = rect.top - popRect.height - 8;
      if (top < 10) top = rect.bottom + 8;
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
    }

    function hide() {
      pop.style.display = 'none';
      if (activeAnchor) {
        activeAnchor.classList.remove('active-word');
        activeAnchor = null;
      }
    }

    return {
      el: pop,
      show,
      hide,
      isOpen: () => pop.style.display === 'block',
      activeAnchor: () => activeAnchor,
    };
  };

  HSK.ui.attachWordPopover = (root, popover, getLexicon) => {
    const onClick = (e) => {
      const target = e.target.closest('.story-word');
      if (target && root.contains(target)) {
        e.stopPropagation();
        const word = target.getAttribute('data-word');
        const info = word ? getLexicon()[word] : null;
        if (!info) return;
        if (popover.activeAnchor() === target && popover.isOpen()) {
          popover.hide();
          return;
        }
        popover.show(target, info);
      } else if (!e.target.closest('.' + popover.el.className)) {
        popover.hide();
      }
    };
    const onScroll = () => {
      if (popover.isOpen()) popover.hide();
    };
    root.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return function detach() {
      root.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  };
})();
