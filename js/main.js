/* =========================================================================
   MY DARKROOM · ŞİMAL ALTINDAĞ · MAIN.JS
   -------------------------------------------------------------------------
   Full-bleed interactive illustrated 1960s analog darkroom:
     - p5.js full-room volumetric lamp beam, dust motes & ceramic tray ripples
     - GSAP enlarger flash, tray wave rock & vintage archival drawers
     - Pinpoint clickable hotspots on every real camera & object in my room
     - Temporality: submerged photo inside ceramic tray emerges 0% -> 100%
     - Reciprocity: red-wax Contact envelope adapts to explored room objects
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const LIGHT_ORDER = ['amber', 'red', 'white'];
  const LIGHT_ICONS = { amber: '🟡', red: '🔴', white: '☀️' };

  const STATE = {
    lightMode: CONFIG.darkroom.defaultLightMode,
    activeRollIdx: CONFIG.darkroom.defaultRollIndex,
    activeFilter: 'all',
    lastDipMs: 0,
    trayAgeSec: 0,
    totalInteractions: 0,
    objectCounts: {},
    audioCtx: null,
  };
  window.DARKROOM_STATE = STATE;

  // ---------------------------------------------------------------------
  // 0. VINTAGE DARKROOM SOUNDS (WEB AUDIO API)
  // ---------------------------------------------------------------------
  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!STATE.audioCtx) STATE.audioCtx = new AC();
    if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
    return STATE.audioCtx;
  }

  function playClick(freqStart = 1100, freqEnd = 260) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + 0.045);
      g.gain.setValueAtTime(0.10, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.055);
    } catch (_) {}
  }

  function playSplash() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(250, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.16);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.19);
    } catch (_) {}
  }

  // ---------------------------------------------------------------------
  // 1. LIVE p5.js FULL-ROOM VOLUMETRIC LAMP, DUST & CERAMIC TRAY RIPPLES
  // ---------------------------------------------------------------------
  const ripples = [];
  window.spawnTrayRipple = function (nx = 0.563, ny = 0.77, strength = 1.0) {
    ripples.push({
      nx: clamp(nx, 0.46, 0.66),
      ny: clamp(ny, 0.72, 0.82),
      r: 4,
      maxR: 72 * strength * CONFIG.darkroom.rippleIntensity,
      alpha: 0.85,
    });
    if (ripples.length > 22) ripples.shift();
  };

  function initRoomCanvas() {
    const host = $('room-p5-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      let motes = [];

      function seedMotes(w, h) {
        motes = [];
        for (let i = 0; i < 48; i++) {
          motes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.4 + Math.random() * 2.8,
            vx: 0.08 + Math.random() * 0.22,
            ph: Math.random() * Math.PI * 2,
          });
        }
      }

      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(320, rect.width || 1100);
        const h = Math.max(180, rect.height || 614);
        const cnv = p.createCanvas(w, h);
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
        seedMotes(w, h);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(320, rect.width || 1100);
        const h = Math.max(180, rect.height || 614);
        p.resizeCanvas(w, h);
        seedMotes(w, h);
      };

      p.draw = function () {
        const w = p.width;
        const h = p.height;
        const t = p.frameCount * 0.018;
        const light = CONFIG.lights[STATE.lightMode] || CONFIG.lights.amber;

        p.clear();

        // Subtle swaying volumetric cone from the ceiling dome lamp (x=0.50, y=0.25)
        const sway = Math.sin(t * 0.7) * w * 0.012;
        p.noStroke();
        p.fill(light.beamColor);
        p.triangle(w * 0.44, h * 0.24, w * 0.56, h * 0.24, w * 0.76 + sway, h * 0.92);
        p.triangle(w * 0.44, h * 0.24, w * 0.56, h * 0.24, w * 0.24 + sway, h * 0.92);

        // Soft ambient liquid ripples directly over the ceramic tray (x: 0.47..0.65, y: 0.74..0.81)
        p.noFill();
        p.stroke(light.rippleColor);
        p.strokeWeight(1.2);
        const waveShift = Math.sin(t * 1.4) * 6 * CONFIG.darkroom.rippleIntensity;
        p.ellipse(w * 0.563 + waveShift * 0.3, h * 0.772, w * 0.14, h * 0.042);

        // Expanding ripples from exposing or agitating the tray
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 1.5 * CONFIG.darkroom.rippleIntensity;
          rp.alpha *= 0.95;
          if (rp.alpha < 0.04 || rp.r > rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }
          p.noFill();
          p.stroke(light.rippleColor);
          p.strokeWeight(1.5);
          p.ellipse(rp.nx * w, rp.ny * h, rp.r * 1.9, rp.r * 0.52);
        }

        // Floating darkroom dust motes catching the overhead lamp light
        p.noStroke();
        const dustN = Math.min(motes.length, Math.round(CONFIG.darkroom.dustCount));
        for (let i = 0; i < dustN; i++) {
          const m = motes[i];
          const mx = (m.x + t * 12 * m.vx) % w;
          const my = (m.y + Math.sin(t + m.ph) * 6 + h) % h;
          p.fill(light.dustColor);
          p.circle(mx, my, m.r);
        }
      };
    }, host);
  }

  // ---------------------------------------------------------------------
  // 2. ROOM LIGHTING, TRAY EXPOSURE & CHEMICAL TEMPORALITY
  // ---------------------------------------------------------------------
  function recordInteraction(objectKey) {
    STATE.totalInteractions += 1;
    if (objectKey) {
      STATE.objectCounts[objectKey] = (STATE.objectCounts[objectKey] || 0) + 1;
    }
    updateReciprocityUI();
  }

  function setLightMode(mode, withSound = true) {
    if (!CONFIG.lights[mode]) return;
    STATE.lightMode = mode;
    const info = CONFIG.lights[mode];

    if ($('room-backdrop')) $('room-backdrop').style.filter = info.roomFilter;
    if ($('header-lamp-label')) $('header-lamp-label').textContent = info.name;
    const btn = $('header-lamp-btn');
    if (btn && btn.childNodes[0]) {
      btn.childNodes[0].textContent = `${LIGHT_ICONS[mode] || '🟡'} `;
    }

    if (withSound) {
      playClick(1250, 320);
      recordInteraction(null);
    }
    updateTrayVisuals();
  }

  function cycleLightMode() {
    const idx = LIGHT_ORDER.indexOf(STATE.lightMode);
    setLightMode(LIGHT_ORDER[(idx + 1) % LIGHT_ORDER.length], true);
  }

  function exposeRoll(idx, silent = false) {
    const now = performance.now();
    if (!silent) {
      const check = RULES.canDipPrint(now, STATE.lastDipMs);
      if (!check.ok) {
        const wait = (check.waitMs / 1000).toFixed(1);
        if ($('bench-roll-text')) $('bench-roll-text').innerHTML = `Replenishing developer bath… wait <strong>${wait}s</strong> before next exposure.`;
        return;
      }
      STATE.lastDipMs = now;
      playClick(920, 200);
      playSplash();
    }

    const n = CONFIG.rolls.length;
    STATE.activeRollIdx = ((idx % n) + n) % n;
    const roll = CONFIG.rolls[STATE.activeRollIdx];
    STATE.trayAgeSec = silent ? CONFIG.temporality.developSeconds * 0.35 : 0;

    if ($('tray-wet-img')) {
      $('tray-wet-img').src = roll.img;
      $('tray-wet-img').alt = roll.title;
    }

    if (!silent) {
      recordInteraction(roll.id);
      if ($('enlarger-flash') && window.gsap) {
        window.gsap.fromTo($('enlarger-flash'), { opacity: 0.9 }, { opacity: 0, duration: CONFIG.darkroom.enlargerExposureMs / 1000 });
      }
    }

    window.spawnTrayRipple(0.563, 0.772, 1.35);
    window.spawnTrayRipple(0.53, 0.765, 0.9);
    window.spawnTrayRipple(0.59, 0.778, 0.9);
    updateTrayVisuals();
  }

  function agitateTray() {
    STATE.trayAgeSec = clamp(STATE.trayAgeSec + CONFIG.temporality.agitateBoostSec, 0, CONFIG.temporality.developSeconds);
    playSplash();
    window.spawnTrayRipple(0.563, 0.772, 1.45);
    window.spawnTrayRipple(0.52, 0.77, 1.0);
    window.spawnTrayRipple(0.60, 0.774, 1.0);
    updateTrayVisuals();
  }

  function updateTrayVisuals() {
    const ratio = RULES.developmentRatio(STATE.trayAgeSec);
    const pct = Math.round(ratio * 100);
    const ready = pct >= 100;
    const rem = Math.max(0, Math.ceil(CONFIG.temporality.developSeconds - STATE.trayAgeSec));
    const roll = CONFIG.rolls[STATE.activeRollIdx];

    if ($('tray-wet-img')) {
      $('tray-wet-img').style.filter = RULES.printCssFilter(ratio, STATE.lightMode);
    }
    if ($('clock-readout')) {
      $('clock-readout').textContent = ready ? 'READY · 100%' : `00:${String(rem).padStart(2, '0')} · ${pct}%`;
    }
    if ($('bench-dev-pill')) {
      $('bench-dev-pill').textContent = ready ? 'PRINT READY · 100%' : `DEVELOPING ${pct}%`;
      $('bench-dev-pill').classList.toggle('ready', ready);
    }
    if ($('tray-hs-tag')) {
      $('tray-hs-tag').textContent = ready ? 'Print Ready · Click to Inspect' : `Developer Tray (${pct}%) · Agitate [A]`;
    }
    if ($('bench-roll-text')) {
      $('bench-roll-text').innerHTML = ready
        ? `Developed in my tray: <strong>${roll.title}</strong> (${roll.camera}) — click <em>Inspect Print</em> to open.`
        : `Developing in my tray: <strong>${roll.title}</strong> (${roll.camera}) — click the ceramic tray to agitate.`;
    }
  }

  // Chemical bath timer tick (Premise 04 · Temporality)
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
  // 3. OBJECT INSPECTOR DRAWERS (OPENING REAL ROOM OBJECTS!)
  // ---------------------------------------------------------------------
  const ROOM_DRAWERS = {
    about: {
      tag: 'Vintage Polaroid · About Me',
      title: 'Hi, I’m Şimal Altındağ',
      html: `
        <p>I’m originally from <strong>Düzce</strong>. In the 2023 YKS exam, I ranked <strong>4,185th</strong> in the verbal track (<em>Sözel</em>) and entered <strong>İzmir Yaşar University’s New Media and Communication Department</strong>, where I am now a <strong>3rd-year student</strong>.</p>
        <p>I have completed <strong>two internships</strong>—one via the <strong>National Internship Program (<em>Ulusal Staj Programı</em>)</strong> and a second through an independent channel—and created multiple <strong>freelance visual design and campaign projects</strong>.</p>
        <p>I love <strong>taking photographs, watching films, and traveling</strong>. I built this vintage darkroom as my personal space so getting to know me feels like picking up my cameras and developing my prints.</p>
      `,
      actions: [
        { label: 'View My Photography (7)', type: 'gallery', target: 'photos', primary: true },
        { label: 'Read Full Bio Below ↓', type: 'scroll', target: '#about' },
      ],
    },
    spatial: {
      tag: 'Rolleiflex Twin-Lens · Assignment 1',
      title: 'Spatial Resonator (Context × Feedback)',
      html: `
        <img src="assets/slide-spatial-resonator.svg" alt="Spatial Resonator preview" style="width:100%; border-radius:10px; margin-bottom:14px; border:1px solid #CFC0A8;">
        <p>My NMED 3203 Assignment 1 interactive instrument: an 8×8 step sequencer where resizing the browser window reshapes pitch and echo while room light controls tempo and which visual feedback signals stay visible.</p>
      `,
      actions: [
        { label: 'Launch Spatial Resonator ↗', type: 'external', target: 'https://altindagsimal.github.io/premise-remix/', primary: true },
      ],
    },
    process: {
      tag: 'Open Sketchbook · My Process',
      title: 'How I Designed My Darkroom',
      html: `
        <p>Early prototypes still looked like ordinary boxed webpages. I wanted visitors to feel like they actually stepped inside my vintage analog darkroom—with real cameras on the shelf, hanging prints on the wall, and a glowing chemical tray on my desk.</p>
        <img src="process/01-wireframe-camera-flow.svg" alt="Darkroom architecture wireframe" style="width:100%; border-radius:8px; margin:10px 0; border:1px solid #CFC0A8;">
        <img src="process/02-prototype-evolution.svg" alt="Prototype evolution" style="width:100%; border-radius:8px; border:1px solid #CFC0A8;">
      `,
      actions: [
        { label: 'Open /process/ Folder ↗', type: 'external', target: './process/README.md', primary: true },
      ],
    },
  };

  function openRoomDrawer(key) {
    const info = ROOM_DRAWERS[key];
    const modal = $('room-drawer');
    if (!info || !modal) return;
    if ($('rd-tag')) $('rd-tag').textContent = info.tag;
    if ($('rd-title')) $('rd-title').textContent = info.title;
    if ($('rd-body')) $('rd-body').innerHTML = info.html;

    const actionsEl = $('rd-actions');
    if (actionsEl) {
      actionsEl.innerHTML = '';
      info.actions.forEach((act) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn ${act.primary ? 'btn-primary' : 'btn-paper'}`;
        btn.textContent = act.label;
        btn.addEventListener('click', () => {
          closeRoomDrawer();
          if (act.type === 'gallery') openLightbox(0, act.target);
          else if (act.type === 'external') window.open(act.target, '_blank', 'noopener');
          else if (act.type === 'scroll') {
            const el = document.querySelector(act.target);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        });
        actionsEl.appendChild(btn);
      });
    }
    modal.hidden = false;
  }

  function closeRoomDrawer() {
    if ($('room-drawer')) $('room-drawer').hidden = true;
  }

  function openRollAction(roll) {
    if (roll.actionType === 'gallery') openLightbox(0, roll.actionTarget);
    else if (roll.actionType === 'drawer') openRoomDrawer(roll.actionTarget);
    else if (roll.actionType === 'external') window.open(roll.actionTarget, '_blank', 'noopener');
  }

  // ---------------------------------------------------------------------
  // 4. RECIPROCITY & PORTFOLIO FILTER
  // ---------------------------------------------------------------------
  function updateReciprocityUI() {
    setTimeout(() => {
      const env = RULES.reciprocityEnvelope(STATE);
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
  // 5. FULLSCREEN LIGHTBOX (9 FREELANCE WORKS + 7 ORIGINAL PHOTOS)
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

  let activeGalleryKey = 'photos';
  let lightboxIdx = 0;

  function renderLightbox(index, rebuildThumbs = false) {
    const list = GALLERIES[activeGalleryKey] || GALLERIES.photos;
    const n = list.length;
    lightboxIdx = ((index % n) + n) % n;
    const item = list[lightboxIdx];
    if ($('lb-img')) { $('lb-img').src = item.src; $('lb-img').alt = item.title; }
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

  function openLightbox(index = 0, group = 'photos') {
    const lb = $('photo-lightbox');
    if (!lb) return;
    activeGalleryKey = GALLERIES[group] ? group : 'photos';
    renderLightbox(index, true);
    lb.hidden = false;
  }

  function closeLightbox() {
    if ($('photo-lightbox')) $('photo-lightbox').hidden = true;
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
  // 6. LIVE CODE EDITOR (FOR PRESENTATION LIVE CHANGE)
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
          window.spawnTrayRipple(0.563, 0.772, 1.6);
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

  function toggleHints() {
    const on = document.body.classList.toggle('show-hints');
    if ($('hints-toggle-btn')) $('hints-toggle-btn').classList.toggle('active', on);
  }

  // ---------------------------------------------------------------------
  // 7. WIRE ALL ROOM HOTSPOTS, BENCH CONTROLS & KEYBOARD ACCESSIBILITY
  // ---------------------------------------------------------------------
  function handleRoomAction(action) {
    if (action === 'lamp') {
      cycleLightMode();
    } else if (action === 'photos') {
      playClick(980, 220);
      recordInteraction('photos');
      openLightbox(0, 'photos');
    } else if (action === 'about') {
      playClick(920, 240);
      recordInteraction('bio');
      openRoomDrawer('about');
    } else if (action === 'spatial') {
      playClick(880, 200);
      recordInteraction('spatial');
      openRoomDrawer('spatial');
    } else if (action === 'freelance') {
      playClick(820, 300);
      recordInteraction('freelance');
      openLightbox(0, 'freelance');
    } else if (action === 'expose') {
      exposeRoll(STATE.activeRollIdx + 1, false);
    } else if (action === 'agitate') {
      if (RULES.developmentRatio(STATE.trayAgeSec) >= 1) {
        openRollAction(CONFIG.rolls[STATE.activeRollIdx]);
      } else {
        agitateTray();
      }
    } else if (action === 'process') {
      playClick(760, 280);
      recordInteraction('process');
      openRoomDrawer('process');
    } else if (action === 'contact') {
      playClick(700, 260);
      const el = $('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function wireEvents() {
    document.querySelectorAll('[data-room-action]').forEach((btn) => {
      btn.addEventListener('click', () => handleRoomAction(btn.dataset.roomAction));
    });

    if ($('header-lamp-btn')) $('header-lamp-btn').addEventListener('click', cycleLightMode);
    if ($('hints-toggle-btn')) $('hints-toggle-btn').addEventListener('click', toggleHints);
    if ($('bench-expose-btn')) $('bench-expose-btn').addEventListener('click', () => exposeRoll(STATE.activeRollIdx + 1, false));
    if ($('bench-agitate-btn')) $('bench-agitate-btn').addEventListener('click', agitateTray);
    if ($('bench-inspect-btn')) {
      $('bench-inspect-btn').addEventListener('click', () => {
        STATE.trayAgeSec = CONFIG.temporality.developSeconds;
        updateTrayVisuals();
        openRollAction(CONFIG.rolls[STATE.activeRollIdx]);
      });
    }

    // Subtle ripples when cursor glides over the ceramic tray zone of the room
    const stage = $('room-stage');
    if (stage) {
      let lastMove = 0;
      stage.addEventListener('pointermove', (e) => {
        const now = performance.now();
        if (now - lastMove < 160) return;
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        if (nx > 0.45 && nx < 0.68 && ny > 0.70 && ny < 0.84) {
          lastMove = now;
          window.spawnTrayRipple(nx, ny, 0.75);
        }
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
        if (card.dataset.href) window.open(card.dataset.href, '_blank', 'noopener');
        else if (card.dataset.openGallery !== undefined) openLightbox(Number(card.dataset.openGallery) || 0, card.dataset.galleryGroup || 'freelance');
      });
    });

    if ($('lb-close')) $('lb-close').addEventListener('click', closeLightbox);
    if ($('lb-prev')) $('lb-prev').addEventListener('click', () => renderLightbox(lightboxIdx - 1));
    if ($('lb-next')) $('lb-next').addEventListener('click', () => renderLightbox(lightboxIdx + 1));
    if ($('photo-lightbox')) $('photo-lightbox').addEventListener('click', (e) => { if (e.target === $('photo-lightbox')) closeLightbox(); });

    if ($('rd-close')) $('rd-close').addEventListener('click', closeRoomDrawer);
    if ($('room-drawer')) $('room-drawer').addEventListener('click', (e) => { if (e.target === $('room-drawer')) closeRoomDrawer(); });

    if ($('c-msg')) $('c-msg').addEventListener('input', () => { $('c-msg').dataset.userEdited = 'true'; });
    if ($('contact-form')) {
      $('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('c-name') && $('c-name').value.trim()) || 'Friend';
        const mail = ($('c-mail') && $('c-mail').value.trim()) || '';
        const msg = ($('c-msg') && $('c-msg').value.trim()) || '';
        const subject = encodeURIComponent(`Darkroom Note from ${name}`);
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
      if ($('room-drawer') && !$('room-drawer').hidden) {
        if (e.key === 'Escape') { closeRoomDrawer(); return; }
        return;
      }
      if (e.key === 'Escape' && $('code-win') && !$('code-win').hidden) { toggleCodeWin(false); return; }
      if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === 'l') { e.preventDefault(); cycleLightMode(); }
      else if (k === 'h') { e.preventDefault(); toggleHints(); }
      else if (k === ' ') { e.preventDefault(); exposeRoll(STATE.activeRollIdx + 1, false); }
      else if (k === 'a') { e.preventDefault(); agitateTray(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); exposeRoll(STATE.activeRollIdx - 1, false); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); exposeRoll(STATE.activeRollIdx + 1, false); }
    });
  }

  initRoomCanvas();
  initCodePanel();
  wireEvents();
  setLightMode(CONFIG.darkroom.defaultLightMode, false);
  exposeRoll(CONFIG.darkroom.defaultRollIndex, true);
})();
