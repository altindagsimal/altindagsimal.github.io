/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · LIVING RISOGRAPH COLLAGE STUDIO · MAIN.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Coordinates:
     - p5.js Interactive Paper Cutouts Collage Canvas (Agency)
     - GSAP Draggable Collage Stickers, Mood Palettes & Portfolio Filters
     - Temporality: Forest & Travel Journal Bloom Timer (0% -> 100%)
     - Reciprocity: Studio Dialogue Bar & Custom-Stamped Contact Postcard
     - In-App Live Code Editor (</> Live Code [E])
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const STATE = {
    palette: CONFIG.agency.defaultPalette,
    activeFilter: CONFIG.agency.defaultFilter,
    bloomSec: 5.6, // starts at 20% bloom
    activeMaking: false,
    lastActionMs: 0,
    cutouts: [],
    counts: {
      maker: 0,
      explorer: 0,
      story: 0,
    },
  };
  window.STUDIO_STATE = STATE;

  const POSTCARD_TOPICS = {
    hello: 'Hi Şimal! I just visited your interactive risograph collage portfolio and wanted to say hello.',
    collage: 'Hi Şimal! I had fun stamping paper cutouts and remixing stickers on your Living Collage Wall. Let’s create something together!',
    code: 'Hi Şimal! I explored Spatial Resonator (/premise-remix/) and your interactive media work. I’d love to talk about creative coding!',
    forest: 'Hi Şimal! Reading your story from Düzce to Yaşar University New Media and your one-backpack forest studio dream really resonated with me!',
  };

  function checkRateLimit() {
    const now = performance.now();
    const res = RULES.canPerformAction(now, STATE.lastActionMs);
    if (!res.ok) {
      const waitSec = (res.waitMs / 1000).toFixed(1);
      if ($('dialogue-text')) {
        $('dialogue-text').textContent = `⏳ Cooldown Active (${CONFIG.limits.actionCooldownMs}ms): Wait ${waitSec}s before next action.`;
      }
      return false;
    }
    STATE.lastActionMs = now;
    return true;
  }

  // ---------------------------------------------------------------------
  // 1. p5.js LIVING RISOGRAPH PAPER CUTOUTS COLLAGE CANVAS
  // ---------------------------------------------------------------------
  const SHAPES = ['starburst', 'leaf', 'circle', 'ticket', 'diamond'];

  function paletteColors() {
    const p = CONFIG.palettes[STATE.palette] || CONFIG.palettes.risograph;
    return [p.accent1, p.accent2, p.accent3, p.accent4, p.accent5];
  }

  function makeCutout(w, h, x, y) {
    const cols = paletteColors();
    return {
      x: x != null ? x : 40 + Math.random() * Math.max(100, w - 80),
      y: y != null ? y : 40 + Math.random() * Math.max(100, h - 80),
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 1.1,
      r: 22 + Math.random() * 22,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      colorIdx: Math.floor(Math.random() * cols.length),
    };
  }

  let p5Instance = null;

  function initCollageCanvas() {
    const host = $('collage-canvas-host');
    if (!host || !window.p5) return;

    p5Instance = new window.p5((p) => {
      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(320, rect.width || 540);
        const h = Math.max(360, rect.height || 400);
        const cnv = p.createCanvas(w, h);
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);

        STATE.cutouts = [];
        for (let i = 0; i < CONFIG.agency.initialCutouts; i++) {
          STATE.cutouts.push(makeCutout(w, h));
        }
        updateCutoutCounter();
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        p.resizeCanvas(Math.max(320, rect.width || 540), Math.max(360, rect.height || 400));
      };

      p.draw = function () {
        p.clear();
        const w = p.width;
        const h = p.height;
        const cols = paletteColors();
        const bloom = RULES.bloomRatio(STATE.bloomSec);
        const speedMul = RULES.cutoutVelocityMultiplier(bloom);
        const magnet = CONFIG.agency.cursorMagnetPx;

        for (let i = 0; i < STATE.cutouts.length; i++) {
          const c = STATE.cutouts[i];
          c.x += c.vx * speedMul;
          c.y += c.vy * speedMul;
          c.angle += c.spin * speedMul;

          // Gentle bounce at board edges
          if (c.x < c.r) { c.x = c.r; c.vx *= -1; }
          if (c.x > w - c.r) { c.x = w - c.r; c.vx *= -1; }
          if (c.y < c.r) { c.y = c.r; c.vy *= -1; }
          if (c.y > h - c.r) { c.y = h - c.r; c.vy *= -1; }

          // Cursor attraction / swirl
          const dx = p.mouseX - c.x;
          const dy = p.mouseY - c.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 4 && dist < magnet) {
            const pull = (1 - dist / magnet) * 0.65;
            c.x += (dx / dist) * pull;
            c.y += (dy / dist) * pull;
            c.angle += 0.03 * pull;
          }

          const fillCol = cols[c.colorIdx % cols.length];
          drawPaperCutout(p, c.x, c.y, c.r, c.angle, c.shape, fillCol);
        }
      };
    }, host);
  }

  function drawPaperCutout(p, cx, cy, r, angle, shape, fillCol) {
    // Hard ink offset shadow
    drawShapePath(p, cx + 4, cy + 4, r, angle, shape, '#141210', '#141210');
    // Colorful paper cutout body
    drawShapePath(p, cx, cy, r, angle, shape, fillCol, '#141210');
  }

  function drawShapePath(p, cx, cy, r, angle, shape, fillCol, strokeCol) {
    p.fill(fillCol);
    p.stroke(strokeCol);
    p.strokeWeight(2.5);

    if (shape === 'circle') {
      p.circle(cx, cy, r * 1.75);
      return;
    }

    p.beginShape();
    if (shape === 'starburst') {
      const spikes = 10;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? r * 1.1 : r * 0.58;
        const a = angle + (i * Math.PI) / spikes;
        p.vertex(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      }
    } else if (shape === 'diamond') {
      for (let i = 0; i < 4; i++) {
        const rad = i % 2 === 0 ? r * 1.15 : r * 0.78;
        const a = angle + (i * Math.PI) / 2;
        p.vertex(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      }
    } else if (shape === 'ticket') {
      const corners = [
        [-r, -r * 0.68], [r, -r * 0.68],
        [r, r * 0.68], [-r, r * 0.68],
      ];
      corners.forEach(([ox, oy]) => {
        const rx = ox * Math.cos(angle) - oy * Math.sin(angle);
        const ry = ox * Math.sin(angle) + oy * Math.cos(angle);
        p.vertex(cx + rx, cy + ry);
      });
    } else {
      // Botanical forest leaf
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const lx = Math.cos(t) * r * 1.1;
        const ly = Math.sin(t) * Math.sin(t / 2) * r * 0.95;
        const rx = lx * Math.cos(angle) - ly * Math.sin(angle);
        const ry = lx * Math.sin(angle) + ly * Math.cos(angle);
        p.vertex(cx + rx, cy + ry);
      }
    }
    p.endShape(p.CLOSE);
  }

  function stampNewCutout(x, y) {
    if (!checkRateLimit()) return;
    const host = $('collage-canvas-host');
    const rect = host ? host.getBoundingClientRect() : { width: 520, height: 390 };
    if (STATE.cutouts.length >= CONFIG.agency.maxCutouts) {
      STATE.cutouts.shift();
    }
    STATE.cutouts.push(makeCutout(rect.width || 520, rect.height || 390, x, y));
    STATE.counts.maker++;
    updateCutoutCounter();
    boostBloom(1.5);
    updateReciprocityUI('✦ Stamped a new risograph paper cutout onto the Living Collage Wall!');
  }

  function resetCollageWall() {
    if (!checkRateLimit()) return;
    const host = $('collage-canvas-host');
    const rect = host ? host.getBoundingClientRect() : { width: 520, height: 390 };
    STATE.cutouts = [];
    for (let i = 0; i < CONFIG.agency.initialCutouts; i++) {
      STATE.cutouts.push(makeCutout(rect.width || 520, rect.height || 390));
    }
    updateCutoutCounter();
    updateReciprocityUI('↺ Reset the Living Collage Wall to 14 fresh paper cutouts.');
  }

  function updateCutoutCounter() {
    if ($('cutout-counter')) {
      $('cutout-counter').textContent = `${STATE.cutouts.length} Paper Cutouts Active`;
    }
  }

  // ---------------------------------------------------------------------
  // 2. PREMISE 01 · AGENCY: MOOD PALETTES, DRAGGABLE STICKERS & FILTERS
  // ---------------------------------------------------------------------
  function applyMoodPalette(name) {
    if (!checkRateLimit()) return;
    const pal = CONFIG.palettes[name];
    if (!pal) return;
    STATE.palette = name;

    const root = document.documentElement;
    root.style.setProperty('--bg', pal.bg);
    root.style.setProperty('--card', pal.card);
    root.style.setProperty('--ink', pal.ink);
    root.style.setProperty('--accent1', pal.accent1);
    root.style.setProperty('--accent2', pal.accent2);
    root.style.setProperty('--accent3', pal.accent3);
    root.style.setProperty('--accent4', pal.accent4);
    root.style.setProperty('--accent5', pal.accent5);

    document.querySelectorAll('[data-palette]').forEach((btn) => {
      const on = btn.dataset.palette === name;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    STATE.counts.maker++;
    updateReciprocityUI(`🎨 Switched studio mood palette to “${pal.name}”!All collage cutouts & cards updated.`);
  }

  function initDraggableStickers() {
    document.querySelectorAll('.collage-sticker').forEach((sticker) => {
      let dragging = false;
      let startX = 0, startY = 0, curX = 0, curY = 0;

      sticker.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (!checkRateLimit()) return;
        dragging = true;
        STATE.activeMaking = true;
        startX = e.clientX - curX;
        startY = e.clientY - curY;
        sticker.setPointerCapture(e.pointerId);
      });

      sticker.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        curX = clamp(e.clientX - startX, -220, 220);
        curY = clamp(e.clientY - startY, -160, 160);
        sticker.style.transform = `translate(${curX}px, ${curY}px) rotate(${Math.round(curX * 0.06)}deg)`;
      });

      sticker.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        e.stopPropagation();
        dragging = false;
        STATE.activeMaking = false;
        STATE.counts.maker++;
        boostBloom(1.8);
        updateReciprocityUI(`✂ Repositioned collage sticker: “${sticker.dataset.sticker}”.`);
      });

      sticker.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          STATE.counts.maker++;
          boostBloom(1.5);
          updateReciprocityUI(`✂ Highlighted sticker: “${sticker.dataset.sticker}”.`);
        }
      });
    });
  }

  function shuffleStickers() {
    if (!checkRateLimit()) return;
    document.querySelectorAll('.collage-sticker').forEach((sticker, i) => {
      const rx = ((i % 2 === 0 ? 1 : -1) * (15 + ((i * 23) % 55)));
      const ry = ((i % 3 === 0 ? 1 : -1) * (10 + ((i * 19) % 35)));
      const rot = (i % 2 === 0 ? 5 : -5);
      if (window.gsap) {
        window.gsap.to(sticker, { x: rx, y: ry, rotation: rot, duration: 0.35 });
      } else {
        sticker.style.transform = `translate(${rx}px, ${ry}px) rotate(${rot}deg)`;
      }
    });
    STATE.counts.maker++;
    updateReciprocityUI('⇄ Shuffled all 6 paper stickers across the collage board!');
  }

  function applyProjectFilter(filterName) {
    if (!checkRateLimit()) return;
    STATE.activeFilter = filterName;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const on = btn.dataset.filter === filterName;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    let count = 0;
    document.querySelectorAll('.project-card').forEach((card) => {
      const show = RULES.filterMatchesCard(filterName, card.dataset.category);
      card.hidden = !show;
      if (show) {
        count++;
        if (window.gsap) {
          window.gsap.fromTo(card, { opacity: 0.35, y: 12 }, { opacity: 1, y: 0, duration: 0.28 });
        }
      }
    });
    STATE.counts.explorer++;
    updateReciprocityUI(`Filtered portfolio to “${filterName.toUpperCase()}” (${count} project cards visible).`);
  }

  function reorderProjects() {
    if (!checkRateLimit()) return;
    const grid = $('projects-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    cards.reverse();
    cards.forEach((c) => grid.appendChild(c));
    STATE.counts.explorer++;
    updateReciprocityUI('⇄ Reordered the portfolio collage cards!');
  }

  // ---------------------------------------------------------------------
  // 3. PREMISE 04 · TEMPORALITY: FOREST & TRAVEL JOURNAL BLOOM TIMER
  // ---------------------------------------------------------------------
  function updateBloomUI() {
    const ratio = RULES.bloomRatio(STATE.bloomSec);
    const pct = Math.round(ratio * 100);
    const stage = RULES.bloomStage(ratio);

    if ($('bloom-pct')) $('bloom-pct').textContent = `${pct}%`;
    if ($('bloom-bar-fill')) $('bloom-bar-fill').style.width = `${pct}%`;
    if ($('bloom-stage-title')) {
      $('bloom-stage-title').textContent = `🌱 ${stage.badge} · ${stage.title} (${pct}% Bloomed)`;
    }
    if ($('bloom-stage-note')) {
      $('bloom-stage-note').textContent = stage.note;
    }
    if ($('forest-bloom-banner')) {
      $('forest-bloom-banner').classList.toggle('unlocked', stage.index === 3);
    }
  }

  function boostBloom(sec) {
    const add = sec != null ? sec : CONFIG.temporality.bloomBoostSec;
    STATE.bloomSec = clamp(STATE.bloomSec + add, 0, CONFIG.temporality.fullBloomSeconds);
    updateBloomUI();
    updateReciprocityUI();
  }

  setInterval(() => {
    const mul = CONFIG.temporality.passiveRateMul * (STATE.activeMaking ? CONFIG.temporality.activeMakerMul : 1.0);
    if (STATE.bloomSec < CONFIG.temporality.fullBloomSeconds) {
      STATE.bloomSec = clamp(STATE.bloomSec + 0.5 * mul, 0, CONFIG.temporality.fullBloomSeconds);
      updateBloomUI();
    }
  }, 500);

  // ---------------------------------------------------------------------
  // 4. PREMISE 02 · RECIPROCITY: DIALOGUE BAR & AUTO-STAMPED POSTCARD
  // ---------------------------------------------------------------------
  function updateReciprocityUI(customWhisper) {
    setTimeout(() => {
      const reply = RULES.dialogueReply(STATE);
      if ($('reciprocity-tag')) $('reciprocity-tag').textContent = reply.tag;
      if ($('dialogue-text')) $('dialogue-text').textContent = customWhisper || reply.whisper;
      if ($('postcard-stamp')) $('postcard-stamp').textContent = reply.stampTitle;

      const msgEl = $('pc-message');
      if (CONFIG.reciprocity.autoStampPostcard && msgEl && !msgEl.dataset.userEdited) {
        msgEl.value = reply.postcardText;
      }
    }, CONFIG.reciprocity.responseDelayMs);
  }

  // ---------------------------------------------------------------------
  // 5. IN-APP LIVE CODE EDITOR (FOR PRESENTATION LIVE CHANGE)
  // ---------------------------------------------------------------------
  const DEFAULT_CONFIG = JSON.parse(JSON.stringify(CONFIG));
  const DEFAULT_RULES = Object.assign({}, RULES);

  function getByPath(obj, path) {
    const [g, k] = path.split('.');
    return obj[g][k];
  }

  function setByPath(obj, path, val) {
    const [g, k] = path.split('.');
    obj[g][k] = val;
  }

  function setCodeStatus(msg) {
    if ($('code-status')) $('code-status').textContent = msg;
  }

  function syncCodeKnobs() {
    const el = $('code-knobs');
    if (!el) return;
    el.querySelectorAll('[data-knob]').forEach((input) => {
      const path = input.dataset.knob;
      const curVal = getByPath(CONFIG, path);
      const defVal = getByPath(DEFAULT_CONFIG, path);
      if (document.activeElement !== input) input.value = curVal;
      const ln = input.closest('.ln');
      if (ln) ln.classList.toggle('changed', curVal !== defVal);
    });
  }

  function initCodePanel() {
    const el = $('code-knobs');
    if (!el) return;
    el.querySelectorAll('[data-knob]').forEach((input) => {
      input.addEventListener('input', () => {
        const path = input.dataset.knob;
        if (input.value === '' || Number.isNaN(Number(input.value))) return;
        const val = Number(input.value);
        setByPath(CONFIG, path, val);
        syncCodeKnobs();
        updateBloomUI();
        updateReciprocityUI(`LIVE CODE EDIT: CONFIG.${path} = ${val}`);
        setCodeStatus(`✓ Applied CONFIG.${path} = ${val}`);
      });
    });

    if ($('code-run-btn')) $('code-run-btn').addEventListener('click', applyRulesCode);
    if ($('code-reset-btn')) $('code-reset-btn').addEventListener('click', resetLiveCode);
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => applyLivePreset(btn.dataset.preset, btn));
    });
  }

  function applyRulesCode() {
    const editor = $('rules-editor');
    if (!editor) return;
    const backup = Object.assign({}, RULES);
    try {
      const runner = new Function('CONFIG', 'RULES', 'STATE', 'clamp', 'lerp', editor.value);
      runner(CONFIG, RULES, STATE, clamp, lerp);
      RULES.bloomRatio(STATE.bloomSec);
      RULES.dialogueReply(STATE);
      updateBloomUI();
      updateReciprocityUI('✓ Applied live rules.js functions!');
      setCodeStatus('✓ Applied rules.js functions live!');
    } catch (err) {
      Object.assign(RULES, backup);
      setCodeStatus(`✕ Error: ${err.message}`);
    }
  }

  function applyLivePreset(name, btn) {
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
    if (name === 'slow2x') {
      CONFIG.temporality.passiveRateMul = 0.5;
      CONFIG.temporality.fullBloomSeconds = 56;
      CONFIG.agency.cutoutDriftSpeed = 0.35;
      setCodeStatus('✓ Preset: 2× Slower Response & Cutout Drift');
    } else if (name === 'cooldown1s') {
      CONFIG.limits.actionCooldownMs = 1000;
      setCodeStatus('✓ Preset: 1s Action Cooldown Limit Added');
    } else if (name === 'instantBloom') {
      STATE.bloomSec = CONFIG.temporality.fullBloomSeconds;
      setCodeStatus('✓ Preset: 100% Forest Studio Bloom Unlocked');
    } else if (name === 'magnet2x') {
      CONFIG.agency.cursorMagnetPx = 280;
      CONFIG.agency.cutoutDriftSpeed = 1.6;
      setCodeStatus('✓ Preset: 2× Cursor Magnet Radius on Cutouts');
    }
    syncCodeKnobs();
    updateBloomUI();
    updateReciprocityUI();
  }

  function resetLiveCode() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    Object.keys(fresh).forEach((k) => { CONFIG[k] = fresh[k]; });
    Object.assign(RULES, DEFAULT_RULES);
    STATE.bloomSec = 5.6;
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    syncCodeKnobs();
    updateBloomUI();
    updateReciprocityUI('↺ Reset all CONFIG parameters and RULES to default.');
    setCodeStatus('↺ Reset to defaults');
  }

  function toggleCodeWin(force) {
    const win = $('code-win');
    if (!win) return;
    const open = typeof force === 'boolean' ? force : win.hidden;
    win.hidden = !open;
    if ($('code-top-btn')) $('code-top-btn').setAttribute('aria-pressed', String(open));
    if (open) syncCodeKnobs();
  }
  window.toggleCodeWin = toggleCodeWin;

  // ---------------------------------------------------------------------
  // 6. WIRE EVENTS & KEYBOARD SHORTCUTS
  // ---------------------------------------------------------------------
  function wireEvents() {
    if ($('top-stamp-btn')) $('top-stamp-btn').addEventListener('click', () => stampNewCutout());
    if ($('stamp-hero-btn')) $('stamp-hero-btn').addEventListener('click', () => stampNewCutout());
    if ($('shuffle-stickers-btn')) $('shuffle-stickers-btn').addEventListener('click', shuffleStickers);
    if ($('clear-cutouts-btn')) $('clear-cutouts-btn').addEventListener('click', resetCollageWall);

    if ($('board-stage')) {
      $('board-stage').addEventListener('pointerdown', (e) => {
        if (e.target.closest('.collage-sticker')) return;
        const r = $('board-stage').getBoundingClientRect();
        stampNewCutout(e.clientX - r.left, e.clientY - r.top);
      });
    }

    document.querySelectorAll('[data-palette]').forEach((btn) => {
      btn.addEventListener('click', () => applyMoodPalette(btn.dataset.palette));
    });

    document.querySelectorAll('[data-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        document.querySelectorAll('[data-chapter]').forEach((b) => b.classList.toggle('active', b === btn));
        STATE.counts.story++;
        boostBloom(2.0);
        updateReciprocityUI(btn.dataset.chapterMsg);
      });
    });

    if ($('bloom-top-btn')) {
      $('bloom-top-btn').addEventListener('click', () => {
        if (!checkRateLimit()) return;
        STATE.counts.story++;
        boostBloom();
      });
    }
    if ($('bloom-about-btn')) {
      $('bloom-about-btn').addEventListener('click', () => {
        if (!checkRateLimit()) return;
        STATE.counts.story++;
        boostBloom();
      });
    }

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
    });
    if ($('flip-projects-btn')) $('flip-projects-btn').addEventListener('click', reorderProjects);

    document.querySelectorAll('[data-inspect-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        STATE.counts.explorer++;
        boostBloom(2.5);
        updateReciprocityUI(`✦ Inspected project card: “${btn.dataset.inspectCard}” — Postcard updated below!`);
      });
    });

    document.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-topic]').forEach((b) => b.classList.toggle('active', b === btn));
        const msg = POSTCARD_TOPICS[btn.dataset.topic];
        if (msg && $('pc-message')) {
          $('pc-message').value = msg;
        }
      });
    });

    if ($('pc-message')) {
      $('pc-message').addEventListener('input', () => {
        $('pc-message').dataset.userEdited = 'true';
      });
    }

    if ($('postcard-form')) {
      $('postcard-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('pc-name') && $('pc-name').value.trim()) || 'Friend';
        const mail = ($('pc-mail') && $('pc-mail').value.trim()) || '';
        const msg = ($('pc-message') && $('pc-message').value.trim()) || '';
        const subject = encodeURIComponent(`Collage Postcard from ${name}`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
        if ($('pc-feedback')) {
          $('pc-feedback').textContent = `✓ Postcard stamped & ready, ${name}! Opening mail client…`;
        }
        window.location.href = `mailto:altindagsimal@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    if ($('code-top-btn')) $('code-top-btn').onclick = () => toggleCodeWin();
    if ($('code-close-btn')) $('code-close-btn').onclick = () => toggleCodeWin(false);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('code-win') && !$('code-win').hidden) {
        toggleCodeWin(false);
        return;
      }
      if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === ' ') { e.preventDefault(); stampNewCutout(); }
      else if (k === 's') { e.preventDefault(); shuffleStickers(); }
      else if (k === 't') { e.preventDefault(); boostBloom(); }
    });
  }

  initCollageCanvas();
  initDraggableStickers();
  initCodePanel();
  wireEvents();
  updateBloomUI();
  updateReciprocityUI();
})();
