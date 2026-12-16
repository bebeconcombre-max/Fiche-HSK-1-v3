(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const router = {
    _view: null,
    _current: null,

    routes() {
      return HSK.registry.list().filter((f) => f.meta && f.meta.route);
    },

    buildMenu() {
      const menu = HSK.el('routeMenu');
      if (!menu) return;
      menu.replaceChildren();
      this.routes().forEach((feature) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.route = feature.meta.route;
        btn.textContent = HSK.t(feature.meta.titleKey);
        if (typeof feature.meta.badgeCount === 'function') {
          const badge = document.createElement('span');
          badge.className = 'route-count';
          btn.appendChild(badge);
        }
        btn.addEventListener('click', () => {
          window.location.hash = '#/' + feature.meta.route;
        });
        menu.appendChild(btn);
      });
      this.updateBadges();
    },

    updateBadges() {
      const menu = HSK.el('routeMenu');
      if (!menu) return;
      this.routes().forEach((feature) => {
        if (typeof feature.meta.badgeCount !== 'function') return;
        const btn = menu.querySelector('button[data-route="' + feature.meta.route + '"]');
        const badge = btn && btn.querySelector('.route-count');
        if (badge) badge.textContent = ' (' + String(feature.meta.badgeCount()) + ')';
      });
    },

    start(view) {
      this._view = view;
      this.buildMenu();
      document.addEventListener('hsk:progress', () => this.updateBadges());
      window.addEventListener('hashchange', () => this.render());
      this.render();
    },

    currentRouteName() {
      const hash = window.location.hash || '#/vocab';
      return hash.replace(/^#\//, '').split('?')[0] || 'vocab';
    },

    render() {
      const name = this.currentRouteName();
      const routes = this.routes();
      const feature = routes.find((f) => f.meta.route === name) || routes[0];
      if (!feature || !this._view) return;

      if (this._current && typeof this._current.unmount === 'function') {
        this._current.unmount();
      }
      this._current = feature;
      document.body.dataset.route = feature.meta.route;
      feature.mount(this._view, HSK.createCtx(feature.name));

      const menu = HSK.el('routeMenu');
      if (menu) {
        menu.querySelectorAll('button').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.route === feature.meta.route);
        });
      }
      this.updateBadges();
      this._view.scrollTop = 0;
      window.scrollTo(0, 0);
    },

    rerender() {
      this.render();
    },
  };

  HSK.router = router;
})();
