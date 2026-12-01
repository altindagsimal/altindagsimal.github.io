/* =========================================================================
   ŞİMAL ALTINDAĞ · 1960s ANALOG DARKROOM LAB · MAIN.JS
   -------------------------------------------------------------------------
   Interactive full-screen vintage darkroom powered by p5.js + GSAP:
     - Pull-chain safelight lamp (Red Safelight / Amber Tungsten / Inspection)
     - 5 vintage camera film rolls (Polaroid SX-70, 35mm SLR, Medium Format,
       Super-8 Poster Press, Rolleiflex Twin-Lens)
     - Live p5.js chemical bath liquid ripples & floating enlarger dust
     - Temporality: submerged photographic paper emerges 0% -> 100% + GraLab timer
     - Overhead clothesline clipping developed prints with wooden clothespins
     - Reciprocity: Film Lab Order Envelope replies based on developed rolls
     - Fullscreen Darkroom Lightbox for 9 freelance works & 7 original photos
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const LIGHT_ORDER = ['red', 'amber', 'white'];
  const LIGHT_ICONS = { red: '🔴', amber: '🟡', white: '☀️' };

  const STATE = {
    lightMode: CONFIG.darkroom.defaultLightMode,
    activeRollIdx: CONFIG.darkroom.defaultRollIndex,
    activeFilter: 'all',
    lastDipMs: 0,
    trayAgeSec: 0,
    trayClipped: false,
    developedCount: 0,
    rollCounts: {},
    hangingPrints: [],
    audioCtx: null,
  };
  window.DARKROOM_STATE = STATE;

  // ---------------------------------------------------------------------
  // 0. TACTILE VINTAGE DARKROOM AUDIO (WEB AUDIO API)
  // ---------------------------------------------------------------------
  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!STATE.audioCtx) STATE.audioCtx = new AC();
    if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
    return STATE.audioCtx;
  }

  function playPullChainClick() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.035);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.045);
    } catch (_) {}
  }

  function playLiquidSplash() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
      g.gain.setValueAtTime(0.10, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.19);
    } catch (_) {}
  }

  // ---------------------------------------------------------------------
  // 1. LIVE p5.js CHEMICAL DEVELOPER TRAY & ENLARGER DUST CANVAS
  // ---------------------------------------------------------------------
  const ripples = [];
  window.spawnDarkroomRipple = function (nx, ny, strength = 1.0) {
    ripples.push({
      nx: clamp(nx, 0.05, 0.95),
      ny: clamp(ny, 0.05, 0.95),
      r: 8,
      maxR: 130 * strength * CONFIG.darkroom.rippleIntensity,
      alpha: 0.75,
    });
    if (ripples.length > 26) ripples.shift();
  };

  function initDarkroomCanvas() {
    const host = $('darkroom-canvas-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      let motes = [];

      function seedMotes(w, h) {
        motes = [];
        for (let i = 0; i < 42; i++) {
          motes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.5 + Math.random() * 3.5,
            vx: 0.12 + Math.random() * 0.25,
            ph: Math.random() * Math.PI * 2,
          });
        }
      }

      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(300, rect.width || 480);
        const h = Math.max(260, rect.height || 318);
        const cnv = p.createCanvas(w, h);
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
        seedMotes(w, h);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(300, rect.width || 480);
        const h = Math.max(260, rect.height || 318);
        p.resizeCanvas(w, h);
        seedMotes(w, h);
      };

      p.draw = function () {
        const w = p.width;
        const h = p.height;
        const t = p.frameCount * 0.02;
        const light = CONFIG.lights[STATE.lightMode] || CONFIG.lights.red;

        p.clear();

        // Subtle translucent chemical bath tint over the submerged photo
        p.noStroke();
        p.fill(light.trayTint);
        p.rect(0, 0, w, h);

        // Soft overhead enlarger light cone
        p.fill(light.beamColor);
        p.triangle(w * 0.36, 0, w * 0.64, 0, w * 0.92, h);
        p.triangle(w * 0.36, 0, w * 0.64, 0, w * 0.08, h);

        // Gentle horizontal chemical surface shimmer
        p.noFill();
        p.stroke(light.rippleColor);
        p.strokeWeight(1.1);
        for (let y = 26; y < h; y += 54) {
          const drift = Math.sin(t + y * 0.04) * 14 * CONFIG.darkroom.rippleIntensity;
          p.line(24 + drift, y, w - 24 + drift, y);
        }

        // Expanding concentric liquid ripples from dips / agitation / cursor
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 2.3 * CONFIG.darkroom.rippleIntensity;
          rp.alpha *= 0.955;
          if (rp.alpha < 0.03 || rp.r > rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }
          p.noFill();
          p.stroke(light.rippleColor);
          p.strokeWeight(1.6);
          p.ellipse(rp.nx * w, rp.ny * h, rp.r * 1.45, rp.r * 0.9);
        }

        // Floating dust motes in the enlarger light beam
        p.noStroke();
        const dustN = Math.min(motes.length, Math.round(CONFIG.darkroom.dustCount));
        for (let i = 0; i < dustN; i++) {
          const m = motes[i];
          const mx = (m.x + t * 14 * m.vx) % w;
          const my = (m.y + Math.sin(t * 1.3 + m.ph) * 8 + h) % h;
          p.fill('rgba(255, 240, 220, 0.28)');
          p.circle(mx, my, m.r);
        }
      };
    }, host);
  }

  // ---------------------------------------------------------------------
  // 2. DARKROOM LAMP, FILM ROLLS, TRAY DEVELOPMENT & CLOTHESLINE
  // ---------------------------------------------------------------------
  function setLightMode(mode, animate = true) {
    if (!CONFIG.lights[mode]) return;
    STATE.lightMode = mode;
    document.body.setAttribute('data-light', mode);
    const info = CONFIG.lights[mode];

    if ($('header-lamp-label')) $('header-lamp-label').textContent = info.name;
    const headerBtn = $('header-lamp-btn');
    if (headerBtn && headerBtn.firstElementChild) {
      headerBtn.firstElementChild.textContent = LIGHT_ICONS[mode] || '🔴';
    }
    if ($('lamp-mode-tag')) $('lamp-mode-tag').textContent = info.short;

    if (animate) {
      playPullChainClick();
      if ($('lamp-assembly') && window.gsap) {
        window.gsap.fromTo($('lamp-assembly'), { rotation: -7 }, { rotation: 0, duration: 0.7 });
      }
    }

    updateTrayVisuals();
    updateReciprocityUI();
  }

  function cycleLightMode() {
    const idx = LIGHT_ORDER.indexOf(STATE.lightMode);
    setLightMode(LIGHT_ORDER[(idx + 1) % LIGHT_ORDER.length], true);
  }

  function selectRoll(idx, autoDip = true) {
    const n = CONFIG.rolls.length;
    STATE.activeRollIdx = ((idx % n) + n) % n;
    const roll = CONFIG.rolls[STATE.activeRollIdx];

    document.querySelectorAll('[data-roll]').forEach((btn) => {
      const on = Number(btn.dataset.roll) === STATE.activeRollIdx;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    if ($('enlarger-camera')) $('enlarger-camera').textContent = `CAMERA: ${roll.camera}`;
    if ($('tray-sheet-img')) {
      $('tray-sheet-img').src = roll.img;
      $('tray-sheet-img').alt = roll.title;
    }
    if ($('sheet-title')) $('sheet-title').textContent = roll.title;
    if ($('sheet-note')) $('sheet-note').textContent = roll.caption;
    if ($('inspect-roll-btn')) $('inspect-roll-btn').textContent = `📌 ${roll.actionLabel}`;

    if (autoDip) dipCurrentRoll(false);
  }

  function dipCurrentRoll(silent = false) {
    const now = performance.now();
    if (!silent) {
      const check = RULES.canDipPrint(now, STATE.lastDipMs);
      if (!check.ok) {
        const wait = (check.waitMs / 1000).toFixed(1);
        if ($('timer-status-text')) $('timer-status-text').textContent = `Replenishing bath… wait ${wait}s before next dip.`;
        return;
      }
      STATE.lastDipMs = now;
      playLiquidSplash();
    }

    const roll = CONFIG.rolls[STATE.activeRollIdx];
    STATE.trayAgeSec = silent ? CONFIG.temporality.developSeconds * 0.35 : 0;
    STATE.trayClipped = false;

    if (!silent) {
      STATE.rollCounts[roll.id] = (STATE.rollCounts[roll.id] || 0) + 1;
      STATE.developedCount += 1;
      if ($('developed-total')) $('developed-total').textContent = `${STATE.developedCount} Prints`;
      if ($('exposure-flash') && window.gsap) {
        window.gsap.fromTo($('exposure-flash'), { opacity: 0.85 }, { opacity: 0, duration: CONFIG.darkroom.enlargerExposureMs / 1000 });
      }
      if ($('submerged-sheet') && window.gsap) {
        window.gsap.fromTo($('submerged-sheet'), { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.4 });
      }
    }

    window.spawnDarkroomRipple(0.5, 0.5, 1.35);
    window.spawnDarkroomRipple(0.32, 0.42, 0.95);
    window.spawnDarkroomRipple(0.68, 0.58, 0.95);
    updateTrayVisuals();
    updateReciprocityUI();
  }

  function agitateTray(nx = 0.5, ny = 0.5) {
    STATE.trayAgeSec = clamp(STATE.trayAgeSec + CONFIG.temporality.agitateBoostSec, 0, CONFIG.temporality.developSeconds);
    window.spawnDarkroomRipple(nx, ny, 1.25);
    playLiquidSplash();
    if ($('submerged-sheet') && window.gsap) {
      window.gsap.fromTo($('submerged-sheet'), { rotation: -3.5 }, { rotation: -1.2, duration: 0.35 });
    }
    updateTrayVisuals();
  }

  function clipRollToClothesline(roll) {
    if (STATE.hangingPrints.some((p) => p.id === roll.id)) return;
    STATE.hangingPrints.unshift({
      id: roll.id,
      title: roll.title,
      img: roll.img,
      actionType: roll.actionType,
      actionTarget: roll.actionTarget,
      tilt: ((STATE.hangingPrints.length % 2 === 0 ? -1 : 1) * (1.2 + (STATE.hangingPrints.length % 3) * 0.7)).toFixed(1),
    });
    if (STATE.hangingPrints.length > CONFIG.darkroom.maxHangingPrints) {
      STATE.hangingPrints.pop();
    }
    renderClothesline(roll.id);
  }

  function renderClothesline(newestId) {
    const track = $('clothesline-track');
    if (!track) return;
    if (STATE.hangingPrints.length === 0) {
      track.innerHTML = '<span class="clothesline-empty">Developed prints clip onto this drying line automatically…</span>';
      return;
    }
    track.innerHTML = '';
    STATE.hangingPrints.forEach((pr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hanging-print';
      btn.style.setProperty('--hang-tilt', `${pr.tilt}deg`);
      btn.title = `Open ${pr.title}`;
      btn.innerHTML = `
        <span class="clothespin" aria-hidden="true"></span>
        <img src="${pr.img}" alt="${pr.title}">
        <span>${pr.title}</span>
      `;
      btn.addEventListener('click', () => triggerRollAction(pr));
      track.appendChild(btn);
      if (newestId === pr.id && window.gsap) {
        window.gsap.fromTo(btn, { y: -22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 });
      }
    });
  }

  function triggerRollAction(roll) {
    if (roll.actionType === 'gallery') {
      openLightbox(0, roll.actionTarget);
    } else if (roll.actionType === 'external') {
      window.open(roll.actionTarget, '_blank', 'noopener');
    } else if (roll.actionType === 'section') {
      const el = document.querySelector(roll.actionTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function updateTrayVisuals() {
    const ratio = RULES.developmentRatio(STATE.trayAgeSec);
    const pct = Math.round(ratio * 100);
    const ready = pct >= 100;
    const rem = Math.max(0, Math.ceil(CONFIG.temporality.developSeconds - STATE.trayAgeSec));
    const roll = CONFIG.rolls[STATE.activeRollIdx];

    if ($('tray-sheet-img')) {
      $('tray-sheet-img').style.filter = RULES.printCssFilter(ratio, STATE.lightMode);
    }
    if ($('sheet-dev-pill')) {
      $('sheet-dev-pill').textContent = ready ? 'DEVELOPED' : `${pct}%`;
      $('sheet-dev-pill').classList.toggle('ready', ready);
    }
    if ($('tray-percent-badge')) {
      $('tray-percent-badge').textContent = ready ? 'PRINT READY · 100%' : `DEVELOPING ${pct}%`;
    }
    if ($('sheet-note')) {
      $('sheet-note').style.opacity = String(RULES.captionOpacity(ratio));
    }
    if ($('timer-digits')) {
      $('timer-digits').textContent = `00:${String(rem).padStart(2, '0')}`;
    }
    if ($('timer-clock-face')) {
      $('timer-clock-face').style.setProperty('--timer-deg', `${Math.round(ratio * 360)}deg`);
    }
    if ($('timer-status-text')) {
      $('timer-status-text').textContent = ready
        ? 'Print developed! Clipped to the drying line above.'
        : 'Bath active — click or agitate tray [A] to speed up.';
    }

    if (ready && !STATE.trayClipped) {
      STATE.trayClipped = true;
      clipRollToClothesline(roll);
    }
  }

  // Chemical development timer tick (Premise 04 · Temporality)
  setInterval(() => {
    if (STATE.trayAgeSec < CONFIG.temporality.developSeconds) {
      STATE.trayAgeSec = clamp(
        STATE.trayAgeSec + 0.35 * CONFIG.temporality.passiveRateMul,
        0,
        CONFIG.temporality.developSeconds
      );
      updateTrayVisuals();
    }
  }, 350);

  // ---------------------------------------------------------------------
  // 3. RECIPROCITY (CONTACT LAB ENVELOPE) & PORTFOLIO FILTER
  // ---------------------------------------------------------------------
  function updateReciprocityUI() {
    setTimeout(() => {
      const env = RULES.reciprocityEnvelope(STATE);
      if ($('log-stamp')) $('log-stamp').textContent = env.stamp;
      if ($('log-headline')) $('log-headline').textContent = env.headline;
      if ($('reciprocity-stamp')) $('reciprocity-stamp').textContent = env.stamp;
      if ($('envelope-headline')) $('envelope-headline').textContent = env.headline;
      const msgEl = $('c-msg');
      if (CONFIG.reciprocity.autoUpdateContact && msgEl && !msgEl.dataset.userEdited) {
        msgEl.value = env.emailDraft;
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
  // 4. MULTI-COLLECTION DARKROOM LIGHTBOX (9 FREELANCE + 7 PHOTOGRAPHS)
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
    activeGalleryKey = GALLERIES[group] ? group : 'freelance';
    renderLightbox(index, true);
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

  // ---------------------------------------------------------------------
  // 5. LIVE CODE EDITOR (FOR PRESENTATION LIVE CHANGE)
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
        updateTrayVisuals();
        if ($('code-status')) $('code-status').textContent = `✓ CONFIG.${path} = ${input.value}`;
      });
    });

    if ($('code-run-btn')) {
      $('code-run-btn').addEventListener('click', () => {
        const backup = Object.assign({}, RULES);
        try {
          new Function('CONFIG', 'RULES', 'STATE', 'clamp', 'lerp', $('rules-editor').value)(CONFIG, RULES, STATE, clamp, lerp);
          updateTrayVisuals();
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
        updateTrayVisuals();
        if ($('code-status')) $('code-status').textContent = '↺ Reset to defaults';
      });
    }

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.preset;
        if (name === 'slow2x') {
          CONFIG.temporality.developSeconds = 20;
          CONFIG.temporality.passiveRateMul = 0.5;
        } else if (name === 'cooldown2000') {
          CONFIG.limits.dipCooldownMs = 2000;
        } else if (name === 'instantDev') {
          STATE.trayAgeSec = CONFIG.temporality.developSeconds;
        } else if (name === 'strongRipples') {
          CONFIG.darkroom.rippleIntensity = 2.0;
          window.spawnDarkroomRipple(0.5, 0.5, 1.6);
        }
        syncCodeKnobs();
        updateTrayVisuals();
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
  // 6. WIRE EVENTS & KEYBOARD ACCESSIBILITY
  // ---------------------------------------------------------------------
  function wireEvents() {
    if ($('pull-chain-btn')) $('pull-chain-btn').addEventListener('click', cycleLightMode);
    if ($('header-lamp-btn')) $('header-lamp-btn').addEventListener('click', cycleLightMode);

    document.querySelectorAll('[data-roll]').forEach((btn) => {
      btn.addEventListener('click', () => selectRoll(Number(btn.dataset.roll), true));
    });

    if ($('dip-btn')) $('dip-btn').addEventListener('click', () => dipCurrentRoll(false));
    if ($('agitate-btn')) $('agitate-btn').addEventListener('click', () => agitateTray(0.5, 0.5));
    if ($('inspect-roll-btn')) {
      $('inspect-roll-btn').addEventListener('click', () => {
        const roll = CONFIG.rolls[STATE.activeRollIdx];
        STATE.trayAgeSec = CONFIG.temporality.developSeconds;
        updateTrayVisuals();
        clipRollToClothesline(roll);
        triggerRollAction(roll);
      });
    }

    const tray = $('chemical-tray');
    if (tray) {
      let lastMove = 0;
      tray.addEventListener('pointermove', (e) => {
        const now = performance.now();
        if (now - lastMove < 140) return;
        lastMove = now;
        const r = tray.getBoundingClientRect();
        window.spawnDarkroomRipple((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, 0.7);
      });
      tray.addEventListener('click', (e) => {
        const r = tray.getBoundingClientRect();
        agitateTray((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      });
    }

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
    });

    document.querySelectorAll('[data-archive-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchArchiveTab(btn.dataset.archiveTab));
    });

    document.querySelectorAll('[data-open-gallery]').forEach((el) => {
      if (el.classList.contains('project-card')) return;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(Number(el.dataset.openGallery) || 0, el.dataset.galleryGroup || 'freelance');
      });
    });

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

    if ($('lb-close')) $('lb-close').addEventListener('click', closeLightbox);
    if ($('lb-prev')) $('lb-prev').addEventListener('click', () => renderLightbox(lightboxIdx - 1));
    if ($('lb-next')) $('lb-next').addEventListener('click', () => renderLightbox(lightboxIdx + 1));
    if ($('photo-lightbox')) {
      $('photo-lightbox').addEventListener('click', (e) => {
        if (e.target === $('photo-lightbox')) closeLightbox();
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
        const subject = encodeURIComponent(`Darkroom Lab Note from ${name} (via Şimal's Portfolio)`);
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
      if (e.key === 'Escape' && $('code-win') && !$('code-win').hidden) { toggleCodeWin(false); return; }
      if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === 'l') { e.preventDefault(); cycleLightMode(); }
      else if (k === ' ') { e.preventDefault(); dipCurrentRoll(false); }
      else if (k === 'a') { e.preventDefault(); agitateTray(0.5, 0.5); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); selectRoll(STATE.activeRollIdx - 1, true); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); selectRoll(STATE.activeRollIdx + 1, true); }
    });
  }

  initDarkroomCanvas();
  initCodePanel();
  wireEvents();
  setLightMode(CONFIG.darkroom.defaultLightMode, false);
  selectRoll(CONFIG.darkroom.defaultRollIndex, false);
  dipCurrentRoll(true);
  clipRollToClothesline(CONFIG.rolls[1]); // Pre-hang 1 warm photography print on the line so the room feels alive!
})();
