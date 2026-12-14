(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  // SVG legacy déplacés tels quels depuis index.legacy.html (balisage statique de confiance).
  const SCHEMAS = [
    "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect width=\"360\" height=\"175\" rx=\"8\" fill=\"#f8fafc\"/>\n        <!-- Repères de hauteur vocale -->\n        <line x1=\"40\" y1=\"25\" x2=\"340\" y2=\"25\" stroke=\"#cbd5e1\" stroke-dasharray=\"4\"/>\n        <line x1=\"40\" y1=\"60\" x2=\"340\" y2=\"60\" stroke=\"#cbd5e1\" stroke-dasharray=\"4\"/>\n        <line x1=\"40\" y1=\"95\" x2=\"340\" y2=\"95\" stroke=\"#cbd5e1\" stroke-dasharray=\"4\"/>\n        <line x1=\"40\" y1=\"130\" x2=\"340\" y2=\"130\" stroke=\"#cbd5e1\" stroke-dasharray=\"4\"/>\n        <text x=\"10\" y=\"30\" font-size=\"10\" fill=\"#64748b\">Aigu (5)</text>\n        <text x=\"10\" y=\"80\" font-size=\"10\" fill=\"#64748b\">Moyen (3)</text>\n        <text x=\"10\" y=\"133\" font-size=\"10\" fill=\"#64748b\">Grave (1)</text>\n        <!-- 1er ton : bleu -->\n        <line x1=\"55\" y1=\"28\" x2=\"105\" y2=\"28\" stroke=\"#2563eb\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n        <text x=\"80\" y=\"152\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#2563eb\">1er : mā (妈)</text>\n        <text x=\"80\" y=\"165\" font-size=\"9\" text-anchor=\"middle\" fill=\"#475569\">Haut & plat</text>\n        <!-- 2e ton : vert -->\n        <line x1=\"125\" y1=\"95\" x2=\"170\" y2=\"28\" stroke=\"#059669\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n        <text x=\"148\" y=\"152\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#059669\">2e : má (麻)</text>\n        <text x=\"148\" y=\"165\" font-size=\"9\" text-anchor=\"middle\" fill=\"#475569\">Montant (hein?)</text>\n        <!-- 3e ton : rouge -->\n        <polyline points=\"190,95 215,130 242,75\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <text x=\"216\" y=\"152\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">3e : mǎ (马)</text>\n        <text x=\"216\" y=\"165\" font-size=\"9\" text-anchor=\"middle\" fill=\"#475569\">Bas & creusé</text>\n        <!-- 4e ton : jaune -->\n        <line x1=\"262\" y1=\"28\" x2=\"305\" y2=\"130\" stroke=\"#eab308\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n        <text x=\"284\" y=\"152\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#ca8a04\">4e : mà (骂)</text>\n        <text x=\"284\" y=\"165\" font-size=\"9\" text-anchor=\"middle\" fill=\"#475569\">Descendant sec</text>\n        <!-- Ton neutre (5e ton) : noir -->\n        <circle cx=\"332\" cy=\"85\" r=\"4.5\" fill=\"#0f172a\"/>\n        <text x=\"332\" y=\"152\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">ma (吗)</text>\n        <text x=\"332\" y=\"165\" font-size=\"9\" text-anchor=\"middle\" fill=\"#475569\">Court/léger</text>\n      </svg>",
    "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect width=\"360\" height=\"175\" rx=\"8\" fill=\"#f0f9ff\"/>\n        <!-- Espace -->\n        <text x=\"180\" y=\"20\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0369a1\">ESPACE (方位词)</text>\n        <rect x=\"130\" y=\"63\" width=\"100\" height=\"46\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n        <text x=\"180\" y=\"90\" font-size=\"11.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0c4a6e\">里面 lǐmiàn</text>\n        <text x=\"180\" y=\"43\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0284c7\">上 shàng (haut / sur)</text>\n        <text x=\"180\" y=\"132\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0284c7\">下 xià (bas / sous)</text>\n        <text x=\"68\" y=\"84\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0284c7\">前面 (devant)</text>\n        <text x=\"68\" y=\"98\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#334155\">qiánmiàn</text>\n        <text x=\"292\" y=\"84\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0284c7\">后面 (derrière)</text>\n        <text x=\"292\" y=\"98\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#334155\">hòumiàn</text>\n        <text x=\"180\" y=\"160\" font-size=\"10\" text-anchor=\"middle\" fill=\"#0369a1\">Ex: 桌子上面 (sur la table) • 饭店前面 (devant le restaurant)</text>\n      </svg>",
    "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect width=\"360\" height=\"175\" rx=\"8\" fill=\"#f5f3ff\"/>\n        <text x=\"180\" y=\"20\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#5b21b6\">ORDRE D'OR DE LA PHRASE CHINOISE</text>\n\n        <!-- Blocs syntaxiques -->\n        <rect x=\"12\" y=\"34\" width=\"56\" height=\"42\" rx=\"6\" fill=\"#2563eb\"/>\n        <text x=\"40\" y=\"52\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"white\">Sujet</text>\n        <text x=\"40\" y=\"66\" font-size=\"9\" text-anchor=\"middle\" fill=\"#dbeafe\">我 wǒ</text>\n\n        <text x=\"75\" y=\"59\" font-size=\"12\" font-weight=\"bold\" fill=\"#7c3aed\">+</text>\n\n        <rect x=\"84\" y=\"34\" width=\"64\" height=\"42\" rx=\"6\" fill=\"#d97706\"/>\n        <text x=\"116\" y=\"52\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"white\">Temps</text>\n        <text x=\"116\" y=\"66\" font-size=\"9\" text-anchor=\"middle\" fill=\"#fef3c7\">今天 jīntiān</text>\n\n        <text x=\"155\" y=\"59\" font-size=\"12\" font-weight=\"bold\" fill=\"#7c3aed\">+</text>\n\n        <rect x=\"164\" y=\"34\" width=\"84\" height=\"42\" rx=\"6\" fill=\"#059669\"/>\n        <text x=\"206\" y=\"52\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"white\">在 + Lieu</text>\n        <text x=\"206\" y=\"66\" font-size=\"9\" text-anchor=\"middle\" fill=\"#d1fae5\">在学校 zài xuéxiào</text>\n\n        <text x=\"255\" y=\"59\" font-size=\"12\" font-weight=\"bold\" fill=\"#7c3aed\">+</text>\n\n        <rect x=\"264\" y=\"34\" width=\"84\" height=\"42\" rx=\"6\" fill=\"#dc2626\"/>\n        <text x=\"306\" y=\"52\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"white\">Verbe + Obj</text>\n        <text x=\"306\" y=\"66\" font-size=\"9\" text-anchor=\"middle\" fill=\"#fee2e2\">学习汉语</text>\n\n        <!-- 4 Particules Auxiliaires (39-42) -->\n        <text x=\"180\" y=\"96\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#4c1d95\">Les 4 Auxiliaires Clés (N° 39–42) :</text>\n        <rect x=\"12\" y=\"104\" width=\"80\" height=\"58\" rx=\"5\" fill=\"white\" stroke=\"#c4b5fd\"/>\n        <text x=\"52\" y=\"121\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">的 de</text>\n        <text x=\"52\" y=\"136\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#334155\">Possession / Qualité</text>\n        <text x=\"52\" y=\"150\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#6d28d9\">我的书 (mon livre)</text>\n\n        <rect x=\"98\" y=\"104\" width=\"80\" height=\"58\" rx=\"5\" fill=\"white\" stroke=\"#c4b5fd\"/>\n        <text x=\"138\" y=\"121\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">了 le</text>\n        <text x=\"138\" y=\"136\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#334155\">Action accomplie /</text>\n        <text x=\"138\" y=\"150\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#6d28d9\">changement d'état</text>\n\n        <rect x=\"184\" y=\"104\" width=\"80\" height=\"58\" rx=\"5\" fill=\"white\" stroke=\"#c4b5fd\"/>\n        <text x=\"224\" y=\"121\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">吗 ma</text>\n        <text x=\"224\" y=\"136\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#334155\">Question fermée</text>\n        <text x=\"224\" y=\"150\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#6d28d9\">(Oui / Non) en fin</text>\n\n        <rect x=\"270\" y=\"104\" width=\"78\" height=\"58\" rx=\"5\" fill=\"white\" stroke=\"#c4b5fd\"/>\n        <text x=\"309\" y=\"121\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">呢 ne</text>\n        <text x=\"309\" y=\"136\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#334155\">« Et toi ? » /</text>\n        <text x=\"309\" y=\"150\" font-size=\"8.5\" text-anchor=\"middle\" fill=\"#6d28d9\">« Où est... ? »</text>\n      </svg>",
  ];

  function rangeOf(words, ctx) {
    const all = ctx.words({ level: 1 });
    const nums = [];
    words.forEach((zh) => {
      const w = all.find((x) => x.zh === zh || x.zh.startsWith(zh + ' ('));
      if (w) nums.push(w.n);
    });
    if (!nums.length) return '';
    return 'N\u00b0 ' + Math.min.apply(null, nums) + '\u2013' + Math.max.apply(null, nums);
  }

  HSK.registry.register('reference', {
    meta: { order: 3, route: 'reference', titleKey: 'nav.reference' },

    mount(view, ctx) {
      const fragment = document.createDocumentFragment();
      const grid = document.createElement('div');
      grid.className = 'ref-grid';
      grid.id = 'refGrid';

      const titles = [
        ctx.t('ref.tones'),
        ctx.t('ref.space', { range: rangeOf(['\u91cc\u9762', '\u4e0a', '\u4e0b', '\u524d\u9762', '\u540e\u9762'], ctx) }),
        ctx.t('ref.syntax'),
      ];

      SCHEMAS.forEach((svg, i) => {
        const card = document.createElement('div');
        card.className = 'ref-card';
        const h3 = document.createElement('h3');
        h3.textContent = titles[i];
        card.appendChild(h3);
        const holder = document.createElement('div');
        holder.innerHTML = svg;
        card.appendChild(holder.firstElementChild);
        grid.appendChild(card);
      });

      const particles = document.createElement('div');
      particles.style.display = 'none';
      particles.dataset.range = rangeOf(['\u7684', '\u4e86', '\u5417', '\u5462'], ctx);
      grid.appendChild(particles);

      fragment.appendChild(grid);
      view.replaceChildren(fragment);

      const particleRange = particles.dataset.range;
      const syntaxCard = grid.children[2];
      const EN_DASH = String.fromCharCode(0x2013);
      if (syntaxCard) {
        const svg = syntaxCard.querySelector('svg');
        const texts = svg ? svg.querySelectorAll('text') : [];
        texts.forEach((t) => {
          if (t.textContent.includes('39' + EN_DASH + '42')) {
            t.textContent = ctx.t('ref.particles', { range: particleRange });
          }
        });
      }

      this.unmount = () => {};
    },

    unmount() {},
  });
})();
