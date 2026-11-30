/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · FIGMA COLLAGE & SCRAPBOOK PORTFOLIO · MAIN.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Coordinates:
     - p5.js Hero Op-Art Wavy Ribbon Canvas (Figma 46-212 centerpiece)
     - GSAP Pink Textured Paper Envelope Modal (Figma 46-217), Washi-Taped
       Collage Notes, Ornate Red Frame Lightbox, & 35mm Gallery Lightbox
     - Temporality: 35mm Kodak 400 Darkroom Film Development
     - Reciprocity: Handwritten Whisper Ribbon & Auto-Tuned Red CRT TV
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);

  const STATE = {
    envelopeOpen: false,
    activeFilter: CONFIG.agency.defaultFilter,
    tvChannel: CONFIG.agency.defaultTVChannel,
    exposureSec: 6.2, // starts ~22% so film grain is visible and develops smoothly
    hoveringFilm: false,
    pointerXNorm: 0.5,
    pointerYNorm: 0.5,
    waveBoost: 0,
    lastActionMs: 0,
    counts: {
      interactive: 0,
      poster: 0,
      photo: 0,
      story: 0,
    },
  };
  window.STUDIO_STATE = STATE;

  const PROJECT_DETAILS = {
    '8mart': {
      title: '8 Mart “Kadınların İlham Veren Hikayeleri”',
      tag: 'Yaşar University · Gender Equality Club',
      category: 'poster',
      img: 'assets/poster-8mart-framed.png',
      desc: 'A film screening poster I designed for my university’s Gender Equality Club.',
      link: '#projects',
      linkLabel: 'Back to Projects',
    },
    'kentkonseyi': {
      title: 'Kent Konseyi Kadın Meclisi İle Buluşuyoruz!',
      tag: 'Yaşar University · Gender Equality Club',
      category: 'poster',
      img: 'assets/poster-kentkonseyi-framed.png',
      desc: 'A meetup poster I created for the Gender Equality Club.',
      link: '#projects',
      linkLabel: 'Back to Projects',
    },
    'yoga': {
      title: 'Toplu Yoga Etkinliği — “Group Yoga Event”',
      tag: 'Social CSS Appreciations Community',
      category: 'poster',
      img: 'assets/poster-yoga-framed.png',
      desc: 'A yoga event poster made for the Social CSS Appreciations Community.',
      link: '#projects',
      linkLabel: 'Back to Projects',
    },
    'eyes': {
      title: 'Emotion-Themed Triple Eye Study',
      tag: 'Photography Class Assignment',
      category: 'photo',
      img: 'assets/photo-eyes-framed.png',
      desc: 'An emotion-themed photograph I took for my photography class.',
      link: '#gallery',
      linkLabel: 'Explore 35mm Gallery',
    },
    'koltuklar': {
      title: 'Cinsiyetsiz Koltuklar Tartışma Atölyesi',
      tag: 'Yaşar University · Gender Equality Club',
      category: 'poster',
      img: 'assets/poster-koltuklar-framed.png',
      desc: 'A discussion workshop poster I designed for the Gender Equality Club.',
      link: '#projects',
      linkLabel: 'Back to Projects',
    },
    'spatial-resonator': {
      title: 'Spatial Resonator (NMED 3203 Assignment 1)',
      tag: 'Interactive Media Applications · Context × Feedback',
      category: 'interactive',
      img: 'assets/spatial-resonator.png',
      desc: 'An interactive 8×8 musical sequencer I built where your browser window size acts as a physical room (pitch and hall echo) and real room light controls tempo and visual feedback layers.',
      link: './premise-remix/index.html',
      linkLabel: 'Open Spatial Resonator (/premise-remix/) ↗',
    },
  };

  const TV_CHANNELS = {
    1: {
      prompt: 'Hi Şimal! I loved exploring your scrapbook portfolio and 35mm photographs.',
    },
    2: {
      prompt: 'Hi Şimal! I tried Spatial Resonator (/premise-remix/) and loved how window size and room light reshape the sound.',
    },
    3: {
      prompt: 'Hi Şimal! I admired your Yaşar University Gender Equality Club posters (8 Mart & Cinsiyetsiz Koltuklar) and would love to connect!',
    },
    4: {
      prompt: 'Hi Şimal! I developed your Kodak 400 35mm film strip in the Gallery—let’s talk analogue photography and travel!',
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
        $('dialogue-text').textContent = `Please wait ${waitSec}s before your next action (Cooldown: ${CONFIG.limits.actionCooldownMs}ms).`;
      }
      return false;
    }
    STATE.lastActionMs = now;
    return true;
  }

  // ---------------------------------------------------------------------
  // 1. p5.js HERO OP-ART WAVY RIBBON CANVAS (Figma 46-212 centerpiece)
  // ---------------------------------------------------------------------
  function initHeroRibbon() {
    const host = $('ribbon-canvas-host');
    if (!host || !window.p5) return;

    new window.p5((p) => {
      p.setup = function () {
        const rect = host.getBoundingClientRect();
        const cnv = p.createCanvas(Math.max(320, rect.width || window.innerWidth), Math.max(460, rect.height || 660));
        if (cnv && typeof cnv.parent === 'function') cnv.parent(host);
      };

      p.windowResized = function () {
        const rect = host.getBoundingClientRect();
        p.resizeCanvas(Math.max(320, rect.width || window.innerWidth), Math.max(460, rect.height || 660));
      };

      p.draw = function () {
        p.clear();
        const w = p.width;
        const h = p.height;
        const stripes = Math.max(6, Math.round(CONFIG.ribbon.stripes));
        const totalW = CONFIG.ribbon.ribbonWidth;
        const stripeW = totalW / stripes;
        const tick = p.frameCount * CONFIG.ribbon.waveSpeed + STATE.waveBoost;
        STATE.waveBoost *= 0.92;

        const centerX = w * 0.49;
        const stepsY = 34;

        p.noStroke();
        for (let s = 0; s < stripes; s++) {
          p.fill(s % 2 === 0 ? '#f5efe8' : '#140c0c');
          p.beginShape();
          for (let i = 0; i <= stepsY; i++) {
            const yNorm = i / stepsY;
            const y = yNorm * h;
            const bend = RULES.ribbonOffsetAt(yNorm, tick, STATE.pointerXNorm);
            const twist = Math.sin(yNorm * Math.PI * 2.2 + tick * 0.75) * 0.42 + 0.82;
            const x = centerX + bend + (s - stripes / 2) * stripeW * twist;
            p.vertex(x, y);
          }
          for (let i = stepsY; i >= 0; i--) {
            const yNorm = i / stepsY;
            const y = yNorm * h;
            const bend = RULES.ribbonOffsetAt(yNorm, tick, STATE.pointerXNorm);
            const twist = Math.sin(yNorm * Math.PI * 2.2 + tick * 0.75) * 0.42 + 0.82;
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
  // 2. PINK TEXTURED PAPER ENVELOPE MENU (Figma Frame 46-217)
  // ---------------------------------------------------------------------
  function setEnvelopeOpen(open) {
    if (!checkRateLimit()) return;
    const modal = $('envelope-modal');
    if (!modal) return;
    STATE.envelopeOpen = typeof open === 'boolean' ? open : modal.hidden;
    modal.hidden = !STATE.envelopeOpen;

    if ($('hero-env-btn')) $('hero-env-btn').setAttribute('aria-expanded', String(STATE.envelopeOpen));
    if ($('top-env-btn')) $('top-env-btn').setAttribute('aria-expanded', String(STATE.envelopeOpen));

    STATE.waveBoost += 0.8;
    if (STATE.envelopeOpen) {
      updateReciprocityUI('You opened my pink paper envelope! Choose About Me, Projects, Gallery, or Contact Me on the card.');
    }
  }
  window.setEnvelopeOpen = setEnvelopeOpen;

  // Movable Washi-Taped Paper Notes (Agency)
  function initScrapbookStamps() {
    document.querySelectorAll('.scrap-stamp').forEach((stamp) => {
      let dragging = false;
      let startX = 0, startY = 0, curX = 0, curY = 0;

      stamp.addEventListener('pointerdown', (e) => {
        if (!checkRateLimit()) return;
        dragging = true;
        startX = e.clientX - curX;
        startY = e.clientY - curY;
        stamp.setPointerCapture(e.pointerId);
      });

      stamp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        curX = clamp(e.clientX - startX, -180, 180);
        curY = clamp(e.clientY - startY, -120, 120);
        stamp.style.transform = `translate(${curX}px, ${curY}px) rotate(${Math.round(curX * 0.06)}deg)`;
      });

      stamp.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        stamp.classList.toggle('pinned');
        STATE.counts.story++;
        updateReciprocityUI(`You moved my taped paper note: “${stamp.dataset.stamp}”.`);
      });

      stamp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          stamp.classList.toggle('pinned');
          STATE.counts.story++;
          updateReciprocityUI(`Pinned note: “${stamp.dataset.stamp}”.`);
        }
      });
    });
  }

  // ---------------------------------------------------------------------
  // 3. PROJECTS FILTER, REORDER & ORNATE VINTAGE RED FRAME MODAL
  // ---------------------------------------------------------------------
  function applyProjectFilter(filterName) {
    if (!checkRateLimit()) return;
    STATE.activeFilter = filterName;
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.dataset.filter === filterName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('.project-card').forEach((card) => {
      const cat = card.dataset.category;
      const show = RULES.filterMatchesCard(filterName, cat);
      card.hidden = !show;
      if (show && window.gsap) {
        window.gsap.fromTo(card, { opacity: 0.4, y: 12 }, { opacity: 1, y: 0, duration: 0.3 });
      }
    });

    if (filterName === 'interactive') STATE.counts.interactive++;
    else if (filterName === 'poster') STATE.counts.poster++;
    else if (filterName === 'photo') STATE.counts.photo++;

    updateReciprocityUI();
  }

  function flipProjectsOrder() {
    if (!checkRateLimit()) return;
    const grid = $('projects-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    cards.reverse();
    cards.forEach((c) => grid.appendChild(c));
    updateReciprocityUI('Rearranged the collage posters on the pink wall!');
  }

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
    updateReciprocityUI(`Admiring “${item.title}” inside the vintage ornate red frame.`);
  }

  function closeProjectModal() {
    if ($('project-modal')) $('project-modal').hidden = true;
  }

  // ---------------------------------------------------------------------
  // 4. GALLERY 35MM KODAK 400 DARKROOM & ENLARGED PHOTO LIGHTBOX
  // ---------------------------------------------------------------------
  function updateDarkroomUI() {
    const ratio = RULES.developmentRatio(STATE.exposureSec);
    const pct = Math.round(ratio * 100);
    const cssFilter = RULES.filmCssFilter(ratio);

    if ($('darkroom-pct')) $('darkroom-pct').textContent = `${pct}%`;
    if ($('darkroom-bar-fill')) $('darkroom-bar-fill').style.width = `${pct}%`;

    if ($('darkroom-stage-label')) {
      if (pct >= 85) {
        $('darkroom-stage-label').innerHTML = `<strong>Kodak 400 Darkroom (${pct}% · Fully Developed!):</strong> All 6 analogue frames are in full colour.`;
      } else {
        $('darkroom-stage-label').innerHTML = `<strong>Kodak 400 Darkroom (${pct}% Developed):</strong> My 35mm frames develop into full colour as you spend time here.`;
      }
    }

    document.querySelectorAll('.film-photo-img').forEach((img) => {
      img.style.filter = cssFilter;
    });

    const secret = $('darkroom-secret');
    if (secret && pct >= 85) {
      secret.innerHTML = '✦ <strong>Secret Darkroom Note Unlocked:</strong> “Travelling with one backpack and capturing people on 35mm Kodak 400 film is what inspires my dream of a forest-house studio!”';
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

  function openGalleryLightbox(idx, caption) {
    if (!checkRateLimit()) return;
    STATE.counts.photo++;
    agitateDarkroom(4.0);
    const modal = $('gallery-modal');
    if (!modal) return;
    $('gallery-modal-img').src = `assets/film-${idx}-large.png`;
    $('gallery-modal-caption').textContent = caption || `Kodak 400 · 35mm Analogue Photograph #${idx}`;
    modal.hidden = false;
    updateReciprocityUI(`Inspecting enlarged 35mm Kodak 400 print #${idx}.`);
  }

  function closeGalleryLightbox() {
    if ($('gallery-modal')) $('gallery-modal').hidden = true;
  }

  setInterval(() => {
    const rate = CONFIG.temporality.passiveRateMul * (STATE.hoveringFilm ? CONFIG.temporality.activeHoverMul : 1.0);
    if (STATE.exposureSec < CONFIG.temporality.fullDevelopSeconds) {
      STATE.exposureSec = clamp(STATE.exposureSec + 0.5 * rate, 0, CONFIG.temporality.fullDevelopSeconds);
      updateDarkroomUI();
    }
  }, 500);

  // ---------------------------------------------------------------------
  // 5. RECIPROCITY: WHISPER RIBBON & RETRO RED PORTABLE TV
  // ---------------------------------------------------------------------
  function selectTVChannel(ch, manual = false) {
    const num = clamp(Number(ch) || 1, 1, 4);
    STATE.tvChannel = num;
    document.querySelectorAll('[data-tv-ch]').forEach((btn) => {
      const on = Number(btn.dataset.tvCh) === num;
      btn.classList.toggle('active', on);
    });
    const info = TV_CHANNELS[num] || TV_CHANNELS[1];
    const msgBox = $('tv-message');
    if (msgBox && (manual || !msgBox.dataset.userEdited)) {
      msgBox.value = info.prompt;
    }
  }

  function updateReciprocityUI(customLine) {
    setTimeout(() => {
      const reply = RULES.dialogueReply(STATE);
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
        updateDarkroomUI();
        updateReciprocityUI(`Updated CONFIG.${path} = ${val}`);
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
      RULES.developmentRatio(STATE.exposureSec);
      RULES.dialogueReply(STATE);
      updateDarkroomUI();
      updateReciprocityUI('✓ Applied live rules.js changes!');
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
      CONFIG.temporality.fullDevelopSeconds = 56;
      CONFIG.ribbon.waveSpeed = 0.012;
      setCodeStatus('✓ Preset: 2× Slower Response & Film Development');
    } else if (name === 'cooldown1s') {
      CONFIG.limits.actionCooldownMs = 1000;
      setCodeStatus('✓ Preset: 1s Action Cooldown Limit Added');
    } else if (name === 'instantDevelop') {
      STATE.exposureSec = CONFIG.temporality.fullDevelopSeconds;
      setCodeStatus('✓ Preset: 100% Developed Kodak 400 Film');
    } else if (name === 'wildRibbon') {
      CONFIG.ribbon.waveAmplitude = 120;
      CONFIG.ribbon.stripes = 28;
      CONFIG.ribbon.cursorInfluence = 1.2;
      setCodeStatus('✓ Preset: 2× Op-Art Wave Amplitude');
    }
    syncCodeKnobs();
    updateDarkroomUI();
    updateReciprocityUI();
  }

  function resetLiveCode() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    Object.keys(fresh).forEach((k) => { CONFIG[k] = fresh[k]; });
    Object.assign(RULES, DEFAULT_RULES);
    STATE.exposureSec = 6.2;
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    syncCodeKnobs();
    updateDarkroomUI();
    updateReciprocityUI('Restored all scrapbook rules to default.');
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
  // 7. WIRE ALL EVENTS & KEYBOARD SHORTCUTS
  // ---------------------------------------------------------------------
  function wireEvents() {
    if ($('hero-env-btn')) $('hero-env-btn').addEventListener('click', () => setEnvelopeOpen(true));
    if ($('top-env-btn')) $('top-env-btn').addEventListener('click', () => setEnvelopeOpen());
    if ($('portrait-ring')) $('portrait-ring').addEventListener('click', () => setEnvelopeOpen(true));
    if ($('env-sa-close-btn')) $('env-sa-close-btn').addEventListener('click', () => setEnvelopeOpen(false));
    if ($('envelope-modal')) {
      $('envelope-modal').addEventListener('click', (e) => {
        if (e.target === $('envelope-modal')) setEnvelopeOpen(false);
      });
    }
    document.querySelectorAll('[data-env-nav]').forEach((a) => {
      a.addEventListener('click', () => setEnvelopeOpen(false));
    });

    // Story bookmark tabs in About Me
    document.querySelectorAll('[data-lens]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        document.querySelectorAll('[data-lens]').forEach((b) => b.classList.toggle('active', b === btn));
        STATE.counts.story++;
        updateReciprocityUI(btn.dataset.lensMsg);
      });
    });

    // Projects filter & reorder
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyProjectFilter(btn.dataset.filter));
    });
    if ($('sort-reverse-btn')) $('sort-reverse-btn').addEventListener('click', flipProjectsOrder);

    // Project cards opening Ornate Red Frame Detail View
    document.querySelectorAll('[data-open-project]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openProjectModal(el.dataset.openProject);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('a')) return;
          e.preventDefault();
          openProjectModal(el.dataset.openProject);
        }
      });
    });

    if ($('modal-close-btn')) $('modal-close-btn').addEventListener('click', closeProjectModal);
    if ($('project-modal')) {
      $('project-modal').addEventListener('click', (e) => {
        if (e.target === $('project-modal')) closeProjectModal();
      });
    }

    // Gallery 35mm film photos, Kodak 400 roll, & hanging Zenit camera
    if ($('agitate-btn')) $('agitate-btn').addEventListener('click', () => agitateDarkroom());
    if ($('agitate-top-btn')) $('agitate-top-btn').addEventListener('click', () => agitateDarkroom());
    if ($('kodak-roll-btn')) {
      $('kodak-roll-btn').addEventListener('click', () => {
        agitateDarkroom(6.0);
        updateReciprocityUI('Rolled the Kodak 400 canister — developing the 35mm film strip faster!');
      });
    }
    if ($('hanging-camera-btn')) {
      $('hanging-camera-btn').addEventListener('click', () => {
        agitateDarkroom(5.0);
        if (window.gsap) {
          window.gsap.fromTo('#hanging-camera-btn', { rotation: -12 }, { rotation: 0, duration: 0.6 });
        }
        updateReciprocityUI('Clicked my hanging Zenit SLR camera — 35mm film exposure boosted!');
      });
    }

    document.querySelectorAll('[data-gallery-idx]').forEach((card) => {
      card.addEventListener('pointerenter', () => { STATE.hoveringFilm = true; });
      card.addEventListener('pointerleave', () => { STATE.hoveringFilm = false; });
      card.addEventListener('click', () => {
        openGalleryLightbox(card.dataset.galleryIdx, card.dataset.caption);
      });
    });

    if ($('gallery-close-btn')) $('gallery-close-btn').addEventListener('click', closeGalleryLightbox);
    if ($('gallery-modal')) {
      $('gallery-modal').addEventListener('click', (e) => {
        if (e.target === $('gallery-modal')) closeGalleryLightbox();
      });
    }

    // Retro Red TV topic tabs & form
    document.querySelectorAll('[data-tv-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!checkRateLimit()) return;
        selectTVChannel(btn.dataset.tvCh, true);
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
        const name = ($('tv-name') && $('tv-name').value.trim()) || 'Friend';
        const mail = ($('tv-mail') && $('tv-mail').value.trim()) || '';
        const msg = ($('tv-message') && $('tv-message').value.trim()) || '';
        const subject = encodeURIComponent(`Hello from ${name} (via Şimal's Portfolio TV)`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
        if ($('tv-feedback')) {
          $('tv-feedback').textContent = `✦ Thank you, ${name}! Opening your email app to send to altindagsimal@gmail.com…`;
        }
        window.location.href = `mailto:altindagsimal@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    if ($('code-top-btn')) $('code-top-btn').onclick = () => toggleCodeWin();
    if ($('code-close-btn')) $('code-close-btn').onclick = () => toggleCodeWin(false);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('envelope-modal') && !$('envelope-modal').hidden) { setEnvelopeOpen(false); return; }
        if ($('project-modal') && !$('project-modal').hidden) { closeProjectModal(); return; }
        if ($('gallery-modal') && !$('gallery-modal').hidden) { closeGalleryLightbox(); return; }
        if ($('code-win') && !$('code-win').hidden) { toggleCodeWin(false); return; }
      }
      if (e.target.closest && e.target.closest('input, textarea, select')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'e') { e.preventDefault(); toggleCodeWin(); }
      else if (k === 'm') { e.preventDefault(); setEnvelopeOpen(); }
      else if (k === 'd') { e.preventDefault(); agitateDarkroom(); }
    });
  }

  initHeroRibbon();
  initScrapbookStamps();
  initCodePanel();
  wireEvents();
  updateDarkroomUI();
  selectTVChannel(CONFIG.agency.defaultTVChannel, false);
  updateReciprocityUI();
})();
