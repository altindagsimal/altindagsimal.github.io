/* =========================================================================
   ŞİMAL ALTINDAĞ · CLEAN COLORFUL ANALOG CAMERA PORTFOLIO · MAIN.JS
   -------------------------------------------------------------------------
   Clean, uncluttered implementation of:
     - p5.js 4-Scene Illustrated Camera Viewfinder (Düzce→İzmir, Internships
       & Freelance, Photo/Film/Travel, Spatial Resonator)
     - GSAP Shutter Flash & Polaroid Ejection
     - Temporality: Chemical Polaroid Development (0% -> 100%) + Click to Shake
     - Reciprocity: Contact card reflects snapped scenes & lens filter
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const STATE = {
    activeScene: CONFIG.camera.defaultSceneIndex,
    activeGel: CONFIG.camera.defaultGel,
    activeFilter: 'all',
    lastSnapMs: 0,
    polaroids: [],
    sceneCounts: {},
    nextId: 1,
    audioCtx: null,
  };
  window.CAMERA_STATE = STATE;

  let viewfinderCanvas = null;

  function playShutterClick() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!STATE.audioCtx) STATE.audioCtx = new AC();
      if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
      const ctx = STATE.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (_) {}
  }

  // ---------------------------------------------------------------------
  // 1. p5.js CLEAN 4-SCENE CAMERA VIEWFINDER
  // ---------------------------------------------------------------------
  function initViewfinder() {
    const host = $('viewfinder-canvas-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      let currentOffset = 0;
      let bokeh = [];

      function seedBokeh(w, h) {
        bokeh = [];
        for (let i = 0; i < 36; i++) {
          bokeh.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 8 + Math.random() * 18,
            sp: 0.2 + Math.random() * 0.5,
            ph: Math.random() * Math.PI * 2,
          });
        }
      }

      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(300, rect.width || 520);
        const h = Math.max(260, rect.height || 310);
        const cnv = p.createCanvas(w, h);
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
        viewfinderCanvas = (cnv && cnv.elt) || p.canvas || host.querySelector('canvas');
        seedBokeh(w, h);

        // Eject one warm welcome Polaroid so the tray feels alive immediately
        setTimeout(() => {
          if (STATE.polaroids.length === 0) snapPolaroid(true);
        }, 450);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(300, rect.width || 520);
        const h = Math.max(260, rect.height || 310);
        p.resizeCanvas(w, h);
        seedBokeh(w, h);
      };

      p.draw = function () {
        const w = p.width;
        const h = p.height;
        const t = p.frameCount * 0.022;
        const targetOffset = STATE.activeScene * w;
        currentOffset += (targetOffset - currentOffset) * CONFIG.camera.panSpeed;

        p.background('#1A1822');

        p.push();
        const z = clamp(CONFIG.camera.zoomScale, 0.7, 1.6);
        p.translate(w / 2, h / 2);
        p.scale(z);
        p.translate(-w / 2 - currentOffset, -h / 2);

        drawSceneOrigin(p, 0, w, h, t);
        drawSceneExperience(p, w, w, h, t);
        drawScenePassions(p, w * 2, w, h, t);
        drawSceneSpatial(p, w * 3, w, h, t);

        p.pop();

        // Active Color-Gel Tint
        const gel = CONFIG.gels[STATE.activeGel] || CONFIG.gels.coral;
        p.noStroke();
        p.fill(gel.tint);
        p.rect(0, 0, w, h);

        // Soft floating light bokeh
        const count = Math.min(bokeh.length, Math.round(CONFIG.camera.grainAmount));
        for (let i = 0; i < count; i++) {
          const b = bokeh[i];
          const bx = (b.x + t * 12 * b.sp) % w;
          const by = b.y + Math.sin(t + b.ph) * 6;
          p.fill('rgba(255,255,255,0.14)');
          p.circle(bx, by, b.r);
        }

        // Minimal clean camera focus circle in center
        p.noFill();
        p.stroke('rgba(255,255,255,0.75)');
        p.strokeWeight(1.8);
        p.circle(w / 2, h / 2, 54);
        p.line(w / 2 - 7, h / 2, w / 2 + 7, h / 2);
        p.line(w / 2, h / 2 - 7, w / 2, h / 2 + 7);
      };
    }, host);
  }

  // Scene 1: Düzce → İzmir (Soft, colorful modern illustration)
  function drawSceneOrigin(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#3B82F6'); p.rect(0, 0, w, h);
    p.fill('#FDE047'); p.circle(w * 0.78, h * 0.28, 84 + Math.sin(t) * 5);
    p.fill('#34D399'); p.triangle(-20, h, w * 0.28, h * 0.36, w * 0.62, h);
    p.fill('#10B981'); p.triangle(w * 0.22, h, w * 0.56, h * 0.44, w + 20, h);
    p.fill('#1D4ED8');
    for (let x = 0; x < w + 60; x += 64) {
      p.circle(x + Math.sin(t + x * 0.04) * 6, h * 0.96, 72);
    }
    p.fill('rgba(255,255,255,0.94)');
    p.rect(w * 0.10, h * 0.16, 230, 86, 16);
    p.fill('#FF5E62'); p.textAlign(p.LEFT); p.textSize(12); p.text('DÜZCE → İZMİR', w * 0.10 + 18, h * 0.16 + 26);
    p.fill('#1F1C19'); p.textSize(18); p.text('YKS Sözel #4,185', w * 0.10 + 18, h * 0.16 + 50);
    p.fill('#2563EB'); p.textSize(12.5); p.text('Yaşar Univ. New Media · 3rd Yr', w * 0.10 + 18, h * 0.16 + 72);
    p.pop();
  }

  // Scene 2: Internships & Freelance
  function drawSceneExperience(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#FF6B6B'); p.rect(0, 0, w, h);
    p.fill('#FDE047'); p.circle(w * 0.18, h * 0.85, 160);
    p.fill('#A78BFA'); p.circle(w * 0.86, h * 0.20, 145);

    p.push();
    p.translate(w * 0.30, h * 0.48 + Math.sin(t) * 5);
    p.rotate(-0.06);
    p.fill('#FFFFFF'); p.rect(-92, -52, 184, 104, 16);
    p.fill('#2563EB'); p.textAlign(p.CENTER); p.textSize(11); p.text('INTERNSHIP #1', 0, -22);
    p.fill('#1F1C19'); p.textSize(16); p.text('Ulusal Staj', 0, 4);
    p.fill('#665F58'); p.textSize(12); p.text('National Program', 0, 26);
    p.pop();

    p.push();
    p.translate(w * 0.70, h * 0.54 + Math.cos(t) * 5);
    p.rotate(0.05);
    p.fill('#34D399'); p.rect(-96, -52, 192, 104, 16);
    p.fill('#064E3B'); p.textAlign(p.CENTER); p.textSize(11); p.text('STUDIO & FREELANCE', 0, -22);
    p.fill('#1F1C19'); p.textSize(16); p.text('2nd Internship', 0, 4);
    p.textSize(12); p.text('+ Freelance Projects', 0, 26);
    p.pop();
    p.pop();
  }

  // Scene 3: Photo, Film & Travel
  function drawScenePassions(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#FBBF24'); p.rect(0, 0, w, h);
    p.fill('rgba(255, 94, 98, 0.32)');
    p.triangle(w * 0.1, h * 0.5, w, 0, w, h);

    // Two gentle spinning cinema reels
    for (let i = 0; i < 2; i++) {
      p.push();
      p.translate(w * (0.28 + i * 0.44), h * 0.34);
      p.rotate(t * (i === 0 ? 1 : -1));
      p.fill('#1F1C19'); p.circle(0, 0, 82);
      p.fill('#FBBF24');
      for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2;
        p.circle(Math.cos(ang) * 22, Math.sin(ang) * 22, 15);
      }
      p.circle(0, 0, 14);
      p.pop();
    }

    p.fill('#FFFFFF');
    p.rect(w * 0.5 - 115, h * 0.56, 230, 86, 16);
    p.fill('#FF5E62'); p.textAlign(p.CENTER); p.textSize(12); p.text('WHAT I LOVE', w * 0.5, h * 0.56 + 24);
    p.fill('#1F1C19'); p.textSize(17.5); p.text('Photo · Film · Travel', w * 0.5, h * 0.56 + 50);
    p.fill('#059669'); p.textSize(12); p.text('& Colorful Design', w * 0.5, h * 0.56 + 70);
    p.pop();
  }

  // Scene 4: Spatial Resonator
  function drawSceneSpatial(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#1E1B4B'); p.rect(0, 0, w, h);
    p.noFill(); p.stroke('#34D399'); p.strokeWeight(2.5);
    p.circle(w * 0.5, h * 0.48, 150 + Math.sin(t * 2) * 20);
    p.stroke('#FF5E62');
    p.circle(w * 0.5, h * 0.48, 210 + Math.cos(t * 2) * 20);

    const cols = ['#FF5E62', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA'];
    const active = Math.floor(t * 2) % 5;
    const gx = w * 0.5 - 122, gy = h * 0.25;
    p.noStroke();
    for (let c = 0; c < 5; c++) {
      for (let r = 0; r < 3; r++) {
        const lit = c === active && (c + r) % 2 === 0;
        p.fill(lit ? '#FFFFFF' : cols[(c + r) % cols.length]);
        p.rect(gx + c * 50, gy + r * 44, 42, 36, 8);
      }
    }
    p.fill('#FFFFFF'); p.textAlign(p.CENTER); p.textSize(17);
    p.text('Spatial Resonator', w * 0.5, h * 0.78);
    p.fill('#FDE047'); p.textSize(12.5);
    p.text('NMED 3203 · Context × Feedback', w * 0.5, h * 0.87);
    p.pop();
  }

  // ---------------------------------------------------------------------
  // 2. CAMERA CONTROLS & POLAROID EJECTION
  // ---------------------------------------------------------------------
  function setScene(idx) {
    const n = CONFIG.scenes.length;
    STATE.activeScene = ((idx % n) + n) % n;
    const sc = CONFIG.scenes[STATE.activeScene];
    if ($('scene-title')) $('scene-title').textContent = `${STATE.activeScene + 1} / ${n} · ${sc.title}`;
    if ($('scene-note')) $('scene-note').textContent = sc.note;
  }

  function setColorGel(gelId) {
    const gel = CONFIG.gels[gelId];
    if (!gel) return;
    STATE.activeGel = gelId;
    document.documentElement.style.setProperty('--active-gel', gel.accent);
    document.querySelectorAll('[data-gel]').forEach((btn) => {
      const on = btn.dataset.gel === gelId;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    updateReciprocityUI();
  }

  function snapPolaroid(silent = false) {
    const now = performance.now();
    if (!silent) {
      const check = RULES.canSnap(now, STATE.lastSnapMs);
      if (!check.ok) {
        const waitSec = (check.waitMs / 1000).toFixed(1);
        if ($('shelf-status')) $('shelf-status').textContent = `Winding film… wait ${waitSec}s before snapping next photo.`;
        return;
      }
      STATE.lastSnapMs = now;
      playShutterClick();
      const fl = $('shutter-flash');
      if (fl && window.gsap) {
        window.gsap.fromTo(fl, { opacity: 0.9 }, { opacity: 0, duration: CONFIG.camera.flashDurationMs / 1000 });
      }
    }

    const sc = CONFIG.scenes[STATE.activeScene];
    const gel = CONFIG.gels[STATE.activeGel] || CONFIG.gels.coral;

    let imgData = '';
    try {
      if (viewfinderCanvas && typeof viewfinderCanvas.toDataURL === 'function') {
        imgData = viewfinderCanvas.toDataURL('image/png');
      }
    } catch (_) {}

    const shot = {
      id: STATE.nextId++,
      sceneId: sc.id,
      title: sc.title,
      note: sc.note,
      gelName: gel.name,
      imgData,
      ageSec: silent ? CONFIG.temporality.developSeconds * 0.4 : 0,
      tilt: ((STATE.nextId % 2 === 0 ? 1 : -1) * (1 + (STATE.nextId % 2) * 0.8)).toFixed(1),
    };

    STATE.polaroids.unshift(shot);
    if (STATE.polaroids.length > CONFIG.camera.maxPolaroids) STATE.polaroids.pop();
    if (!silent) {
      STATE.sceneCounts[sc.id] = (STATE.sceneCounts[sc.id] || 0) + 1;
    }

    renderPolaroids(shot.id);
    updateReciprocityUI();
  }

  function renderPolaroids(animateId) {
    const tray = $('polaroid-tray');
    if (!tray) return;
    tray.innerHTML = '';

    STATE.polaroids.forEach((shot) => {
      const ratio = RULES.developmentRatio(shot.ageSec);
      const pct = Math.round(ratio * 100);
      const ready = pct >= 100;

      const el = document.createElement('article');
      el.className = 'polaroid-card';
      el.dataset.pid = String(shot.id);
      el.style.setProperty('--tilt', `${shot.tilt}deg`);
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `${shot.title} Polaroid, ${pct}% developed. Click to shake.`);

      el.innerHTML = `
        <div class="polaroid-img-wrap">
          <img src="${shot.imgData || 'assets/slide-spatial-resonator.svg'}" alt="${shot.title}" style="filter: ${RULES.polaroidCssFilter(ratio)};">
          <span class="dev-status ${ready ? 'ready' : ''}">${ready ? 'Developed' : `${pct}%`}</span>
        </div>
        <div class="polaroid-caption">
          <strong>${shot.title}</strong>
          <p style="opacity: ${RULES.captionOpacity(ratio)};">${shot.note}</p>
        </div>
      `;

      el.addEventListener('click', () => shakePolaroid(shot.id, el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          shakePolaroid(shot.id, el);
        }
      });

      tray.appendChild(el);
      if (animateId === shot.id && window.gsap) {
        window.gsap.fromTo(el, { y: -28, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.4 });
      }
    });
  }

  function updatePolaroidVisuals() {
    STATE.polaroids.forEach((shot) => {
      const card = document.querySelector(`[data-pid="${shot.id}"]`);
      if (!card) return;
      const ratio = RULES.developmentRatio(shot.ageSec);
      const pct = Math.round(ratio * 100);
      const ready = pct >= 100;
      const img = card.querySelector('img');
      const badge = card.querySelector('.dev-status');
      const note = card.querySelector('.polaroid-caption p');
      if (img) img.style.filter = RULES.polaroidCssFilter(ratio);
      if (badge) {
        badge.textContent = ready ? 'Developed' : `${pct}%`;
        badge.classList.toggle('ready', ready);
      }
      if (note) note.style.opacity = String(RULES.captionOpacity(ratio));
    });
  }

  function shakePolaroid(id, el) {
    const shot = STATE.polaroids.find((p) => p.id === id);
    if (!shot) return;
    shot.ageSec = clamp(shot.ageSec + CONFIG.temporality.shakeBoostSec, 0, CONFIG.temporality.developSeconds);
    if (el && window.gsap) {
      window.gsap.fromTo(el, { rotation: -5 }, { rotation: Number(shot.tilt), duration: 0.3 });
    }
    updatePolaroidVisuals();
  }

  setInterval(() => {
    let developing = false;
    STATE.polaroids.forEach((shot) => {
      if (shot.ageSec < CONFIG.temporality.developSeconds) {
        shot.ageSec = clamp(shot.ageSec + 0.4 * CONFIG.temporality.passiveRateMul, 0, CONFIG.temporality.developSeconds);
        developing = true;
      }
    });
    if (developing) updatePolaroidVisuals();
  }, 400);

  // ---------------------------------------------------------------------
  // 3. RECIPROCITY & PORTFOLIO FILTER
  // ---------------------------------------------------------------------
  function updateReciprocityUI() {
    setTimeout(() => {
      const profile = RULES.reciprocityProfile(STATE);
      if ($('reciprocity-pill')) $('reciprocity-pill').textContent = profile.badge;
      const msgEl = $('c-msg');
      if (CONFIG.reciprocity.autoUpdateContact && msgEl && !msgEl.dataset.userEdited) {
        msgEl.value = profile.emailDraft;
      }
    }, CONFIG.reciprocity.responseDelayMs);
  }

  function applyProjectFilter(cat) {
    STATE.activeFilter = cat;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const on = btn.dataset.filter === cat;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.project-card').forEach((card) => {
      const show = RULES.slideMatchesFilter(cat, card.dataset.category);
      card.hidden = !show;
      if (show && window.gsap) {
        window.gsap.fromTo(card, { opacity: 0.4, y: 10 }, { opacity: 1, y: 0, duration: 0.25 });
      }
    });
  }

  // ---------------------------------------------------------------------
  // 4. LIVE CODE DRAWER (FOR LIVE PRESENTATION CHANGE)
  // ---------------------------------------------------------------------
  const DEFAULT_CONFIG = JSON.parse(JSON.stringify(CONFIG));
  const DEFAULT_RULES = Object.assign({}, RULES);

  function getByPath(obj, path) { const [g, k] = path.split('.'); return obj[g][k]; }
  function setByPath(obj, path, val) { const [g, k] = path.split('.'); obj[g][k] = val; }

  function syncCodeKnobs() {
    const el = $('code-knobs');
    if (!el) return;
    el.querySelectorAll('[data-knob]').forEach((input) => {
      const path = input.dataset.knob;
      if (document.activeElement !== input) input.value = getByPath(CONFIG, path);
    });
  }

  function initCodePanel() {
    const el = $('code-knobs');
    if (!el) return;
    el.querySelectorAll('[data-knob]').forEach((input) => {
      input.addEventListener('input', () => {
        const path = input.dataset.knob;
        if (input.value === '' || Number.isNaN(Number(input.value))) return;
        setByPath(CONFIG, path, Number(input.value));
        updatePolaroidVisuals();
        if ($('code-status')) $('code-status').textContent = `✓ CONFIG.${path} = ${input.value}`;
      });
    });

    if ($('code-run-btn')) {
      $('code-run-btn').addEventListener('click', () => {
        const backup = Object.assign({}, RULES);
        try {
          new Function('CONFIG', 'RULES', 'STATE', 'clamp', 'lerp', $('rules-editor').value)(CONFIG, RULES, STATE, clamp, lerp);
          updatePolaroidVisuals();
          if ($('code-status')) $('code-status').textContent = '✓ Applied rules.js live!';
        } catch (err) {
          Object.assign(RULES, backup);
          if ($('code-status')) $('code-status').textContent = `✕ ${err.message}`;
        }
      });
    }

    if ($('code-reset-btn')) {
      $('code-reset-btn').addEventListener('click', () => {
        const fresh = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
        Object.keys(fresh).forEach((k) => { CONFIG[k] = fresh[k]; });
        Object.assign(RULES, DEFAULT_RULES);
        syncCodeKnobs();
        updatePolaroidVisuals();
        if ($('code-status')) $('code-status').textContent = '↺ Reset to defaults';
      });
    }

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.preset;
        if (name === 'slow2x') {
          CONFIG.temporality.developSeconds = 24;
          CONFIG.temporality.passiveRateMul = 0.5;
        } else if (name === 'cooldown1500') {
          CONFIG.limits.shutterCooldownMs = 1500;
        } else if (name === 'instantDev') {
          STATE.polaroids.forEach((p) => { p.ageSec = CONFIG.temporality.developSeconds; });
        } else if (name === 'zoom135') {
          CONFIG.camera.zoomScale = 1.35;
        }
        syncCodeKnobs();
        updatePolaroidVisuals();
        if ($('code-status')) $('code-status').textContent = `✓ Preset applied: ${btn.textContent}`;
      });
    });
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
  // 4B. MULTI-COLLECTION LIGHTBOX (FREELANCE + CAMPAIGNS + PHOTOGRAPHY)
  // ---------------------------------------------------------------------
  const GALLERIES = {
    freelance: [
      { src: 'assets/freelance/01-baglum-campaign.jpg', title: 'Bağlum Öğretmenleri · Yeni Okullar, Yeni Bağlar', desc: 'Social media community campaign poster' },
      { src: 'assets/freelance/02-baglum-logo.jpg', title: 'Bağlum Öğretmenleri · Logo Design', desc: 'Geometric brand identity emblem' },
      { src: 'assets/freelance/03-ugr-breakbulk-post.jpg', title: 'UGR · BreakBulk Middle East 2026 (Post)', desc: 'Dubai World Trade Center event announcement' },
      { src: 'assets/freelance/04-ugr-breakbulk-banner.jpg', title: 'UGR · BreakBulk Middle East 2026 (Banner)', desc: 'Wide web & social banner adaptation' },
      { src: 'assets/freelance/05-bilisim-haftasi.jpg', title: '1–7 Mayıs Bilişim Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Campaign visual' },
      { src: 'assets/freelance/06-muzeler-haftasi.jpg', title: '18–24 Mayıs Müzeler Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Collage poster' },
      { src: 'assets/freelance/07-enerji-tasarrufu.jpg', title: '12–18 Ocak Enerji Tasarrufu Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Temiz Şehir Düzce' },
      { src: 'assets/freelance/08-istiklal-marsi.jpg', title: '12 Mart İstiklal Marşı’nın Kabulü', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Commemorative poster' },
      { src: 'assets/freelance/09-afet-riskleri.jpg', title: '13 Ekim Dünya Afet Riskleri Azaltma Günü', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Awareness poster' },
    ],
    brand: [
      { src: 'assets/freelance/01-baglum-campaign.jpg', title: 'Bağlum Öğretmenleri · Yeni Okullar, Yeni Bağlar', desc: 'Social media community campaign poster' },
      { src: 'assets/freelance/02-baglum-logo.jpg', title: 'Bağlum Öğretmenleri · Logo Design', desc: 'Geometric brand identity emblem' },
      { src: 'assets/freelance/03-ugr-breakbulk-post.jpg', title: 'UGR · BreakBulk Middle East 2026 (Post)', desc: 'Dubai World Trade Center event announcement' },
      { src: 'assets/freelance/04-ugr-breakbulk-banner.jpg', title: 'UGR · BreakBulk Middle East 2026 (Banner)', desc: 'Wide web & social banner adaptation' },
    ],
    campaigns: [
      { src: 'assets/freelance/05-bilisim-haftasi.jpg', title: '1–7 Mayıs Bilişim Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Campaign visual' },
      { src: 'assets/freelance/06-muzeler-haftasi.jpg', title: '18–24 Mayıs Müzeler Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Collage poster' },
      { src: 'assets/freelance/07-enerji-tasarrufu.jpg', title: '12–18 Ocak Enerji Tasarrufu Haftası', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Temiz Şehir Düzce' },
      { src: 'assets/freelance/08-istiklal-marsi.jpg', title: '12 Mart İstiklal Marşı’nın Kabulü', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Commemorative poster' },
      { src: 'assets/freelance/09-afet-riskleri.jpg', title: '13 Ekim Dünya Afet Riskleri Azaltma Günü', desc: 'Düzce İl Millî Eğitim Müdürlüğü · Awareness poster' },
    ],
    photos: [
      { src: 'assets/photos/photo-01-street-portrait.jpg', title: '01 · Street Portrait (B&W)', desc: 'Black-and-white candid street portrait' },
      { src: 'assets/photos/photo-02-canon-graffiti.jpg', title: '02 · Behind the Lens', desc: 'Portrait with DSLR camera & street graffiti' },
      { src: 'assets/photos/photo-03-flower-market.jpg', title: '03 · Street Florist Diptych', desc: 'Colorful flower buckets & sunlit white daisies' },
      { src: 'assets/photos/photo-04-analog-lightleak.jpg', title: '04 · 35mm Light Leak', desc: 'Analog film frame with warm light leak' },
      { src: 'assets/photos/photo-05-mirror-film.jpg', title: '05 · Mirror Film Study', desc: 'Soft-focus 35mm analog mirror portrait' },
      { src: 'assets/photos/photo-06-eye-triptych.jpg', title: '06 · Eye Triptych (B&W)', desc: 'Three-frame black-and-white close-up sequence' },
      { src: 'assets/photos/photo-07-garden-film.jpg', title: '07 · Garden in 35mm', desc: 'Warm analog film photograph in the garden' },
    ],
  };

  let activeGalleryKey = 'freelance';
  let lightboxIdx = 0;

  function renderLightbox(index, rebuildThumbs = false) {
    const list = GALLERIES[activeGalleryKey] || GALLERIES.freelance;
    const n = list.length;
    lightboxIdx = ((index % n) + n) % n;
    const item = list[lightboxIdx];
    if ($('lb-img')) {
      $('lb-img').src = item.src;
      $('lb-img').alt = item.title;
    }
    if ($('lb-title')) $('lb-title').textContent = item.title;
    if ($('lb-counter')) $('lb-counter').textContent = `${lightboxIdx + 1} / ${n} · ${item.desc}`;

    const thumbs = $('lb-thumbs');
    if (thumbs) {
      if (rebuildThumbs || thumbs.children.length !== n) {
        thumbs.innerHTML = '';
        list.forEach((ph, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lb-thumb';
          btn.innerHTML = `<img src="${ph.src}" alt="${ph.title}">`;
          btn.addEventListener('click', () => renderLightbox(i));
          thumbs.appendChild(btn);
        });
      }
      Array.from(thumbs.children).forEach((b, i) => b.classList.toggle('active', i === lightboxIdx));
    }
  }

  function openLightbox(index = 0, group = 'freelance') {
    const lb = $('photo-lightbox');
    if (!lb) return;
    const changed = activeGalleryKey !== group;
    activeGalleryKey = GALLERIES[group] ? group : 'freelance';
    renderLightbox(index, changed || true);
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = $('photo-lightbox');
    if (lb) lb.hidden = true;
  }

  function switchArchiveTab(tabKey) {
    const isPhotos = tabKey === 'photos';
    if ($('archive-freelance')) $('archive-freelance').hidden = isPhotos;
    if ($('archive-photos')) $('archive-photos').hidden = !isPhotos;
    document.querySelectorAll('[data-archive-tab]').forEach((btn) => {
      const on = btn.dataset.archiveTab === tabKey;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function closeProjectModal() {
    const modal = $('project-modal');
    if (modal) modal.hidden = true;
  }

  // ---------------------------------------------------------------------
  // 5. WIRE EVENTS & KEYBOARD ACCESSIBILITY
  // ---------------------------------------------------------------------
  function wireEvents() {
    if ($('shutter-btn')) $('shutter-btn').addEventListener('click', () => snapPolaroid(false));
    if ($('viewfinder-window')) $('viewfinder-window').addEventListener('click', () => snapPolaroid(false));
    if ($('prev-scene-btn')) $('prev-scene-btn').addEventListener('click', () => setScene(STATE.activeScene - 1));
    if ($('next-scene-btn')) $('next-scene-btn').addEventListener('click', () => setScene(STATE.activeScene + 1));

    document.querySelectorAll('[data-gel]').forEach((btn) => {
      btn.addEventListener('click', () => setColorGel(btn.dataset.gel));
    });

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
    });

    document.querySelectorAll('[data-archive-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchArchiveTab(btn.dataset.archiveTab));
    });

    // Clickable Gallery Tiles & Buttons
    document.querySelectorAll('[data-open-gallery]').forEach((el) => {
      if (el.classList.contains('project-card')) return;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(Number(el.dataset.openGallery) || 0, el.dataset.galleryGroup || 'freelance');
      });
    });

    // Clickable Project Cards
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        if (card.dataset.href) {
          window.open(card.dataset.href, '_blank', 'noopener');
        } else if (card.dataset.openGallery !== undefined) {
          openLightbox(Number(card.dataset.openGallery) || 0, card.dataset.galleryGroup || 'freelance');
        }
      });
    });

    // Lightbox & Project Modal Controls
    if ($('lb-close')) $('lb-close').addEventListener('click', closeLightbox);
    if ($('lb-prev')) $('lb-prev').addEventListener('click', () => renderLightbox(lightboxIdx - 1));
    if ($('lb-next')) $('lb-next').addEventListener('click', () => renderLightbox(lightboxIdx + 1));
    if ($('photo-lightbox')) {
      $('photo-lightbox').addEventListener('click', (e) => {
        if (e.target === $('photo-lightbox')) closeLightbox();
      });
    }

    if ($('pm-close')) $('pm-close').addEventListener('click', closeProjectModal);
    if ($('pm-action')) $('pm-action').addEventListener('click', () => closeProjectModal());
    if ($('project-modal')) {
      $('project-modal').addEventListener('click', (e) => {
        if (e.target === $('project-modal')) closeProjectModal();
      });
    }

    if ($('c-msg')) {
      $('c-msg').addEventListener('input', () => { $('c-msg').dataset.userEdited = 'true'; });
    }
    if ($('contact-form')) {
      $('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('c-name') && $('c-name').value.trim()) || 'Friend';
        const mail = ($('c-mail') && $('c-mail').value.trim()) || '';
        const msg = ($('c-msg') && $('c-msg').value.trim()) || '';
        const subject = encodeURIComponent(`Hello from ${name} (via Şimal's Portfolio)`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
        if ($('c-feedback')) $('c-feedback').textContent = `Opening your email app, ${name}…`;
        window.location.href = `mailto:altindagsimal@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    if ($('code-top-btn')) $('code-top-btn').onclick = () => toggleCodeWin();
    if ($('code-close-btn')) $('code-close-btn').onclick = () => toggleCodeWin(false);

    window.addEventListener('keydown', (e) => {
      if ($('photo-lightbox') && !$('photo-lightbox').hidden) {
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'ArrowLeft') { e.preventDefault(); renderLightbox(lightboxIdx - 1); return; }
        if (e.key === 'ArrowRight') { e.preventDefault(); renderLightbox(lightboxIdx + 1); return; }
        return;
      }
      if ($('project-modal') && !$('project-modal').hidden) {
        if (e.key === 'Escape') { closeProjectModal(); return; }
        return;
      }
      if (e.key === 'Escape' && $('code-win') && !$('code-win').hidden) { toggleCodeWin(false); return; }
      if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === ' ') { e.preventDefault(); snapPolaroid(false); }
      else if (k === 's') { e.preventDefault(); STATE.polaroids.forEach((p) => shakePolaroid(p.id)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setScene(STATE.activeScene - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setScene(STATE.activeScene + 1); }
    });
  }

  initViewfinder();
  initCodePanel();
  wireEvents();
  setScene(CONFIG.camera.defaultSceneIndex);
  setColorGel(CONFIG.camera.defaultGel);
})();
