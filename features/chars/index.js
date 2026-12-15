(() => {
  'use strict';
  const HSK = (window.HSK = window.HSK || {});

  const STROKE_CANVAS_SIZE = 172;
  const TIAN_ZIGE_SIZE = 176;
  const HANZI_WRITER_CDN = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';

  HSK.registry.register('chars', {
    meta: { order: 4, route: null, titleKey: null },

    mount(view, ctx) {
      void view;
      const store = {
        writer: null,
        charData: null,
        stepIndex: 0,
        writerPromise: null,
        writerFailed: false,
      };

      const modal = ctx.ui.createModal({ className: 'chars-modal', ariaLabelledBy: 'charsModalTitle' });

      function buildContent(dialog) {
        const header = document.createElement('div');
        header.className = 'chars-modal-header';
        const titleGroup = document.createElement('div');
        titleGroup.className = 'chars-modal-title-group';
        const big = document.createElement('span');
        big.className = 'chars-modal-big';
        big.id = 'charsModalTitle';
        const py = document.createElement('span');
        py.className = 'chars-modal-py';
        const tonePill = document.createElement('span');
        tonePill.className = 'chars-modal-tone-pill';
        titleGroup.appendChild(big);
        titleGroup.appendChild(py);
        titleGroup.appendChild(tonePill);
        const closeBtn = document.createElement('button');
        closeBtn.className = 'chars-modal-close';
        closeBtn.setAttribute('title', ctx.t('chars.close'));
        closeBtn.setAttribute('aria-label', ctx.t('chars.close'));
        closeBtn.textContent = '\u2715';
        closeBtn.addEventListener('click', modal.close);
        header.appendChild(titleGroup);
        header.appendChild(closeBtn);

        const body = document.createElement('div');
        body.className = 'chars-modal-body';
        const grid = document.createElement('div');
        grid.className = 'chars-grid';

        const panel = document.createElement('div');
        panel.className = 'chars-panel';
        const panelLabel = document.createElement('div');
        panelLabel.className = 'chars-panel-label';
        panelLabel.textContent = ctx.t('chars.panelLabel');
        const tianzige = document.createElement('div');
        tianzige.className = 'chars-tianzige';
        tianzige.id = 'charsTianzigeBox';
        const controls = document.createElement('div');
        controls.className = 'chars-controls';
        const replayBtn = document.createElement('button');
        replayBtn.className = 'chars-btn primary';
        replayBtn.textContent = ctx.t('chars.replay');
        const stepBtn = document.createElement('button');
        stepBtn.className = 'chars-btn';
        stepBtn.textContent = ctx.t('chars.step');
        replayBtn.addEventListener('click', replayStrokes);
        stepBtn.addEventListener('click', stepStroke);
        controls.appendChild(replayBtn);
        controls.appendChild(stepBtn);
        const counter = document.createElement('div');
        counter.className = 'chars-counter';
        counter.id = 'charsCounter';
        counter.textContent = ctx.t('chars.loading');
        panel.appendChild(panelLabel);
        panel.appendChild(tianzige);
        panel.appendChild(controls);
        panel.appendChild(counter);

        const etymPanel = document.createElement('div');
        etymPanel.className = 'chars-etym-panel';
        const etymTitle = document.createElement('h4');
        etymTitle.textContent = ctx.t('chars.etymTitle');
        const def = document.createElement('div');
        def.className = 'chars-etym-def';
        def.id = 'charsEtymDef';
        const text = document.createElement('p');
        text.className = 'chars-etym-text';
        text.id = 'charsEtymText';
        text.style.marginTop = '0.45rem';
        const usage = document.createElement('div');
        usage.className = 'chars-etym-usage';
        usage.id = 'charsEtymUsage';
        etymPanel.appendChild(etymTitle);
        etymPanel.appendChild(def);
        etymPanel.appendChild(text);
        etymPanel.appendChild(usage);

        grid.appendChild(panel);
        grid.appendChild(etymPanel);
        body.appendChild(grid);
        dialog.appendChild(header);
        dialog.appendChild(body);
      }

      function toneInfo(tone) {
        const key = 'chars.tone' + (tone >= 1 && tone <= 5 ? tone : 1);
        return ctx.t(key);
      }

      function getWordsUsingChar(ch) {
        const matches = ctx
          .words({ level: ctx.level })
          .filter((w) => w.zh.includes(ch) || (w.alt && w.alt.zh.includes(ch)))
          .slice(0, 4)
          .map((w) => {
            const zh = w.alt ? w.zh + ' (' + w.alt.zh + ')' : w.zh;
            const py = w.alt ? w.py + ' (' + w.alt.py + ')' : w.py;
            return '<strong>' + HSK.escHtml(zh) + '</strong> (' + HSK.escHtml(py) + ' : ' + HSK.escHtml(w.fr) + ')';
          });
        return matches.join(' \u2022 ');
      }

      function ensureWriter() {
        if (store.writerPromise) return store.writerPromise;
        store.writerPromise = HSK.loadScript(HANZI_WRITER_CDN).then(() => window.HanziWriter);
        store.writerPromise.catch(() => {
          store.writerFailed = true;
        });
        return store.writerPromise;
      }

      function renderFallback(targetDiv, counter, ch) {
        const glyphSize = Math.round(STROKE_CANVAS_SIZE * 0.73);
        const glyph = document.createElement('div');
        glyph.style.cssText =
          'width:' + STROKE_CANVAS_SIZE + 'px;height:' + STROKE_CANVAS_SIZE + 'px;display:flex;align-items:center;' +
          'justify-content:center;font-size:' + glyphSize + "px;font-family:'KaiTi','STKaiti','BiauKai','Noto Serif CJK SC',serif;" +
          'color:#0f172a;line-height:1;';
        glyph.textContent = ch;
        targetDiv.replaceChildren(glyph);
        counter.textContent = ctx.t('chars.fallback') + ' \u2014 ' + ctx.t('chars.offline');
      }

      function buildGrid(box) {
        const mid = TIAN_ZIGE_SIZE / 2;
        const gridSvg = HSK.svgEl('svg', {
          viewBox: '0 0 ' + TIAN_ZIGE_SIZE + ' ' + TIAN_ZIGE_SIZE,
          width: STROKE_CANVAS_SIZE,
          height: STROKE_CANVAS_SIZE,
        });
        gridSvg.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
        const lineAttrs = [
          [mid, 0, mid, TIAN_ZIGE_SIZE, '#fca5a5', '1.2', '4,4'],
          [0, mid, TIAN_ZIGE_SIZE, mid, '#fca5a5', '1.2', '4,4'],
          [0, 0, TIAN_ZIGE_SIZE, TIAN_ZIGE_SIZE, '#fecaca', '1', '3,4'],
          [TIAN_ZIGE_SIZE, 0, 0, TIAN_ZIGE_SIZE, '#fecaca', '1', '3,4'],
        ];
        lineAttrs.forEach(([x1, y1, x2, y2, stroke, width, dash]) => {
          gridSvg.appendChild(
            HSK.svgEl('line', { x1, y1, x2, y2, stroke, 'stroke-width': width, 'stroke-dasharray': dash })
          );
        });
        box.appendChild(gridSvg);
      }

      function renderCalligraphy(ch) {
        const box = HSK.el('charsTianzigeBox');
        const counter = HSK.el('charsCounter');
        box.replaceChildren();
        store.writer = null;
        store.charData = null;
        store.stepIndex = 0;

        buildGrid(box);

        const targetDiv = document.createElement('div');
        targetDiv.id = 'hanziWriterTarget';
        targetDiv.style.cssText =
          'width:' + STROKE_CANVAS_SIZE + 'px;height:' + STROKE_CANVAS_SIZE + 'px;position:relative;z-index:2;';
        box.appendChild(targetDiv);

        if (store.writerFailed) {
          renderFallback(targetDiv, counter, ch);
          return;
        }
        counter.textContent = ctx.t('chars.loading');
        ensureWriter()
          .then((HanziWriter) => HanziWriter.loadCharacterData(ch))
          .then((charData) => {
            store.charData = charData;
            store.stepIndex = charData.strokes.length;
            counter.textContent = ctx.t('chars.fullStroke', { count: charData.strokes.length });
            store.writer = window.HanziWriter.create('hanziWriterTarget', ch, {
              width: STROKE_CANVAS_SIZE,
              height: STROKE_CANVAS_SIZE,
              padding: 10,
              showOutline: true,
              outlineColor: '#e2e8f0',
              strokeColor: '#0f172a',
              radicalColor: '#dc2626',
              strokeAnimationSpeed: 1.15,
              delayBetweenStrokes: 240,
            });
            store.writer.animateCharacter();
          })
          .catch(() => {
            renderFallback(targetDiv, counter, ch);
          });
      }

      function replayStrokes() {
        if (store.writer && store.charData) {
          store.stepIndex = store.charData.strokes.length;
          HSK.el('charsCounter').textContent = ctx.t('chars.fullAnim', { count: store.charData.strokes.length });
          store.writer.animateCharacter();
        }
      }

      function stepStroke() {
        if (!store.charData) return;
        const total = store.charData.strokes.length;
        store.stepIndex = store.stepIndex >= total ? 1 : store.stepIndex + 1;

        const targetDiv = HSK.el('hanziWriterTarget');
        targetDiv.replaceChildren();
        const svg = HSK.svgEl('svg', { viewBox: '0 0 1024 1024', width: STROKE_CANVAS_SIZE, height: STROKE_CANVAS_SIZE });
        const g = HSK.svgEl('g', { transform: 'scale(1, -1) translate(0, -900)' });

        store.charData.strokes.forEach((d) => g.appendChild(HSK.svgEl('path', { d, fill: '#e2e8f0' })));
        for (let i = 0; i < store.stepIndex; i++) {
          g.appendChild(
            HSK.svgEl('path', { d: store.charData.strokes[i], fill: i === store.stepIndex - 1 ? '#dc2626' : '#0f172a' })
          );
        }
        svg.appendChild(g);

        for (let i = 0; i < store.stepIndex; i++) {
          const med = store.charData.medians[i];
          if (!med || med.length === 0) continue;
          const mx = med[0][0];
          const my = med[0][1];
          const sy = 900 - my;
          const active = i === store.stepIndex - 1;
          svg.appendChild(HSK.svgEl('circle', { cx: mx, cy: sy, r: '44', fill: active ? '#dc2626' : '#2563eb' }));
          const txt = HSK.svgEl('text', {
            x: mx, y: sy + 16, 'font-size': '46', 'font-weight': 'bold', 'text-anchor': 'middle', fill: '#ffffff',
          });
          txt.textContent = String(i + 1);
          svg.appendChild(txt);
        }

        targetDiv.appendChild(svg);
        HSK.el('charsCounter').textContent = ctx.t('chars.stepCounter', { step: store.stepIndex, total });
      }

      this.api = {
        openChar(ch) {
          try {
            const data = ctx.characters()[ch];
            if (!data) {
              console.warn('openChar : aucune donn\u00e9e d\u2019inspection pour le caract\u00e8re \u00ab ' + ch + ' \u00bb');
              return;
            }
            modal.open(buildContent);
            const dialog = modal.dialog;
            dialog.querySelector('#charsModalTitle').textContent = ch;
            dialog.querySelector('.chars-modal-py').textContent = data.pinyin;
            dialog.querySelector('.chars-modal-tone-pill').textContent = toneInfo(data.tone);
            dialog.querySelector('#charsEtymDef').textContent = data.definition;
            dialog.querySelector('#charsEtymText').textContent = data.etymology;

            const usage = dialog.querySelector('#charsEtymUsage');
            const usages = getWordsUsingChar(ch);
            usage.innerHTML = usages
              ? ctx.t('chars.usage', { level: 'HSK ' + ctx.level, char: HSK.escHtml(ch), words: usages })
              : ctx.t('chars.usageNone', { level: 'HSK ' + ctx.level, char: HSK.escHtml(ch), pinyin: HSK.escHtml(data.pinyin) });

            renderCalligraphy(ch);
          } catch (err) {
            console.error('openChar : \u00e9chec d\u2019ouverture de la modale pour \u00ab ' + ch + ' \u00bb', err);
          }
        },
      };
    },

    unmount() {},
  });
})();
