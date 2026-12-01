/* =========================================================================
   ŞİMAL ALTINDAĞ · COLORFUL ANALOG CAMERA & POLAROID STUDIO · MAIN.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Coordinates:
     - p5.js Panoramic 5-Scene Viewfinder Canvas + Color-Gel Optical Filters
     - Shutter Click (Web Audio), Flash & GSAP Polaroid Ejection
     - Temporality: Live Chemical Polaroid Development (0% -> 100%) + Shake
     - Reciprocity: Viewfinder HUD & Custom Contact Film Lab Receipt
     - In-App Live Code Editor (</> Live Code [E])
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const STATE = {
    activeScene: CONFIG.camera.defaultSceneIndex,
    targetPanNorm: 0.1,
    currentPanNorm: 0.1,
    activeGel: CONFIG.camera.defaultGel,
    activeFilter: 'all',
    lastSnapMs: 0,
    polaroids: [],
    sceneCounts: {},
    nextPolaroidId: 1,
    audioCtx: null,
  };
  window.CAMERA_STATE = STATE;

  let viewfinderCanvas = null;

  // ---------------------------------------------------------------------
  // 0. SUBTLE MECHANICAL SHUTTER CLICK (WEB AUDIO, NO EXTERNAL FILES)
  // ---------------------------------------------------------------------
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
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.055);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch (_) {
      // Audio is optional; ignore if blocked
    }
  }

  // ---------------------------------------------------------------------
  // 1. p5.js COLORFUL 5-SCENE PANORAMIC CAMERA VIEWFINDER
  // ---------------------------------------------------------------------
  function initViewfinder() {
    const host = $('viewfinder-canvas-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      let grains = [];

      function seedGrains(w, h) {
        grains = [];
        for (let i = 0; i < 60; i++) {
          grains.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 4 + Math.random() * 14,
            sp: 0.25 + Math.random() * 0.75,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(320, rect.width || 720);
        const h = Math.max(280, rect.height || 365);
        const cnv = p.createCanvas(w, h);
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
        viewfinderCanvas = (cnv && cnv.elt) || p.canvas || host.querySelector('canvas');
        seedGrains(w, h);

        // Eject one warm welcome Polaroid shortly after load so visitor sees Temporality immediately
        setTimeout(() => {
          if (STATE.polaroids.length === 0) {
            snapPolaroid(true);
          }
        }, 550);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        const w = Math.max(320, rect.width || 720);
        const h = Math.max(280, rect.height || 365);
        p.resizeCanvas(w, h);
        seedGrains(w, h);
      };

      p.draw = function () {
        const w = p.width;
        const h = p.height;
        const t = p.frameCount * 0.025;

        // Smooth camera pan toward targetPanNorm
        STATE.currentPanNorm += (STATE.targetPanNorm - STATE.currentPanNorm) * CONFIG.camera.panSpeed;
        const newIdx = RULES.sceneIndexAtPan(STATE.currentPanNorm);
        if (newIdx !== STATE.activeScene) {
          STATE.activeScene = newIdx;
          updateSceneUI();
        }

        const sceneCount = CONFIG.scenes.length;
        const sceneW = w;
        const totalWorldW = sceneW * sceneCount;
        const maxOffset = totalWorldW - w;
        const camX = clamp(STATE.currentPanNorm * totalWorldW - w * 0.5, 0, maxOffset);

        p.background('#161320');

        p.push();
        const zoom = clamp(CONFIG.camera.zoomScale, 0.7, 1.6);
        p.translate(w / 2, h / 2);
        p.scale(zoom);
        p.translate(-w / 2 - camX, -h / 2);

        // Draw all 5 vibrant illustrated scenes side-by-side in the panorama
        drawSceneOrigin(p, 0, sceneW, h, t);
        drawSceneExperience(p, sceneW * 1, sceneW, h, t);
        drawSceneCinema(p, sceneW * 2, sceneW, h, t);
        drawSceneSpatial(p, sceneW * 3, sceneW, h, t);
        drawSceneErasmus(p, sceneW * 4, sceneW, h, t);

        p.pop();

        // Active Color-Gel Optical Lens Tint & Analog Light Leak
        const gel = CONFIG.gels[STATE.activeGel] || CONFIG.gels.coral;
        p.noStroke();
        p.fill(gel.tint);
        p.rect(0, 0, w, h);

        // Warm bokeh / film light leaks
        const activeGrains = Math.min(grains.length, Math.round(CONFIG.camera.grainAmount));
        for (let i = 0; i < activeGrains; i++) {
          const g = grains[i];
          const gx = (g.x + t * 14 * g.sp) % w;
          const gy = g.y + Math.sin(t + g.phase) * 8;
          p.fill('rgba(255,255,255,0.16)');
          p.circle(gx, gy, g.r);
        }

        // Optical Viewfinder Focus Crosshair Brackets in Center
        p.push();
        p.noFill();
        p.stroke('rgba(255, 255, 255, 0.85)');
        p.strokeWeight(2);
        const cx = w / 2, cy = h / 2, r = 34 + Math.sin(t * 2) * 2;
        p.circle(cx, cy, r * 2);
        p.line(cx - 10, cy, cx + 10, cy);
        p.line(cx, cy - 10, cx, cy + 10);
        // Corner focus brackets
        const bw = 115, bh = 72, bl = 18;
        p.line(cx - bw, cy - bh, cx - bw + bl, cy - bh);
        p.line(cx - bw, cy - bh, cx - bw, cy - bh + bl);
        p.line(cx + bw, cy - bh, cx + bw - bl, cy - bh);
        p.line(cx + bw, cy - bh, cx + bw, cy - bh + bl);
        p.line(cx - bw, cy + bh, cx - bw + bl, cy + bh);
        p.line(cx - bw, cy + bh, cx - bw, cy + bh - bl);
        p.line(cx + bw, cy + bh, cx + bw - bl, cy + bh);
        p.line(cx + bw, cy + bh, cx + bw, cy + bh - bl);
        p.pop();
      };
    }, host);
  }

  // --- SCENE 01: DÜZCE → İZMİR (YKS #4,185 · YAŞAR UNIV. 3RD YEAR) ---
  function drawSceneOrigin(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#2E6BFF'); p.rect(0, 0, w, h);
    p.fill('#FFBE0B'); p.circle(w * 0.78, h * 0.25, 94 + Math.sin(t) * 6);
    // Green Düzce mountains
    p.fill('#06D6A0');
    p.triangle(0, h, w * 0.25, h * 0.34, w * 0.56, h);
    p.fill('#0B8A68');
    p.triangle(w * 0.14, h, w * 0.44, h * 0.44, w * 0.76, h);
    // İzmir Aegean waves
    p.fill('#1D4ED8');
    for (let x = 0; x < w + 60; x += 56) {
      p.circle(x + Math.sin(t + x * 0.05) * 8, h * 0.92, 68);
    }
    // Colorful sticker badge inside scene
    p.fill('#FBF7F0'); p.stroke('#181414'); p.strokeWeight(3);
    p.rect(w * 0.14, h * 0.20, 260, 108, 16);
    p.noStroke();
    p.fill('#FF4757'); p.textAlign(p.LEFT); p.textSize(13); p.text('01 · DÜZCE → İZMİR', w * 0.14 + 18, h * 0.20 + 28);
    p.fill('#181414'); p.textSize(21); p.text('YKS SÖZEL #4,185', w * 0.14 + 18, h * 0.20 + 58);
    p.fill('#2E6BFF'); p.textSize(14); p.text('Yaşar Univ. New Media · 3rd Yr', w * 0.14 + 18, h * 0.20 + 84);
    p.pop();
  }

  // --- SCENE 02: 2 INTERNSHIPS (ULUSAL STAJ + 2ND) & FREELANCE ---
  function drawSceneExperience(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#FF4757'); p.rect(0, 0, w, h);
    p.fill('#FFBE0B'); p.circle(w * 0.2, h * 0.82, 180);
    p.fill('#A855F7'); p.circle(w * 0.85, h * 0.22, 160);
    // Floating colorful creative cards
    p.push();
    p.translate(w * 0.28, h * 0.46 + Math.sin(t) * 6);
    p.rotate(-0.08);
    p.fill('#FBF7F0'); p.stroke('#181414'); p.strokeWeight(3);
    p.rect(-105, -62, 210, 124, 14);
    p.noStroke(); p.fill('#2E6BFF'); p.textAlign(p.CENTER); p.textSize(12); p.text('INTERNSHIP #1', 0, -28);
    p.fill('#181414'); p.textSize(18); p.text('ULUSAL STAJ', 0, 2);
    p.fill('#FF4757'); p.textSize(13); p.text('National Program', 0, 30);
    p.pop();

    p.push();
    p.translate(w * 0.68, h * 0.54 + Math.cos(t) * 6);
    p.rotate(0.07);
    p.fill('#06D6A0'); p.stroke('#181414'); p.strokeWeight(3);
    p.rect(-112, -62, 224, 124, 14);
    p.noStroke(); p.fill('#181414'); p.textAlign(p.CENTER); p.textSize(12); p.text('EXPERIENCE #2 + STUDIO', 0, -28);
    p.textSize(18); p.text('2nd INTERNSHIP', 0, 2);
    p.textSize(14); p.text('+ Freelance Projects ★', 0, 30);
    p.pop();
    p.pop();
  }

  // --- SCENE 03: PHOTOGRAPHY, CINEMA & COLORFUL DESIGN ---
  function drawSceneCinema(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#FFBE0B'); p.rect(0, 0, w, h);
    // Cinema projector beam
    p.fill('rgba(255, 71, 87, 0.35)');
    p.triangle(w * 0.12, h * 0.5, w, h * 0.05, w, h * 0.95);
    // Spinning 35mm film reels
    for (let rIdx = 0; rIdx < 2; rIdx++) {
      p.push();
      p.translate(w * (0.26 + rIdx * 0.48), h * 0.32);
      p.rotate(t * (rIdx === 0 ? 1 : -1));
      p.fill('#181414'); p.stroke('#FBF7F0'); p.strokeWeight(3);
      p.circle(0, 0, 96);
      p.fill('#FFBE0B'); p.noStroke();
      for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2;
        p.circle(Math.cos(ang) * 26, Math.sin(ang) * 26, 18);
      }
      p.circle(0, 0, 18);
      p.pop();
    }
    // Colorful Clapperboard Center
    p.fill('#181414'); p.stroke('#FBF7F0'); p.strokeWeight(3);
    p.rect(w * 0.5 - 118, h * 0.48, 236, 118, 12);
    p.fill('#FF4757'); p.rect(w * 0.5 - 118, h * 0.48, 236, 26, 8);
    p.noStroke(); p.fill('#FBF7F0'); p.textAlign(p.CENTER);
    p.textSize(12); p.text('TAKE 03 · COLORFUL VISUALS', w * 0.5, h * 0.48 + 14);
    p.fill('#06D6A0'); p.textSize(19); p.text('PHOTOGRAPHY & FILM', w * 0.5, h * 0.48 + 64);
    p.fill('#FFBE0B'); p.textSize(13); p.text('Shooting · Watching · Designing', w * 0.5, h * 0.48 + 94);
    p.pop();
  }

  // --- SCENE 04: SPATIAL RESONATOR (NMED 3203 ASSIGNMENT 1) ---
  function drawSceneSpatial(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#141B41'); p.rect(0, 0, w, h);
    // Acoustic rings
    p.noFill(); p.stroke('#06D6A0'); p.strokeWeight(2.5);
    p.circle(w * 0.5, h * 0.52, 170 + Math.sin(t * 2) * 24);
    p.stroke('#FF4757');
    p.circle(w * 0.5, h * 0.52, 240 + Math.cos(t * 2) * 24);
    // Pulsing 6x3 pad matrix
    const padCols = ['#FF4757', '#FFBE0B', '#06D6A0', '#2E6BFF', '#A855F7', '#FF85A2'];
    const activeCol = Math.floor(t * 2.2) % 6;
    const gx = w * 0.5 - 150, gy = h * 0.28;
    for (let c = 0; c < 6; c++) {
      for (let r = 0; r < 3; r++) {
        const lit = c === activeCol && (r + c) % 2 === 0;
        p.fill(lit ? '#FFFFFF' : padCols[(c + r) % padCols.length]);
        p.stroke('#181414'); p.strokeWeight(2.5);
        p.rect(gx + c * 52, gy + r * 46, 44, 38, 8);
      }
    }
    p.noStroke(); p.fill('#FBF7F0'); p.textAlign(p.CENTER);
    p.textSize(19); p.text('SPATIAL RESONATOR · NMED 3203', w * 0.5, h * 0.80);
    p.fill('#FFBE0B'); p.textSize(13); p.text('Assignment 1 · Context × Feedback (/premise-remix/)', w * 0.5, h * 0.88);
    p.pop();
  }

  // --- SCENE 05: ERASMUS DREAM (TRAVELING EUROPE WITH CAMERA) ---
  function drawSceneErasmus(p, ox, w, h, t) {
    p.push();
    p.translate(ox, 0);
    p.noStroke();
    p.fill('#06D6A0'); p.rect(0, 0, w, h);
    p.fill('#2E6BFF'); p.rect(0, 0, w, h * 0.62);
    // Colorful European street houses silhouette
    const houseColors = ['#FF4757', '#FFBE0B', '#A855F7', '#FF85A2', '#FBF7F0'];
    for (let i = 0; i < 5; i++) {
      const hx = w * 0.08 + i * (w * 0.17);
      const hh = 75 + (i % 3) * 26;
      p.fill(houseColors[i]); p.stroke('#181414'); p.strokeWeight(3);
      p.rect(hx, h * 0.82 - hh, w * 0.14, hh, 6);
      p.triangle(hx - 6, h * 0.82 - hh, hx + w * 0.07, h * 0.82 - hh - 32, hx + w * 0.14 + 6, h * 0.82 - hh);
    }
    // Animated flying airplane along arc
    const px = w * 0.15 + ((t * 48) % (w * 0.72));
    const py = h * 0.24 - Math.sin(((px - w * 0.15) / (w * 0.72)) * Math.PI) * 45;
    p.fill('#FBF7F0'); p.stroke('#181414'); p.strokeWeight(2.5);
    p.triangle(px + 18, py, px - 14, py - 10, px - 10, py + 10);
    // Passport stamp badge
    p.fill('#FFBE0B'); p.stroke('#181414'); p.strokeWeight(3);
    p.rect(w * 0.5 - 140, h * 0.25, 280, 74, 14);
    p.noStroke(); p.fill('#181414'); p.textAlign(p.CENTER);
    p.textSize(20); p.text('✈ ERASMUS DREAM!', w * 0.5, h * 0.25 + 28);
    p.fill('#FF4757'); p.textSize(13); p.text('Nearest Goal · Travel & Shoot Europe', w * 0.5, h * 0.25 + 54);
    p.pop();
  }

  // ---------------------------------------------------------------------
  // 2. VIEWFINDER AIMING, LENS GELS & SCENE UI SYNC
  // ---------------------------------------------------------------------
  function aimAtScene(idx) {
    const safeIdx = clamp(idx, 0, CONFIG.scenes.length - 1);
    STATE.activeScene = safeIdx;
    STATE.targetPanNorm = (safeIdx + 0.5) / CONFIG.scenes.length;
    updateSceneUI();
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

    if ($('iso-readout')) $('iso-readout').textContent = gel.iso;
    if ($('vf-gel-tag')) $('vf-gel-tag').textContent = `${gel.code} · f/2.8`;
    updateReciprocityUI();
  }

  function updateSceneUI() {
    const sc = CONFIG.scenes[STATE.activeScene] || CONFIG.scenes[0];
    if ($('vf-scene-tag')) $('vf-scene-tag').textContent = sc.tag;
    if ($('grip-scene-tag')) $('grip-scene-tag').textContent = sc.tag;
    if ($('grip-scene-title')) $('grip-scene-title').textContent = sc.shortTitle;
    if ($('grip-scene-caption')) $('grip-scene-caption').textContent = sc.caption;

    document.querySelectorAll('[data-scene-idx]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.sceneIdx) === STATE.activeScene);
    });
  }

  // ---------------------------------------------------------------------
  // 3. SHUTTER SNAP & GSAP POLAROID EJECTION + CHEMICAL DEVELOPMENT
  // ---------------------------------------------------------------------
  function snapPolaroid(silent = false) {
    const now = performance.now();
    if (!silent) {
      const check = RULES.canSnap(now, STATE.lastSnapMs);
      if (!check.ok) {
        const waitSec = (check.waitMs / 1000).toFixed(1);
        if ($('slot-status')) $('slot-status').textContent = `⏳ WINDING FILM… WAIT ${waitSec}s`;
        if ($('hud-line')) $('hud-line').textContent = `⏳ Film winding cooldown (${CONFIG.limits.shutterCooldownMs}ms): wait ${waitSec}s before snapping next shot.`;
        return;
      }
      STATE.lastSnapMs = now;
      playShutterClick();
      triggerShutterFlash();
    }

    const sc = CONFIG.scenes[STATE.activeScene] || CONFIG.scenes[0];
    const gel = CONFIG.gels[STATE.activeGel] || CONFIG.gels.coral;

    // Capture live snapshot directly from the p5.js viewfinder canvas!
    let dataUrl = '';
    try {
      if (viewfinderCanvas && typeof viewfinderCanvas.toDataURL === 'function') {
        dataUrl = viewfinderCanvas.toDataURL('image/png');
      }
    } catch (_) {
      dataUrl = '';
    }

    const shot = {
      id: STATE.nextPolaroidId++,
      sceneId: sc.id,
      title: sc.shortTitle,
      note: sc.secretNote,
      gelName: gel.name,
      gelAccent: gel.accent,
      imgData: dataUrl,
      ageSec: silent ? CONFIG.temporality.developSeconds * 0.45 : 0,
      tilt: ((STATE.nextPolaroidId % 2 === 0 ? 1 : -1) * (1.2 + (STATE.nextPolaroidId % 3) * 0.7)).toFixed(1),
    };

    STATE.polaroids.unshift(shot);
    if (STATE.polaroids.length > CONFIG.camera.maxPolaroids) {
      STATE.polaroids.pop();
    }
    if (!silent) {
      STATE.sceneCounts[sc.id] = (STATE.sceneCounts[sc.id] || 0) + 1;
    }

    renderPolaroidTray(shot.id);
    if ($('slot-status')) $('slot-status').textContent = `✓ EJECTED #${shot.id}: ${sc.shortTitle.toUpperCase()} (${gel.name})`;
    updateReciprocityUI();
  }

  function triggerShutterFlash() {
    const fl = $('shutter-flash');
    if (!fl) return;
    if (window.gsap) {
      window.gsap.fromTo(fl, { opacity: 0.95 }, { opacity: 0, duration: CONFIG.camera.flashDurationMs / 1000 });
    } else {
      fl.style.opacity = '0.9';
      setTimeout(() => { fl.style.opacity = '0'; }, CONFIG.camera.flashDurationMs);
    }
  }

  function renderPolaroidTray(animateId) {
    const tray = $('polaroid-tray');
    if (!tray) return;
    tray.innerHTML = '';

    STATE.polaroids.forEach((shot) => {
      const ratio = RULES.developmentRatio(shot.ageSec);
      const pct = Math.round(ratio * 100);
      const done = pct >= 100;

      const card = document.createElement('article');
      card.className = 'polaroid-print';
      card.dataset.pid = String(shot.id);
      card.style.setProperty('--tilt', `${shot.tilt}deg`);
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Polaroid ${shot.title}, ${pct}% developed. Click to shake and develop faster.`);

      card.innerHTML = `
        <div class="polaroid-photo-frame">
          <img src="${shot.imgData || 'assets/slide-spatial-resonator.svg'}" alt="${shot.title} Polaroid snapshot" style="filter: ${RULES.polaroidCssFilter(ratio)};">
          <span class="dev-pill ${done ? 'done' : ''}">${done ? '✓ DEVELOPED' : `DEVELOPING ${pct}%`}</span>
        </div>
        <div class="polaroid-chin">
          <strong>#${shot.id} · ${shot.title}</strong>
          <p style="opacity: ${RULES.captionOpacity(ratio)};">${shot.note}</p>
          <div class="polaroid-meta">
            <span>● ${shot.gelName}</span>
            <span>${done ? '100% Crisp' : 'Click to Shake 👋'}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => shakePolaroid(shot.id, card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          shakePolaroid(shot.id, card);
        }
      });

      tray.appendChild(card);

      if (animateId === shot.id && window.gsap) {
        window.gsap.fromTo(card, { y: -46, opacity: 0.2, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.45 });
      }
    });
  }

  function updatePolaroidVisuals() {
    STATE.polaroids.forEach((shot) => {
      const card = document.querySelector(`[data-pid="${shot.id}"]`);
      if (!card) return;
      const ratio = RULES.developmentRatio(shot.ageSec);
      const pct = Math.round(ratio * 100);
      const done = pct >= 100;
      const img = card.querySelector('img');
      const pill = card.querySelector('.dev-pill');
      const note = card.querySelector('.polaroid-chin p');
      const metaRight = card.querySelectorAll('.polaroid-meta span')[1];

      if (img) img.style.filter = RULES.polaroidCssFilter(ratio);
      if (pill) {
        pill.textContent = done ? '✓ DEVELOPED' : `DEVELOPING ${pct}%`;
        pill.classList.toggle('done', done);
      }
      if (note) note.style.opacity = String(RULES.captionOpacity(ratio));
      if (metaRight) metaRight.textContent = done ? '100% Crisp' : 'Click to Shake 👋';
    });
  }

  function shakePolaroid(id, el) {
    const shot = STATE.polaroids.find((p) => p.id === id);
    if (!shot) return;
    shot.ageSec = clamp(shot.ageSec + CONFIG.temporality.shakeBoostSec, 0, CONFIG.temporality.developSeconds);
    if (el && window.gsap) {
      window.gsap.fromTo(el, { rotation: -6 }, { rotation: Number(shot.tilt), duration: 0.35 });
    }
    updatePolaroidVisuals();
    updateReciprocityUI();
  }

  function shakeAllPolaroids() {
    STATE.polaroids.forEach((shot) => {
      shot.ageSec = clamp(shot.ageSec + CONFIG.temporality.shakeBoostSec, 0, CONFIG.temporality.developSeconds);
    });
    updatePolaroidVisuals();
    updateReciprocityUI();
  }

  // Chemical Development Clock (Premise 04: Temporality)
  setInterval(() => {
    let anyDeveloping = false;
    STATE.polaroids.forEach((shot) => {
      if (shot.ageSec < CONFIG.temporality.developSeconds) {
        shot.ageSec = clamp(shot.ageSec + 0.4 * CONFIG.temporality.passiveRateMul, 0, CONFIG.temporality.developSeconds);
        anyDeveloping = true;
      }
    });
    if (anyDeveloping) updatePolaroidVisuals();
  }, 400);

  // ---------------------------------------------------------------------
  // 4. PREMISE 02 · RECIPROCITY (HUD & FILM LAB RECEIPT IN CONTACT)
  // ---------------------------------------------------------------------
  function updateReciprocityUI() {
    setTimeout(() => {
      const profile = RULES.reciprocityProfile(STATE);
      const gel = CONFIG.gels[STATE.activeGel] || CONFIG.gels.coral;

      if ($('nav-shot-count')) {
        $('nav-shot-count').textContent = `🎞 ${STATE.polaroids.length} / ${CONFIG.camera.maxPolaroids} Shots · ${gel.name}`;
      }
      if ($('hud-badge')) $('hud-badge').textContent = profile.badge;
      if ($('hud-line')) $('hud-line').textContent = profile.hudLine;
      if ($('receipt-stamp')) $('receipt-stamp').textContent = profile.receiptTitle;

      const msgEl = $('lab-msg');
      if (CONFIG.reciprocity.autoUpdateReceipt && msgEl && !msgEl.dataset.userEdited) {
        msgEl.value = profile.emailDraft;
      }
    }, CONFIG.reciprocity.responseDelayMs);
  }

  // ---------------------------------------------------------------------
  // 5. PORTFOLIO LIGHT-TABLE FILTERS & REORDER
  // ---------------------------------------------------------------------
  function applySlideFilter(filter) {
    STATE.activeFilter = filter;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const on = btn.dataset.filter === filter;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.slide-card').forEach((card) => {
      const show = RULES.slideMatchesFilter(filter, card.dataset.category);
      card.hidden = !show;
      if (show && window.gsap) {
        window.gsap.fromTo(card, { opacity: 0.4, y: 12 }, { opacity: 1, y: 0, duration: 0.28 });
      }
    });
  }

  function flipSlidesOrder() {
    const grid = $('slides-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.slide-card'));
    cards.reverse();
    cards.forEach((c) => grid.appendChild(c));
  }

  // ---------------------------------------------------------------------
  // 6. IN-APP LIVE CODE EDITOR (FOR PRESENTATION LIVE CHANGE)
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
        updatePolaroidVisuals();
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
      RULES.developmentRatio(4);
      RULES.polaroidCssFilter(0.5);
      updatePolaroidVisuals();
      setCodeStatus('✓ Applied live rules.js changes!');
    } catch (err) {
      Object.assign(RULES, backup);
      setCodeStatus(`✕ Error: ${err.message}`);
    }
  }

  function applyLivePreset(name, btn) {
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
    if (name === 'slow2x') {
      CONFIG.temporality.passiveRateMul = 0.5;
      CONFIG.temporality.developSeconds = 32;
      setCodeStatus('✓ Preset: Polaroids Develop 2× Slower (32s)');
    } else if (name === 'cooldown1500') {
      CONFIG.limits.shutterCooldownMs = 1500;
      setCodeStatus('✓ Preset: 1.5s Film-Winding Shutter Cooldown Added');
    } else if (name === 'instantDev') {
      STATE.polaroids.forEach((p) => { p.ageSec = CONFIG.temporality.developSeconds; });
      setCodeStatus('✓ Preset: All Ejected Polaroids Developed to 100%');
    } else if (name === 'zoom14') {
      CONFIG.camera.zoomScale = 1.35;
      setCodeStatus('✓ Preset: 1.35× Telephoto Viewfinder Zoom');
    }
    syncCodeKnobs();
    updatePolaroidVisuals();
  }

  function resetLiveCode() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    Object.keys(fresh).forEach((k) => { CONFIG[k] = fresh[k]; });
    Object.assign(RULES, DEFAULT_RULES);
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    syncCodeKnobs();
    updatePolaroidVisuals();
    setCodeStatus('↺ Reset all camera parameters & rules to default');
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
  // 7. EVENT WIRING & KEYBOARD ALTERNATIVES
  // ---------------------------------------------------------------------
  function wireEvents() {
    // Pan viewfinder with mouse inside the viewfinder glass
    const glass = $('viewfinder-glass');
    if (glass) {
      glass.addEventListener('pointermove', (e) => {
        const r = glass.getBoundingClientRect();
        STATE.targetPanNorm = clamp((e.clientX - r.left) / Math.max(1, r.width), 0.02, 0.98);
      });
      glass.addEventListener('click', () => snapPolaroid(false));
    }

    // Scene dial pills
    document.querySelectorAll('[data-scene-idx]').forEach((btn) => {
      btn.addEventListener('click', () => aimAtScene(Number(btn.dataset.sceneIdx)));
    });

    // Color-gel filter wheels
    document.querySelectorAll('[data-gel]').forEach((btn) => {
      btn.addEventListener('click', () => setColorGel(btn.dataset.gel));
    });

    // Shutter, shake, and clear buttons
    if ($('shutter-btn')) $('shutter-btn').addEventListener('click', () => snapPolaroid(false));
    if ($('shake-all-btn')) $('shake-all-btn').addEventListener('click', shakeAllPolaroids);
    if ($('clear-tray-btn')) {
      $('clear-tray-btn').addEventListener('click', () => {
        STATE.polaroids = [];
        STATE.sceneCounts = {};
        renderPolaroidTray();
        if ($('slot-status')) $('slot-status').textContent = 'NEW FILM ROLL LOADED · READY TO SNAP';
        updateReciprocityUI();
      });
    }

    // About Contact Sheet frames: scroll up, aim camera & snap Polaroid!
    document.querySelectorAll('[data-focus-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-focus-scene]').forEach((b) => b.classList.toggle('active', b === btn));
        const idx = Number(btn.dataset.focusScene);
        aimAtScene(idx);
        const heroEl = $('hero');
        if (heroEl) heroEl.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => snapPolaroid(false), 450);
      });
    });

    // Project slide "Snap Polaroid" buttons
    document.querySelectorAll('[data-snap-scene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.snapScene);
        aimAtScene(idx);
        const heroEl = $('hero');
        if (heroEl) heroEl.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => snapPolaroid(false), 450);
      });
    });

    // Light-table filters & reorder
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applySlideFilter(btn.dataset.filter));
    });
    if ($('flip-slides-btn')) $('flip-slides-btn').addEventListener('click', flipSlidesOrder);

    // Contact Film Lab form
    if ($('lab-msg')) {
      $('lab-msg').addEventListener('input', () => { $('lab-msg').dataset.userEdited = 'true'; });
    }
    if ($('lab-contact-form')) {
      $('lab-contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('lab-name') && $('lab-name').value.trim()) || 'Friend';
        const mail = ($('lab-mail') && $('lab-mail').value.trim()) || '';
        const msg = ($('lab-msg') && $('lab-msg').value.trim()) || '';
        const subject = encodeURIComponent(`Film Lab Note from ${name} (via Şimal's Camera Portfolio)`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
        if ($('lab-feedback')) {
          $('lab-feedback').textContent = `✓ Receipt stamped, ${name}! Opening your email app…`;
        }
        window.location.href = `mailto:altindagsimal@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    if ($('code-top-btn')) $('code-top-btn').onclick = () => toggleCodeWin();
    if ($('code-close-btn')) $('code-close-btn').onclick = () => toggleCodeWin(false);

    // Keyboard alternatives for every camera action
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('code-win') && !$('code-win').hidden) {
        toggleCodeWin(false);
        return;
      }
      if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === ' ') { e.preventDefault(); snapPolaroid(false); }
      else if (k === 's') { e.preventDefault(); shakeAllPolaroids(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); aimAtScene(STATE.activeScene + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); aimAtScene(STATE.activeScene - 1); }
    });
  }

  initViewfinder();
  initCodePanel();
  wireEvents();
  setColorGel(CONFIG.camera.defaultGel);
  updateSceneUI();
  updateReciprocityUI();
})();
