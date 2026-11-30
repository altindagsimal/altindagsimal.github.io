/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · PERSONAL STUDIO WEBSITE · MAIN.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Coordinates:
     - p5.js Hero Op-Art Wavy Ribbon Canvas (Agency × Reciprocity)
     - GSAP Envelope Flap, Draggable Scrapbook Stamps, & Card Transitions
     - Temporality: 35mm Kodak 400 Darkroom Chemical Development Timer
     - Reciprocity: Studio Dialogue Bar & Auto-Tuning Retro Red CRT TV
     - In-App Live Code Editor (</> CODE [E]) for live rule changes
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const STATE = {
    envelopeOpen: CONFIG.agency.envelopeOpenOnStart,
    activeFilter: CONFIG.agency.defaultFilter,
    tvChannel: CONFIG.agency.defaultTVChannel,
    exposureSec: 5.0, // starts at ~18% sepia negative so visitor immediately sees development
    hoveringFilm: false,
    pointerXNorm: 0.5,
    pointerYNorm: 0.5,
    waveBoost: 0,
    lastActionMs: 0,
    stampsPinned: 2,
    counts: {
      interactive: 0,
      poster: 0,
      photo: 0,
      story: 0,
    },
  };
  window.STUDIO_STATE = STATE;

  const PROJECT_DETAILS = {
    'spatial-resonator': {
      title: 'Spatial Resonator (SPATIAL_RESONATOR.EXE)',
      tag: 'NMED 3203 · Assignment 1 (Context × Feedback)',
      category: 'interactive',
      img: 'assets/spatial-resonator.png',
      desc: 'An 8×8 step sequencer I built where your browser window size acts as a physical acoustic room (reshaping pitch and hall echo) and your room light controls tempo and gradually hides visual feedback layers.',
      link: './premise-remix/index.html',
      linkLabel: '▶ Launch Spatial Resonator (/premise-remix/)',
    },
    '8mart': {
      title: '8 Mart “Kadınların İlham Veren Hikayeleri”',
      tag: 'Yaşar University · Gender Equality Club Poster',
      category: 'poster',
      img: 'assets/poster-8mart-framed.png',
      desc: 'A film screening poster I designed for my university’s Gender Equality Club celebrating Women’s Inspiring Stories on March 8.',
      link: '#projects',
      linkLabel: '★ Designed in Figma & Illustrator',
    },
    'kentkonseyi': {
      title: 'Kent Konseyi Kadın Meclisi İle Buluşuyoruz!',
      tag: 'Yaşar University · Gender Equality Club Meetup',
      category: 'poster',
      img: 'assets/poster-kentkonseyi-framed.png',
      desc: 'An illustrated meetup poster I created for the Gender Equality Club to bring students together with the City Council Women’s Assembly.',
      link: '#projects',
      linkLabel: '★ Designed in Figma & Illustrator',
    },
    'yoga': {
      title: 'Toplu Yoga Etkinliği — Group Yoga Event',
      tag: 'Social CSS Appreciations Community Poster',
      category: 'poster',
      img: 'assets/poster-yoga-framed.png',
      desc: 'A warm burnt-orange mindfulness and group yoga event poster I made for the Social CSS Appreciations Community at Yaşar University.',
      link: '#projects',
      linkLabel: '★ Designed in Figma & Illustrator',
    },
    'eyes': {
      title: 'Emotion-Themed Triple Eye Study',
      tag: 'Photography Class · Monochrome Triptych',
      category: 'photo',
      img: 'assets/photo-eyes-framed.png',
      desc: 'An emotion-themed 3-panel black-and-white photograph I took and sequenced for my university photography class.',
      link: '#gallery',
      linkLabel: '📷 View Analogue Photography Gallery',
    },
    'koltuklar': {
      title: 'Cinsiyetsiz Koltuklar Tartışma Atölyesi',
      tag: 'Gender Equality Club · Discussion Workshop',
      category: 'poster',
      img: 'assets/poster-koltuklar-framed.png',
      desc: 'A gradient poster I designed for the “Gender-Neutral Seats Discussion Workshop” hosted by Yaşar University’s Gender Equality Club.',
      link: '#projects',
      linkLabel: '★ Designed in Figma & Illustrator',
    },
  };

  const TV_CHANNELS = {
    1: {
      name: 'CH 01 · WELCOME & SCRAPBOOK HELLO',
      prompt: 'Hi Şimal! I explored your interactive scrapbook portfolio and wanted to say hello.',
    },
    2: {
      name: 'CH 02 · NMED 3203 & INTERACTIVE CODE',
      prompt: 'Hi Şimal! I played Spatial Resonator (/premise-remix/) and loved how window size and light control sound and feedback.',
    },
    3: {
      name: 'CH 03 · CLUB POSTERS & VISUAL DESIGN',
      prompt: 'Hi Şimal! I checked out your Gender Equality Club posters (8 Mart & Cinsiyetsiz Koltuklar) and would love to collaborate.',
    },
    4: {
      name: 'CH 04 · ANALOGUE 35MM FILM & FOREST DREAM',
      prompt: 'Hi Şimal! I developed your Kodak 400 35mm film strip in the darkroom gallery—let’s talk analogue photography!',
    },
  };

  function announce(msg) {
    if ($('sr-live')) $('sr-live').textContent = msg;
  }

  function checkRateLimit() {
    const now = performance.now();
    const res = RULES.canPerformAction(now, STATE.lastActionMs);
    if (!res.ok) {
      const waitSec = (res.waitMs / 1000).toFixed(1);
      if ($('dialogue-text')) {
        $('dialogue-text').textContent = `⏳ COOLDOWN ACTIVE (${CONFIG.limits.actionCooldownMs}ms): Wait ${waitSec}s before next action.`;
      }
      announce(`Cooldown active. Wait ${waitSec} seconds.`);
      return false;
    }
    STATE.lastActionMs = now;
    return true;
  }

  // ---------------------------------------------------------------------
  // 1. p5.js HERO OP-ART WAVY RIBBON CANVAS (Figma Hero centerpiece)
  // ---------------------------------------------------------------------
  function initHeroRibbon() {
    const host = $('ribbon-canvas-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const cnv = p.createCanvas(Math.max(320, rect.width || window.innerWidth), Math.max(420, rect.height || 620));
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        p.resizeCanvas(Math.max(320, rect.width || window.innerWidth), Math.max(420, rect.height || 620));
      };

      p.draw = function () {
        p.clear();
        const w = p.width;
        const h = p.height;
        const stripes = Math.max(4, Math.round(CONFIG.ribbon.stripes));
        const totalW = CONFIG.ribbon.ribbonWidth;
        const stripeW = totalW / stripes;
        const tick = p.frameCount * CONFIG.ribbon.waveSpeed + STATE.waveBoost;
        STATE.waveBoost *= 0.92;

        const centerX = w * 0.48;
        const stepsY = 28;

        p.noStroke();
        for (let s = 0; s < stripes; s++) {
          p.fill(s % 2 === 0 ? '#f7f3ee' : '#140c0c');
          p.beginShape();
          for (let i = 0; i <= stepsY; i++) {
            const yNorm = i / stepsY;
            const y = yNorm * h;
            const bend = RULES.ribbonOffsetAt(yNorm, tick, STATE.pointerXNorm);
            const twist = Math.sin(yNorm * Math.PI * 2 + tick * 0.8) * 0.35 + 0.85;
            const x = centerX + bend + (s - stripes / 2) * stripeW * twist;
            p.vertex(x, y);
          }
          for (let i = stepsY; i >= 0; i--) {
            const yNorm = i / stepsY;
            const y = yNorm * h;
            const bend = RULES.ribbonOffsetAt(yNorm, tick, STATE.pointerXNorm);
            const twist = Math.sin(yNorm * Math.PI * 2 + tick * 0.8) * 0.35 + 0.85;
            const x = centerX + bend + (s + 1 - stripes / 2) * stripeW * twist;
            p.vertex(x, y);
          }
          p.endShape(p.CLOSE);
        }
      };
    }, host);
  }

  window.addEventListener('pointermove', (e) => {
    STATE.pointerXNorm = clamp(e.clientX / Math.max(1, window.innerWidth), 0, 1);
    STATE.pointerYNorm = clamp(e.clientY / Math.max(1, window.innerHeight), 0, 1);
  });

  // ---------------------------------------------------------------------
  // 2. PREMISE 01 · AGENCY: ENVELOPE MENU, SCRAPBOOK STAMPS & FILTERS
  // ---------------------------------------------------------------------
  function setEnvelopeOpen(open) {
    if (!checkRateLimit()) return;
    STATE.envelopeOpen = typeof open === 'boolean' ? open : !STATE.envelopeOpen;
    const env = $('pink-envelope');
    if (env) env.classList.toggle('is-closed', !STATE.envelopeOpen);

    if ($('hero-env-btn')) {
      $('hero-env-btn').setAttribute('aria-expanded', String(STATE.envelopeOpen));
      $('hero-env-btn').textContent = STATE.envelopeOpen
        ? '✉ Close Envelope Menu [Space]'
        : 'Check out my portfolio! [Open Envelope]';
    }
    if ($('top-env-btn')) {
      $('top-env-btn').setAttribute('aria-expanded', String(STATE.envelopeOpen));
    }

    if (window.gsap && $('envelope-insert-card')) {
      window.gsap.to('#envelope-insert-card', {
        y: STATE.envelopeOpen ? 0 : 16,
        scale: STATE.envelopeOpen ? 1 : 0.95,
        opacity: STATE.envelopeOpen ? 1 : 0.5,
        duration: 0.38,
      });
    }

    STATE.waveBoost += 0.9;
    updateReciprocityUI(
      STATE.envelopeOpen
        ? 'You opened my pink SA envelope! Pick a section from the insert card or drag a scrapbook stamp.'
        : 'Envelope folded shut. Press Space or click “Check out my portfolio!” anytime to reopen it.'
    );
  }
  window.setEnvelopeOpen = setEnvelopeOpen;

  function pulseWaveRibbon() {
    if (!checkRateLimit()) return;
    STATE.waveBoost += 2.4;
    STATE.pointerXNorm = STATE.pointerXNorm > 0.5 ? 0.18 : 0.82;
    updateReciprocityUI('Op-Art Ribbon pulsed! Move your cursor or press [W] to bend the p5.js optical waves.');
  }

  // Draggable & keyboard-toggleable Scrapbook Stamps
  function initScrapbookStamps() {
    const stamps = document.querySelectorAll('.scrap-stamp');
    stamps.forEach((stamp) => {
      let dragging = false;
      let startX = 0, startY = 0, curX = 0, curY = 0;

      stamp.addEventListener('pointerdown', (e) => {
        if (!checkRateLimit()) return;
        dragging = true;
        startX = e.clientX - curX;
        startY = e.clientY - curY;
        stamp.setPointerCapture(e.pointerId);
        if (window.gsap) {
          window.gsap.to(stamp, { scale: CONFIG.agency.stampDragScale, duration: 0.15 });
        }
      });

      stamp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        curX = clamp(e.clientX - startX, -140, 140);
        curY = clamp(e.clientY - startY, -110, 110);
        stamp.style.transform = `translate(${curX}px, ${curY}px) rotate(${Math.round(curX * 0.08)}deg)`;
      });

      stamp.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        stamp.classList.toggle('pinned');
        STATE.counts.story++;
        updateStampCounter();
        updateReciprocityUI(`Scrapbook stamp “${stamp.dataset.stamp}” rearranged on my desk!`);
      });

      // Keyboard accessibility: Enter / Space toggles & nudges stamp
      stamp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!checkRateLimit()) return;
          stamp.classList.toggle('pinned');
          STATE.counts.story++;
          updateStampCounter();
          updateReciprocityUI(`Toggled scrapbook stamp “${stamp.dataset.stamp}”!_`);
        }
      });
    });
  }

  function updateStampCounter() {
    const pinned = document.querySelectorAll('.scrap-stamp.pinned').length;
    STATE.stampsPinned = pinned;
    if ($('stamps-count')) {
      $('stamps-count').textContent = `${pinned} / ${CONFIG.limits.maxStampsPinned} Pinned`;
    }
  }

  function shuffleStamps() {
    if (!checkRateLimit()) return;
    document.querySelectorAll('.scrap-stamp').forEach((stamp, i) => {
      const rx = ((i % 2 === 0 ? 1 : -1) * (10 + ((i * 17) % 28)));
      const ry = ((i % 3 === 0 ? -1 : 1) * (6 + ((i * 11) % 18)));
      const rot = (i % 2 === 0 ? 4 : -5);
      stamp.classList.add('pinned');
      if (window.gsap) {
        window.gsap.to(stamp, { x: rx, y: ry, rotation: rot, duration: 0.35 });
      } else {
        stamp.style.transform = `translate(${rx}px, ${ry}px) rotate(${rot}deg)`;
      }
    });
    STATE.counts.story++;
    updateStampCounter();
    updateReciprocityUI('Rearranged all scrapbook stamps across the hero desk (Agency)!');
  }

  // Portfolio Filter & Reorder (Premise 01: Agency)
  function applyProjectFilter(filterName) {
    if (!checkRateLimit()) return;
    STATE.activeFilter = filterName;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.dataset.filter === filterName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    let visibleCount = 0;
    document.querySelectorAll('.project-card').forEach((card) => {
      const cat = card.dataset.category;
      const show = RULES.filterMatchesCard(filterName, cat);
      card.hidden = !show;
      if (show) {
        visibleCount++;
        if (window.gsap) {
          window.gsap.fromTo(card, { opacity: 0.4, y: 10 }, { opacity: 1, y: 0, duration: 0.28 });
        }
      }
    });

    if (filterName === 'interactive') STATE.counts.interactive++;
    else if (filterName === 'poster') STATE.counts.poster++;
    else if (filterName === 'photo') STATE.counts.photo++;

    updateReciprocityUI(`Filtered portfolio to “${filterName.toUpperCase()}” (${visibleCount} works shown).`);
  }

  function reorderProjects(mode) {
    if (!checkRateLimit()) return;
    const grid = $('projects-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    if (mode === 'reverse') {
      cards.reverse();
    } else {
      cards.sort((a, b) => Number(a.dataset.order || 0) - Number(b.dataset.order || 0));
    }
    cards.forEach((c) => grid.appendChild(c));
    updateReciprocityUI(mode === 'reverse'
      ? 'Reordered project cards: Community Posters & Photography first!'
      : 'Restored default order: NMED 3203 Spatial Resonator first!');
  }

  // 3D Tilt on Project Cards
  function initCardTilt() {
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        const deg = CONFIG.agency.cardTiltDeg;
        card.style.transform = `perspective(700px) rotateY(${(nx * deg).toFixed(2)}deg) rotateX(${(-ny * deg).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Ornate Vintage Red Frame Detail Modal (Figma Projects & Gallery Detail View)
  function openProjectModal(projectId) {
    if (!checkRateLimit()) return;
    const item = PROJECT_DETAILS[projectId];
    if (!item) return;

    STATE.counts[item.category] = (STATE.counts[item.category] || 0) + 1;

    $('modal-tag').textContent = item.tag;
    $('modal-title').textContent = item.title;
    $('modal-desc').textContent = item.desc;
    $('modal-img').src = item.img;
    $('modal-img').alt = item.title;

    const linkEl = $('modal-link');
    linkEl.href = item.link;
    linkEl.textContent = item.linkLabel;
    if (item.link.startsWith('#')) {
      linkEl.onclick = () => closeProjectModal();
      linkEl.removeAttribute('target');
    } else {
      linkEl.onclick = null;
      linkEl.setAttribute('target', '_blank');
    }

    $('project-modal').hidden = false;
    updateReciprocityUI(`Inspecting “${item.title}” inside the vintage ornate red frame.`);
  }

  function closeProjectModal() {
    if ($('project-modal')) $('project-modal').hidden = true;
  }

  // ---------------------------------------------------------------------
  // 3. PREMISE 04 · TEMPORALITY: 35MM KODAK 400 DARKROOM DEVELOPMENT
  // ---------------------------------------------------------------------
  function updateDarkroomUI() {
    const ratio = RULES.developmentRatio(STATE.exposureSec);
    const pct = Math.round(ratio * 100);
    const stage = RULES.darkroomStage(ratio);
    const cssFilter = RULES.filmCssFilter(ratio);

    if ($('darkroom-pct')) $('darkroom-pct').textContent = `${pct}%`;
    if ($('darkroom-bar-fill')) $('darkroom-bar-fill').style.width = `${pct}%`;
    if ($('darkroom-stage-label')) {
      $('darkroom-stage-label').textContent = `🎞 KODAK 400 DARKROOM (${pct}%): ${stage.label}`;
    }

    document.querySelectorAll('.film-photo-img').forEach((img) => {
      img.style.filter = cssFilter;
    });

    const secret = $('darkroom-secret');
    if (secret) {
      if (stage.index === 3) {
        secret.classList.add('unlocked');
        secret.textContent = '🌲 SECRET DARKROOM NOTE UNLOCKED (100% DEVELOPED): “My dream is to travel the world with one backpack and run my own communication studio from a house in the middle of a forest—thank you for staying long enough to let my 35mm film develop!”';
      } else {
        secret.classList.remove('unlocked');
        secret.textContent = `⏳ DARKROOM CHEMICAL BATH (${pct}% Developed): Stay on the site or press [☀ Agitate Bath / D] to develop my 35mm sepia negatives into full Kodak 400 colour and reveal the hidden forest note at 85%.`;
      }
    }
  }

  function agitateDarkroom(boostSeconds) {
    if (!checkRateLimit()) return;
    const add = boostSeconds != null ? boostSeconds : CONFIG.temporality.agitateBoostSec;
    STATE.exposureSec = clamp(STATE.exposureSec + add, 0, CONFIG.temporality.fullDevelopSeconds);
    STATE.counts.photo++;
    updateDarkroomUI();
    updateReciprocityUI();
  }

  function windFilmReel(dir) {
    if (!checkRateLimit()) return;
    const vp = $('film-reel-viewport');
    if (!vp) return;
    vp.scrollBy({ left: dir * CONFIG.agency.filmStepPx, behavior: 'smooth' });
    STATE.counts.photo++;
    agitateDarkroom(2.0);
  }

  // 1-second temporal tick
  setInterval(() => {
    const rate = CONFIG.temporality.passiveRateMul * (STATE.hoveringFilm ? CONFIG.temporality.activeHoverMul : 1.0);
    if (STATE.exposureSec < CONFIG.temporality.fullDevelopSeconds) {
      STATE.exposureSec = clamp(STATE.exposureSec + 0.5 * rate, 0, CONFIG.temporality.fullDevelopSeconds);
      updateDarkroomUI();
    }
  }, 500);

  // ---------------------------------------------------------------------
  // 4. PREMISE 02 · RECIPROCITY: DIALOGUE BAR & RETRO RED CRT TV
  // ---------------------------------------------------------------------
  function selectTVChannel(ch, manual = false) {
    const num = clamp(Number(ch) || 1, 1, 4);
    STATE.tvChannel = num;
    document.querySelectorAll('[data-tv-ch]').forEach((btn) => {
      const on = Number(btn.dataset.tvCh) === num;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    const info = TV_CHANNELS[num] || TV_CHANNELS[1];
    if ($('tv-ch-title')) $('tv-ch-title').textContent = info.name;
    const msgBox = $('tv-message');
    if (msgBox && (manual || !msgBox.dataset.userEdited)) {
      msgBox.value = info.prompt;
    }
  }

  function updateReciprocityUI(customLine) {
    setTimeout(() => {
      const reply = RULES.dialogueReply(STATE);
      if ($('premise-badge')) $('premise-badge').textContent = reply.badge;
      if ($('dialogue-text')) $('dialogue-text').textContent = customLine || reply.line;

      if (CONFIG.reciprocity.autoTuneTV) {
        const interest = RULES.dominantInterest(STATE.counts);
        if (interest !== 'newcomer') {
          const recCh = RULES.recommendedTVChannel(interest);
          selectTVChannel(recCh, false);
        }
      }
    }, CONFIG.reciprocity.responseDelayMs);
  }

  // ---------------------------------------------------------------------
  // 5. IN-APP LIVE CODE EDITOR (</> CODE [E]) FOR LIVE DEMO CHANGES
  // ---------------------------------------------------------------------
  const DEFAULT_CONFIG = JSON.parse(JSON.stringify(CONFIG));
  const DEFAULT_RULES = Object.assign({}, RULES);

  const KNOB_SPECS = [
    { path: 'temporality.fullDevelopSeconds', step: 2, min: 4, max: 120 },
    { path: 'temporality.passiveRateMul', step: 0.25, min: 0.1, max: 5 },
    { path: 'temporality.agitateBoostSec', step: 1, min: 1, max: 28 },
    { path: 'ribbon.waveSpeed', step: 0.005, min: 0.002, max: 0.15 },
    { path: 'ribbon.waveAmplitude', step: 4, min: 0, max: 160 },
    { path: 'ribbon.stripes', step: 2, min: 4, max: 40 },
    { path: 'ribbon.cursorInfluence', step: 0.1, min: 0, max: 2 },
    { path: 'reciprocity.responseDelayMs', step: 50, min: 0, max: 2000 },
    { path: 'limits.actionCooldownMs', step: 200, min: 0, max: 5000 },
    { path: 'agency.cardTiltDeg', step: 1, min: 0, max: 20 },
    { path: 'agency.filmStepPx', step: 25, min: 50, max: 400 },
  ];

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
        updateDarkroomUI();
        updateReciprocityUI(`LIVE CODE EDIT: CONFIG.${path} = ${val}`);
        setCodeStatus(`✓ APPLIED CONFIG.${path} = ${val}`);
      });
    });

    if ($('code-run-btn')) {
      $('code-run-btn').addEventListener('click', applyRulesCode);
    }
    if ($('code-reset-btn')) {
      $('code-reset-btn').addEventListener('click', resetLiveCode);
    }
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
      // Smoke test
      RULES.developmentRatio(STATE.exposureSec);
      RULES.dialogueReply(STATE);
      updateDarkroomUI();
      updateReciprocityUI('✓ LIVE RULES.JS APPLIED — New interaction logic active!');
      setCodeStatus('✓ APPLIED rules.js functions live!');
    } catch (err) {
      Object.assign(RULES, backup);
      setCodeStatus(`✕ ERROR: ${err.message}`);
    }
  }

  function applyLivePreset(name, btn) {
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b === btn));
    if (name === 'slow2x') {
      CONFIG.temporality.passiveRateMul = 0.5;
      CONFIG.temporality.fullDevelopSeconds = 56;
      CONFIG.ribbon.waveSpeed = 0.012;
      CONFIG.reciprocity.responseDelayMs = 500;
      setCodeStatus('✓ PRESET: Response & Film Development Twice as Slow (passiveRateMul=0.5, waveSpeed=0.012)');
    } else if (name === 'cooldown1s') {
      CONFIG.limits.actionCooldownMs = 1000;
      setCodeStatus('✓ PRESET: 1s Action Cooldown Limit Added (CONFIG.limits.actionCooldownMs = 1000)');
    } else if (name === 'instantDevelop') {
      STATE.exposureSec = CONFIG.temporality.fullDevelopSeconds;
      setCodeStatus('✓ PRESET: 100% Developed Kodak 400 Film + Secret Forest Note Unlocked');
    } else if (name === 'wildRibbon') {
      CONFIG.ribbon.waveAmplitude = 120;
      CONFIG.ribbon.stripes = 28;
      CONFIG.ribbon.cursorInfluence = 1.25;
      setCodeStatus('✓ PRESET: High-Amplitude Op-Art Ribbon (amplitude=120, stripes=28)');
    }
    syncCodeKnobs();
    updateDarkroomUI();
    updateReciprocityUI();
  }

  function resetLiveCode() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    Object.keys(fresh).forEach((k) => { CONFIG[k] = fresh[k]; });
    Object.assign(RULES, DEFAULT_RULES);
    STATE.exposureSec = 5.0;
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    syncCodeKnobs();
    updateDarkroomUI();
    updateReciprocityUI('↺ RESET: All CONFIG parameters and RULES restored to defaults.');
    setCodeStatus('↺ RESET — All CONFIG & RULES restored to defaults');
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
  // 6. EVENT WIRING & KEYBOARD ALTERNATIVES
  // ---------------------------------------------------------------------
  function wireEvents() {
    if ($('hero-env-btn')) $('hero-env-btn').addEventListener('click', () => setEnvelopeOpen());
    if ($('top-env-btn')) $('top-env-btn').addEventListener('click', () => setEnvelopeOpen());
    if ($('wave-pulse-btn')) $('wave-pulse-btn').addEventListener('click', pulseWaveRibbon);
    if ($('shuffle-stamps-btn')) $('shuffle-stamps-btn').addEventListener('click', shuffleStamps);
    if ($('portrait-ring')) $('portrait-ring').addEventListener('click', () => setEnvelopeOpen(true));

    // Story lens buttons in About Me
    document.querySelectorAll('[data-lens]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        document.querySelectorAll('[data-lens]').forEach((b) => b.classList.toggle('active', b === btn));
        STATE.counts.story++;
        updateReciprocityUI(btn.dataset.lensMsg);
      });
    });

    // Portfolio filters & reorder
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
    });
    if ($('sort-default-btn')) $('sort-default-btn').addEventListener('click', () => reorderProjects('default'));
    if ($('sort-reverse-btn')) $('sort-reverse-btn').addEventListener('click', () => reorderProjects('reverse'));

    // Project detail modal buttons
    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
    if ($('modal-close-btn')) $('modal-close-btn').addEventListener('click', closeProjectModal);
    if ($('project-modal')) {
      $('project-modal').addEventListener('click', (e) => {
        if (e.target === $('project-modal')) closeProjectModal();
      });
    }

    // Gallery 35mm film strip controls
    if ($('film-prev-btn')) $('film-prev-btn').addEventListener('click', () => windFilmReel(-1));
    if ($('film-next-btn')) $('film-next-btn').addEventListener('click', () => windFilmReel(1));
    if ($('agitate-btn')) $('agitate-btn').addEventListener('click', () => agitateDarkroom());
    if ($('agitate-top-btn')) $('agitate-top-btn').addEventListener('click', () => agitateDarkroom());

    document.querySelectorAll('.film-frame-card').forEach((card) => {
      card.addEventListener('pointerenter', () => { STATE.hoveringFilm = true; });
      card.addEventListener('pointerleave', () => { STATE.hoveringFilm = false; });
      card.addEventListener('click', () => {
        agitateDarkroom(3.5);
        const title = card.dataset.caption || '35mm Kodak 400 Frame';
        updateReciprocityUI(`Developed & inspected 35mm frame: “${title}”`);
      });
    });

    // Retro Red CRT TV channels & form
    document.querySelectorAll('[data-tv-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        selectTVChannel(btn.dataset.tvCh, true);
        updateReciprocityUI(`Tuned Retro Red CRT TV to Channel ${btn.dataset.tvCh}.`);
      });
    });
    if ($('tv-message')) {
      $('tv-message').addEventListener('input', () => {
        $('tv-message').dataset.userEdited = 'true';
      });
    }
    if ($('tv-form')) {
      $('tv-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = ($('tv-name') && $('tv-name').value.trim()) || 'Visitor';
        const mail = ($('tv-mail') && $('tv-mail').value.trim()) || '';
        const msg = ($('tv-message') && $('tv-message').value.trim()) || '';
        const subject = encodeURIComponent(`Portfolio Hello from ${name} (via Retro Red TV)`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
        if ($('tv-feedback')) {
          $('tv-feedback').textContent = `✓ Broadcast ready, ${name}! Opening mail client to altindagsimal@gmail.com…`;
        }
        window.location.href = `mailto:altindagsimal@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    // Code editor buttons
    if ($('code-top-btn')) $('code-top-btn').onclick = () => toggleCodeWin();
    if ($('code-close-btn')) $('code-close-btn').onclick = () => toggleCodeWin(false);

    // Keyboard alternatives for every interaction (Section 7 Build Requirement)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('project-modal') && !$('project-modal').hidden) {
          closeProjectModal();
          return;
        }
        if ($('code-win') && !$('code-win').hidden) {
          toggleCodeWin(false);
          return;
        }
      }
      if (e.target.closest && e.target.closest('input, textarea, select')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'e') {
        e.preventDefault();
        toggleCodeWin();
      } else if (k === 'm') {
        e.preventDefault();
        setEnvelopeOpen();
      } else if (k === 'd') {
        e.preventDefault();
        agitateDarkroom();
      } else if (k === 'w') {
        e.preventDefault();
        pulseWaveRibbon();
      } else if (k === 's') {
        e.preventDefault();
        shuffleStamps();
      } else if (e.key === 'ArrowLeft') {
        windFilmReel(-1);
      } else if (e.key === 'ArrowRight') {
        windFilmReel(1);
      }
    });
  }

  // ---------------------------------------------------------------------
  // STARTUP
  // ---------------------------------------------------------------------
  initHeroRibbon();
  initScrapbookStamps();
  initCardTilt();
  initCodePanel();
  wireEvents();
  updateStampCounter();
  updateDarkroomUI();
  selectTVChannel(CONFIG.agency.defaultTVChannel, false);
  updateReciprocityUI();
})();
