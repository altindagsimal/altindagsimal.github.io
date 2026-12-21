/* =========================================================================
   KAYIP FİLM MAKARASI · IN-CLASS ASSET BASED MICRO-EXPERIMENT · SCRIPT.JS
   -------------------------------------------------------------------------
   Assets: Interactive Media Applications lab., Mert Seven, PhD
     - Montour engraving & outline renderer (gorunum.js, montour.js)
     - Official 3D character recipes (parcalar.js, karakterler.js, sakinler.js):
       char.detective, char.captain, char.traveler, char.catcoat,
       char.librarian, char.clockmaker
   Premises:
     - Premise 04 · Temporality (45s countdown + 1.4s patient listening vs
       -3s rush penalty + startled slowdown)
     - Premise 05 · Possibility (every reel recovered via Dialogue OR Quick
       Lens -> unlocks 3 different animated short-film endings on the 3D screen!)
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const THREE = window.THREE;
  const canvas = $('cinema-canvas');
  if (!canvas || !THREE) return;

  // -----------------------------------------------------------------------
  // 1. LIVE-EDITABLE DESIGN CONSTANTS (SYNCED WITH CODE TAB)
  // -----------------------------------------------------------------------
  const DEFAULT_DESIGN = {
    listenSec: 1.4,
    forgetSec: 2.4,
    totalTimeSec: 45,
    rushPenaltySec: 3.0,
    startleSlowdown: 0.4,
    wander: true,
    showBubbles: true,
  };
  const DESIGN = Object.assign({}, DEFAULT_DESIGN);
  window.DESIGN = DESIGN;

  const CAST = [
    {
      id: 'captain', num: 1, charId: 'char.captain', name: 'Kaptan',
      pos: [-3.4, 0.25],
      readyLine: 'Deniz Makarası burada! Dinlediğin için teşekkürler.',
      rushLine: 'Hey, biraz yavaş! Fenerim sönüyordu!',
    },
    {
      id: 'traveler', num: 2, charId: 'char.traveler', name: 'Gezgin',
      pos: [-1.7, -0.55],
      readyLine: 'Kumsal Makarası senin — iyi yolculuklar filmde başlar!',
      rushLine: 'Bir selam bile vermeden kaptın!',
    },
    {
      id: 'catcoat', num: 3, charId: 'char.catcoat', name: 'Kedili Palto',
      pos: [0.0, -0.85],
      readyLine: 'Melodi Makarası! Kediler bile bu geceyi bekliyor.',
      rushLine: 'Miyav! Kedileri ürküttün Dedektif!',
    },
    {
      id: 'librarian', num: 4, charId: 'char.librarian', name: 'Kütüphaneci',
      pos: [1.7, -0.55],
      readyLine: 'Arşiv Makarası emin ellerde, perdeyi aydınlat!',
      rushLine: 'Kütüphanede bu kadar acele edilmez!',
    },
    {
      id: 'clockmaker', num: 5, charId: 'char.clockmaker', name: 'Saatçi',
      pos: [3.4, 0.25],
      readyLine: 'Final Makarası tam vaktinde! Gösterim başlasın.',
      rushLine: 'Zamanı kaçırıyorsun, biraz durup dinleseydin!',
    },
  ];

  const ENDINGS = {
    dialogue: {
      code: 'FİNAL A · DİYALOG YOLU',
      title: '“Ada Sakinlerinin Gecesi”',
      subtitle: 'Sıcak Belgesel Kurgusu',
      desc: 'Adalıları sabırla dinleyip makaraları sohbetle topladığın için açık hava sineması perdesinde köyün sıcak ışıklarını ve dostluğunu anlatan bir belgesel oynuyor!',
      palette: ['#1D2E38', '#F2C166', '#E4573F', '#FAF5E8'],
    },
    lens: {
      code: 'FİNAL B · HIZLI LENS YOLU',
      title: '“Geceyarısı Kara Filmi”',
      subtitle: 'Gizemli Film Noir Kurgusu',
      desc: 'Beklemeden İpucu Lensiyle hızlıca hareket ettiğin için perdede yağmurlu, yüksek kontrastlı siyah-beyaz bir dedektif kara filmi oynuyor!',
      palette: ['#0B0F14', '#D7DFE6', '#6F7F8E', '#F5F7FA'],
    },
    hybrid: {
      code: 'FİNAL C · KARMA YOL',
      title: '“Yönetmenin Özel Kurgusu”',
      subtitle: 'Altın Saat Nostaljik Kolaj',
      desc: 'Hem bazı adalıları dinleyip hem de kritik anlarda lensini kullandığın için perdede belgesel ve gizemi harmanlayan özel kurgu oynuyor!',
      palette: ['#1D172B', '#E5A93B', '#4BA3C7', '#FAF5E8'],
    },
    timeout: {
      code: 'SÜRE DOLDU · YARIM GÖSTERİM',
      title: '“Eksik Kalan Kareler”',
      subtitle: 'Kısmi Gösterim',
      desc: 'Gösterim saati doldu! Topladığın makaralarla kısa bir ön gösterim başladı — tekrar deneyip 5 makaranın tamamını kurtarabilirsin.',
      palette: ['#231C1B', '#D97B66', '#8E7C74', '#F3ECDC'],
    },
  };

  // -----------------------------------------------------------------------
  // 2. FAST 60FPS 3D MONTOUR DIORAMA (THREE.JS + OFFICIAL IMA LAB PARTS)
  // -----------------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); // gorunum.js scales cleanly on its own — prevents double-DPR lag!
  renderer.shadowMap.enabled = false;

  const parts = createParts(THREE, renderer);
  const look = createLook(THREE, renderer);
  const ST = window.KUTUPHANE.stil;
  const palId = (ST && ST.palette) || 'c';
  const C = look.rolesOf(look.PALS[palId]);
  const CHARS = Object.fromEntries(window.KUTUPHANE.karakterler.map((r) => [r.id, r]));

  const scene = new THREE.Scene();

  // Lighting (Day & Night)
  const hemi = new THREE.HemisphereLight(0xFFF6E6, 0x3A4F63, 1.55);
  const sun = new THREE.DirectionalLight(0xFFF3D6, 1.35);
  sun.position.set(10, 18, 12);
  scene.add(hemi, sun);

  // Wavy Montour sea plane
  function makeWaveTex() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const x = cv.getContext('2d');
    x.fillStyle = C.cool || '#3c6e85'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = C.paper || '#f3ecdc'; x.lineWidth = 6; x.lineCap = 'round';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        x.beginPath();
        x.arc(c * 64 + (r % 2) * 32 + 32, r * 64 + 40, 17, Math.PI * 1.15, Math.PI * 1.85);
        x.stroke();
      }
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(9, 7);
    return t;
  }

  const seaMesh = new THREE.Mesh(
    new THREE.CircleGeometry(18, 48),
    new THREE.MeshToonMaterial({ map: makeWaveTex(), gradientMap: parts.LAMBERT })
  );
  seaMesh.rotation.x = -Math.PI / 2;
  seaMesh.position.y = -0.18;
  seaMesh.layers.set(2);
  scene.add(seaMesh);

  // Circular Montour Polka-Dot Beach / Cinema Plaza Island
  const sandTex = parts.texFrom(parts.patternCanvas('dots', [C.paper, C.warm || '#d8b478']), [7, 7]);
  const plazaMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(5.8, 6.2, 0.36, 40),
    new THREE.MeshToonMaterial({ map: sandTex, gradientMap: parts.LAMBERT })
  );
  plazaMesh.position.y = -0.18;
  plazaMesh.layers.set(1);
  scene.add(plazaMesh);

  // Striped Vintage Lighthouse on Left Pier (IMA Lab signature prop)
  const lhGroup = new THREE.Group();
  lhGroup.position.set(-5.1, 0, -2.5);
  const lhStripeTex = parts.texFrom(parts.patternCanvas('stripe', [C.paper, C.hot || '#e4573f']), [1, 3]);
  const lhTower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.54, 2.7, 16),
    new THREE.MeshToonMaterial({ map: lhStripeTex, gradientMap: parts.LAMBERT })
  );
  lhTower.position.y = 1.35;
  const lhCap = new THREE.Mesh(
    new THREE.ConeGeometry(0.46, 0.55, 16),
    new THREE.MeshToonMaterial({ color: C.ink, gradientMap: parts.LAMBERT })
  );
  lhCap.position.y = 2.95;
  const lhLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.34, 14),
    new THREE.MeshBasicMaterial({ color: 0xFFE39A })
  );
  lhLamp.position.y = 2.62;
  lhLamp.userData.noOutline = true;
  lhGroup.add(lhTower, lhLamp, lhCap);
  scene.add(lhGroup);

  // Red-and-White Striped Beach Umbrella on Right
  const umbGroup = new THREE.Group();
  umbGroup.position.set(4.8, 0, -2.2);
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 1.85, 8),
    new THREE.MeshToonMaterial({ color: C.wood || '#7d5634', gradientMap: parts.LAMBERT })
  );
  pole.position.y = 0.92;
  const canopyTex = parts.texFrom(parts.patternCanvas('stripe', [C.paper, C.hot || '#e4573f']), [6, 1]);
  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(1.15, 0.48, 16),
    new THREE.MeshToonMaterial({ map: canopyTex, gradientMap: parts.LAMBERT })
  );
  canopy.position.y = 1.85;
  umbGroup.add(pole, canopy);
  scene.add(umbGroup);

  // 3D OPEN-AIR CINEMA SCREEN (CENTER-BACK OF PLAZA)
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 0, -3.55);
  const woodMat = new THREE.MeshToonMaterial({ color: C.wood || '#6e4a2e', gradientMap: parts.LAMBERT });
  const inkMat = new THREE.MeshToonMaterial({ color: C.ink || '#171614', gradientMap: parts.LAMBERT });

  [-2.35, 2.35].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.0, 10), woodMat);
    post.position.set(px, 1.5, 0);
    screenGroup.add(post);
  });
  const screenBack = new THREE.Mesh(new THREE.BoxGeometry(4.95, 2.55, 0.16), inkMat);
  screenBack.position.set(0, 1.95, -0.08);
  screenGroup.add(screenBack);

  const screenCv = document.createElement('canvas');
  screenCv.width = 256; screenCv.height = 144;
  const screenCtx = screenCv.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCv);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.generateMipmaps = false;
  screenTex.minFilter = THREE.LinearFilter;

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 2.25),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0, 1.95, 0.03);
  screenMesh.userData.noOutline = true;
  screenGroup.add(screenMesh);
  scene.add(screenGroup);

  // FOREGROUND PLAYER AVATAR: OFFICIAL IMA LAB DETECTIVE + 35MM PROJECTOR
  const detBuilt = parts.build(CHARS['char.detective'], C);
  const detRoot = detBuilt.root;
  detRoot.position.set(0, 0, 3.4);
  detRoot.scale.setScalar(1.38);
  detRoot.rotation.y = Math.PI;
  scene.add(detRoot);

  // Vintage 35mm Film Projector sitting beside the Detective
  const projGroup = new THREE.Group();
  projGroup.position.set(0.85, 0, 3.25);
  const projStand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.22, 0.85, 8), inkMat);
  projStand.position.y = 0.42;
  const projBox = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 0.55), inkMat);
  projBox.position.y = 0.98;
  const goldMat = new THREE.MeshToonMaterial({ color: '#E5A93B', gradientMap: parts.LAMBERT });
  const reelA = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 14), goldMat);
  reelA.rotation.z = Math.PI / 2; reelA.position.set(0, 1.25, 0.14);
  const reelB = reelA.clone(); reelB.position.set(0, 1.25, -0.14);
  projGroup.add(projStand, projBox, reelA, reelB);
  scene.add(projGroup);

  // Dynamic Spotlight Beam Cone pointing from Detective toward Targeted Islander!
  const spotCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.82, 4.2, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xFFE08A, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
  );
  spotCone.userData.noOutline = true;
  spotCone.visible = false;
  scene.add(spotCone);

  // 5 OFFICIAL IMA LAB ISLANDERS STANDING IN AN ARC ON THE PLAZA
  const actors = CAST.map((cfg, idx) => {
    const built = parts.build(CHARS[cfg.charId] || CHARS['char.traveler'], C);
    const root = built.root;
    root.position.set(cfg.pos[0], 0, cfg.pos[1]);
    root.scale.setScalar(1.32);
    scene.add(root);

    // Subtle ground highlight ring under each islander
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.44, 0.58, 24),
      new THREE.MeshBasicMaterial({ color: 0xE5A93B, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    ring.userData.noOutline = true;
    root.add(ring);

    // Invisible click hit-sphere for easy clicking directly on the 3D figurine
    const hit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.75, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.88;
    hit.userData.actorIndex = idx;
    hit.userData.noOutline = true;
    root.add(hit);

    return {
      cfg,
      idx,
      built,
      root,
      ring,
      hit,
      focus: 0,           // 0..1 listening/noticing progress
      collectedBy: null,  // null | 'dialogue' | 'lens'
      startled: false,    // true if rushed/snatched via lens
      yaw: (idx - 2) * 0.4 + Math.PI, // starts looking away/wandering
      wanderPhase: idx * 1.4,
      bubbleText: '',
      bubbleUntil: 0,
    };
  });

  // Patch the whole scene once for Montour cel-shaded engraving + dark outlines!
  look.patchObject(scene);

  // Orthographic camera framing the diorama cleanly (no distortion, crisp outlines!)
  const cam = new THREE.OrthographicCamera(-6, 6, 4, -4, -30, 60);
  function updateCamera() {
    const aspect = Math.max(0.6, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const halfH = aspect < 1.1 ? 5.6 : 4.55;
    cam.left = -halfH * aspect;
    cam.right = halfH * aspect;
    cam.top = halfH;
    cam.bottom = -halfH;
    cam.updateProjectionMatrix();
    cam.position.set(0, 7.6, 11.4);
    cam.lookAt(0, 0.65, -0.35);
  }
  updateCamera();
  window.addEventListener('resize', updateCamera);

  // -----------------------------------------------------------------------
  // 3. STATE, AUDIO & LIVE CINEMA SCREEN DRAWING
  // -----------------------------------------------------------------------
  const STATE = {
    started: false,
    paused: false,
    activeTab: 'play',
    theme: 'day',
    targetIdx: -1,
    timeLeft: DESIGN.totalTimeSec,
    frames: [],          // { actorName, method, dataUrl }
    endingKey: null,
    audioCtx: null,
  };
  window.EXPERIMENT_STATE = STATE;

  const lookState = Object.assign({}, look.DEFAULTS, { time: 'day' });

  function beep(f1, f2, dur = 0.1, type = 'triangle', vol = 0.08) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!STATE.audioCtx) STATE.audioCtx = new AC();
      if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
      const ctx = STATE.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, now);
      osc.frequency.exponentialRampToValueAtTime(f2, now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.02);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + dur + 0.03);
    } catch (_) {}
  }

  function countMethods() {
    const dlg = STATE.frames.filter((f) => f.method === 'dialogue').length;
    const lens = STATE.frames.filter((f) => f.method === 'lens').length;
    const startled = actors.filter((a) => a.startled).length;
    return { dlg, lens, total: STATE.frames.length, startled };
  }

  function drawCinemaScreen(t, ctxTarget, cw, ch, forceEndKey) {
    const ctx = ctxTarget || screenCtx;
    const w = cw || 256;
    const h = ch || 144;
    const sc = w / 512;
    const endKey = forceEndKey !== undefined ? forceEndKey : STATE.endingKey;
    const { total, dlg, lens } = countMethods();

    if (!endKey) {
      ctx.fillStyle = '#141A20';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(243, 236, 220, 0.32)';
      ctx.lineWidth = Math.max(1.5, 3 * sc);
      ctx.strokeRect(16 * sc, 16 * sc, w - 32 * sc, h - 32 * sc);

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, (56 + Math.sin(t * 2.5) * 4) * sc, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#E5A93B';
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(22 * sc)}px Georgia, serif`;
      ctx.fillText('AÇIK HAVA SİNEMASI', w / 2, h * 0.34);

      ctx.fillStyle = '#FAF5E8';
      ctx.font = `bold ${Math.round(34 * sc)}px Menlo, monospace`;
      ctx.fillText(`${total} / 5 MAKARA`, w / 2, h * 0.57);

      ctx.fillStyle = '#9EB0BA';
      ctx.font = `${Math.round(14 * sc)}px sans-serif`;
      ctx.fillText(`★ ${dlg} Diyalog  ·  🔦 ${lens} Lens`, w / 2, h * 0.77);
    } else {
      const end = ENDINGS[endKey] || ENDINGS.hybrid;
      const [bg, c1, c2, paper] = end.palette;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 18; i++) {
        const sx = (i * 71 + t * (endKey === 'lens' ? 90 : 14)) % w;
        const sy = (i * 43 + (endKey === 'lens' ? t * 180 : Math.sin(t + i) * 6)) % h;
        ctx.fillStyle = paper;
        if (endKey === 'lens') ctx.fillRect(sx, sy, Math.max(1, 1.5 * sc), 12 * sc);
        else { ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, 2 * sc), 0, Math.PI * 2); ctx.fill(); }
      }

      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.arc(w * 0.78, h * 0.26, 28 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.moveTo(w * 0.2, h * 0.6);
      ctx.lineTo(w * 0.96, h * (0.28 + Math.sin(t * 1.4) * 0.14));
      ctx.lineTo(w * 0.96, h * (0.58 + Math.sin(t * 1.4) * 0.14));
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#0D1318';
      ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.88, w * 0.44, h * 0.24, 0, Math.PI, 0); ctx.fill();
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = c1;
        ctx.fillRect(w * (0.26 + b * 0.11), h * 0.74, 12 * sc, 14 * sc);
      }

      ctx.fillStyle = 'rgba(0,0,0,0.48)';
      ctx.fillRect(0, h - 56 * sc, w, 56 * sc);
      ctx.fillStyle = paper;
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(20 * sc)}px Georgia, serif`;
      ctx.fillText(end.title, w / 2, h - 30 * sc);
      ctx.fillStyle = c1;
      ctx.font = `${Math.round(12 * sc)}px Menlo, monospace`;
      ctx.fillText(`${end.code} · ${end.subtitle}`, w / 2, h - 10 * sc);
    }

    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    for (let y = 10 * sc; y < h; y += 26 * sc) {
      ctx.fillRect(4 * sc, y, 7 * sc, 11 * sc);
      ctx.fillRect(w - 11 * sc, y, 7 * sc, 11 * sc);
    }
  }

  // -----------------------------------------------------------------------
  // 4. FLOATING PINS, FILM STRIP SNAPSHOTS & CORE GAMEPLAY LOOP
  // -----------------------------------------------------------------------
  const overlay = $('world-overlay');
  const pinEls = actors.map((a) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'actor-pin';
    btn.innerHTML = `<span class="actor-num">${a.cfg.num}</span><span>${a.cfg.name}</span><span class="actor-status"></span>`;
    btn.addEventListener('click', () => {
      if (!STATE.started) startPlay();
      if (STATE.targetIdx === a.idx && a.focus >= 1 && !a.collectedBy) {
        attemptTakeReel(false);
      } else {
        selectActor(a.idx);
      }
    });
    overlay.appendChild(btn);

    const bub = document.createElement('div');
    bub.className = 'speech-bubble';
    bub.hidden = true;
    overlay.appendChild(bub);
    return { btn, status: btn.querySelector('.actor-status'), bub };
  });

  function showBubble(actor, text, durationSec = 2.6) {
    actor.bubbleText = text;
    actor.bubbleUntil = performance.now() + durationSec * 1000;
  }

  function captureActorSnapshot(actor) {
    // Crop the live 3D WebGL canvas right around the actor for an authentic 35mm film strip frame!
    try {
      const p = project(actor.root.position.clone().add(new THREE.Vector3(0, 0.9, 0)));
      const snap = document.createElement('canvas');
      snap.width = 160; snap.height = 100;
      const sctx = snap.getContext('2d');
      const sw = Math.min(canvas.width * 0.28, 280);
      const sh = sw * (100 / 160);
      const sx = Math.max(0, Math.min(canvas.width - sw, p.x - sw / 2));
      const sy = Math.max(0, Math.min(canvas.height - sh, p.y - sh / 2));
      sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, 160, 100);
      return snap.toDataURL('image/jpeg', 0.82);
    } catch (_) {
      return '';
    }
  }

  function renderFilmStrip() {
    const box = $('film-frames');
    if (!box) return;
    $('strip-count').textContent = `${STATE.frames.length}/5`;
    if (STATE.frames.length === 0) {
      box.innerHTML = '<div class="film-empty">1–5 tuşlarıyla veya tıklayarak bir adalıya spot tut; topladığın makaralar burada dizilir.</div>';
      return;
    }
    box.innerHTML = '';
    STATE.frames.forEach((f) => {
      const fig = document.createElement('figure');
      fig.className = 'film-frame-card';
      fig.innerHTML = `
        <img src="${f.dataUrl}" alt="${f.actorName} makarası" style="${f.method === 'lens' ? 'filter:grayscale(85%) contrast(125%);' : ''}">
        <figcaption>
          <span>${f.method === 'dialogue' ? '★' : '🔦'} ${f.actorName}</span>
          <span>${f.method === 'dialogue' ? 'Diyalog' : 'Lens'}</span>
        </figcaption>
      `;
      box.appendChild(fig);
    });
  }

  function selectActor(idx) {
    if (idx < 0 || idx >= actors.length) return;
    STATE.targetIdx = idx;
    const a = actors[idx];
    beep(460 + idx * 55, 580 + idx * 55, 0.06, 'sine', 0.06);
    if (a.collectedBy) {
      $('status-prompt').innerHTML = `<b>${a.cfg.name}</b> makarasını zaten verdi (${a.collectedBy === 'dialogue' ? '★ Diyalog' : '🔦 Lens'}). Başka bir adalı seç!`;
    } else {
      $('status-prompt').innerHTML = `Spot ışığı <b>${a.cfg.name}</b> üzerinde — <b>%100</b> olmasını bekle (★ Diyalog) ya da <b>🔦 Lensle Hızlı Al [F]</b>!`;
    }
    syncTelemetry();
  }

  function attemptTakeReel(forceLens) {
    if (!STATE.started || STATE.endingKey) return;
    if (STATE.targetIdx < 0) {
      $('status-prompt').innerHTML = 'Önce bir adalıya tıkla veya <b>1–5</b> tuşlarından birine bas!';
      return;
    }
    const a = actors[STATE.targetIdx];
    if (a.collectedBy) {
      $('status-prompt').innerHTML = `<b>${a.cfg.name}</b> makarasını zaten aldın — sıradaki adalıya geç!`;
      return;
    }

    const patientSuccess = !forceLens && (a.focus >= 0.99 || DESIGN.listenSec <= 0);
    if (patientSuccess) {
      a.collectedBy = 'dialogue';
      STATE.timeLeft = Math.min(99, STATE.timeLeft + 4);
      showBubble(a, `★ "${a.cfg.readyLine}"`, 3.0);
      beep(523, 784, 0.14, 'triangle', 0.1);
      setTimeout(() => beep(784, 1046, 0.18, 'sine', 0.1), 100);
      $('status-prompt').innerHTML = `<b>★ ${a.cfg.name}</b> sıcak diyalogla makarasını verdi! (+4 sn bonus süre)`;
    } else {
      a.collectedBy = 'lens';
      a.startled = true;
      STATE.timeLeft = Math.max(0, STATE.timeLeft - DESIGN.rushPenaltySec);
      showBubble(a, `😮 "${a.cfg.rushLine}"`, 3.0);
      beep(310, 170, 0.16, 'sawtooth', 0.08);
      $('status-prompt').innerHTML = `<b>🔦 ${a.cfg.name}</b> şaşırdı (😮) — makara Noir karesi olarak alındı (−${DESIGN.rushPenaltySec} sn, kalanlar yavaşladı)!`;
    }

    STATE.frames.unshift({
      actorName: a.cfg.name,
      method: a.collectedBy,
      dataUrl: captureActorSnapshot(a),
    });
    renderFilmStrip();
    syncTelemetry();

    if (STATE.frames.length >= actors.length) {
      setTimeout(() => finishScreening(false), 650);
    }
  }

  function finishScreening(timedOut) {
    if (STATE.endingKey) return;
    const { dlg, lens, total } = countMethods();
    let key = 'hybrid';
    if (timedOut && total < 5) key = 'timeout';
    else if (dlg >= 4) key = 'dialogue';
    else if (lens >= 4) key = 'lens';
    else key = 'hybrid';

    STATE.endingKey = key;
    const end = ENDINGS[key];
    $('end-code-tag').textContent = end.code;
    $('end-eyebrow').textContent = `${end.code} · ${end.subtitle}`;
    $('end-title').textContent = end.title;
    $('end-desc').textContent = end.desc;
    $('end-stats').textContent = `Sonuç: ${total}/5 Makara · ★ ${dlg} Diyalog · 🔦 ${lens} Hızlı Lens · Kalan Süre: ${Math.ceil(STATE.timeLeft)} sn`;
    $('modal-ending').hidden = false;
    beep(523, 1046, 0.25, 'triangle', 0.11);
  }

  function syncTelemetry() {
    const { total, dlg, lens, startled } = countMethods();
    const target = STATE.targetIdx >= 0 ? actors[STATE.targetIdx] : null;
    $('tel-reels').textContent = `${total}/5`;
    $('tel-target').textContent = target ? target.cfg.name : '—';
    $('tel-focus').textContent = target ? `${Math.round(target.focus * 100)}%` : '0%';
    $('tel-time').textContent = `${Math.ceil(STATE.timeLeft)}s`;

    const slowPct = Math.round(DESIGN.startleSlowdown * 100);
    $('loop-rule-text').textContent = `odak ${DESIGN.listenSec} sn (+${slowPct}% / 😮) · acele −${DESIGN.rushPenaltySec} sn`;
    $('loop-state-text').textContent = `odak[${target ? Math.round(target.focus * 100) : 0}%] · 😮[${startled}] · makara ${total}/5`;
    $('code-state-summary').textContent = `makaralar: ${total}/5 · diyalog: ${dlg} · lens: ${lens} · süre: ${Math.ceil(STATE.timeLeft)}s`;
  }

  function isSimPaused() {
    if (!STATE.started || STATE.paused || STATE.endingKey) return true;
    const pauseRead = $('chk-pause-read') && $('chk-pause-read').checked;
    if (pauseRead && STATE.activeTab !== 'play') return true;
    return false;
  }

  function setTab(tab) {
    STATE.activeTab = tab;
    document.querySelectorAll('.mode-tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    $('modal-code').hidden = tab !== 'code';
    $('modal-notes').hidden = tab !== 'notes';
    syncTelemetry();
  }

  function startPlay() {
    STATE.started = true;
    $('modal-intro').hidden = true;
    selectActor(0);
  }

  function restartExperiment() {
    STATE.endingKey = null;
    STATE.timeLeft = DESIGN.totalTimeSec;
    STATE.frames = [];
    STATE.targetIdx = 0;
    STATE.paused = false;
    $('btn-pause').classList.remove('paused');
    $('btn-pause').textContent = '⏸ DURAKLAT';
    $('modal-ending').hidden = true;
    actors.forEach((a, i) => {
      a.focus = 0;
      a.collectedBy = null;
      a.startled = false;
      a.bubbleUntil = 0;
      a.yaw = (i - 2) * 0.4 + Math.PI;
    });
    renderFilmStrip();
    selectActor(0);
    syncTelemetry();
  }

  function setTheme(theme) {
    STATE.theme = theme;
    document.body.setAttribute('data-theme', theme);
    lookState.time = theme;
    hemi.intensity = theme === 'night' ? 0.65 : 1.55;
    sun.intensity = theme === 'night' ? 0.45 : 1.35;
    $('btn-theme').textContent = theme === 'night' ? '☀️ GÜNDÜZ' : '🌙 GECE';
  }

  // -----------------------------------------------------------------------
  // 5. CLICK RAYCASTER ON 3D ISLANDERS + UI & KEYBOARD WIRING
  // -----------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const hitTargets = actors.map((a) => a.hit);

  canvas.addEventListener('click', (e) => {
    if (!STATE.started) return;
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, cam);
    const hits = raycaster.intersectObjects(hitTargets, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.actorIndex;
      if (STATE.targetIdx === idx && actors[idx].focus >= 1 && !actors[idx].collectedBy) {
        attemptTakeReel(false);
      } else {
        selectActor(idx);
      }
    }
  });

  $('btn-start-play').addEventListener('click', startPlay);
  $('btn-restart').addEventListener('click', restartExperiment);
  $('btn-play-again').addEventListener('click', restartExperiment);
  $('btn-close-ending').addEventListener('click', () => { $('modal-ending').hidden = true; });
  $('btn-take-reel').addEventListener('click', () => attemptTakeReel(false));
  $('btn-lens-snatch').addEventListener('click', () => attemptTakeReel(true));
  $('btn-theme').addEventListener('click', () => setTheme(STATE.theme === 'day' ? 'night' : 'day'));

  $('btn-pause').addEventListener('click', () => {
    STATE.paused = !STATE.paused;
    $('btn-pause').classList.toggle('paused', STATE.paused);
    $('btn-pause').textContent = STATE.paused ? '▶ DEVAM' : '⏸ DURAKLAT';
  });

  $('btn-controls-toggle').addEventListener('click', () => {
    const d = $('controls-drawer');
    d.hidden = !d.hidden;
    $('btn-controls-toggle').textContent = d.hidden ? '▸ KONTROLLER' : '▾ KONTROLLER';
  });

  document.querySelectorAll('.mode-tab').forEach((b) => {
    b.addEventListener('click', () => setTab(b.dataset.tab));
  });
  document.querySelectorAll('[data-close-tab]').forEach((b) => {
    b.addEventListener('click', () => setTab('play'));
  });

  // Live CODE tab knobs
  document.querySelectorAll('[data-design]').forEach((inp) => {
    const key = inp.dataset.design;
    inp.addEventListener('input', () => {
      if (inp.type === 'checkbox') DESIGN[key] = inp.checked;
      else if (inp.value !== '' && !Number.isNaN(Number(inp.value))) {
        DESIGN[key] = Number(inp.value);
        if (key === 'totalTimeSec' && STATE.frames.length === 0) STATE.timeLeft = DESIGN.totalTimeSec;
      }
      syncTelemetry();
    });
  });

  $('btn-reset-design').addEventListener('click', () => {
    Object.assign(DESIGN, DEFAULT_DESIGN);
    document.querySelectorAll('[data-design]').forEach((inp) => {
      const key = inp.dataset.design;
      if (inp.type === 'checkbox') inp.checked = DESIGN[key];
      else inp.value = DESIGN[key];
    });
    syncTelemetry();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') { setTab('play'); $('modal-ending').hidden = true; return; }
    if (k >= '1' && k <= '5') {
      if (!STATE.started) startPlay();
      selectActor(Number(k) - 1);
    } else if (k === ' ' && STATE.activeTab === 'play') {
      e.preventDefault();
      if (!STATE.started) startPlay();
      else attemptTakeReel(false);
    } else if (k === 'f' && STATE.activeTab === 'play') {
      e.preventDefault();
      attemptTakeReel(true);
    } else if (k === 'c') {
      setTab(STATE.activeTab === 'code' ? 'play' : 'code');
    } else if (e.shiftKey && k === 'n') {
      setTab(STATE.activeTab === 'notes' ? 'play' : 'notes');
    } else if (!e.shiftKey && k === 'n') {
      setTheme(STATE.theme === 'day' ? 'night' : 'day');
    } else if (k === 'r') {
      restartExperiment();
    }
  });

  // -----------------------------------------------------------------------
  // 6. MAIN 60FPS ANIMATION LOOP
  // -----------------------------------------------------------------------
  function project(v3) {
    const p = v3.clone().project(cam);
    return {
      x: (p.x * 0.5 + 0.5) * canvas.clientWidth,
      y: (-p.y * 0.5 + 0.5) * canvas.clientHeight,
    };
  }

  const endCv = $('ending-canvas');
  const endCtx = endCv ? endCv.getContext('2d') : null;
  let lastScreenUpdate = -999;
  let prevMs = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - prevMs) / 1000);
    prevMs = now;
    const t = now * 0.001;
    const paused = isSimPaused();

    if (!paused) {
      // Countdown screening timer (Temporality!)
      STATE.timeLeft = Math.max(0, STATE.timeLeft - dt);
      if (STATE.timeLeft <= 0 && !STATE.endingKey) {
        finishScreening(true);
      }

      const startledN = actors.filter((a) => a.startled).length;
      const effectiveListenSec = Math.max(0.05, DESIGN.listenSec * (1 + startledN * DESIGN.startleSlowdown));

      actors.forEach((a) => {
        const isTarget = a.idx === STATE.targetIdx;
        if (!a.collectedBy) {
          if (isTarget) {
            a.focus = Math.min(1, a.focus + dt / effectiveListenSec);
          } else {
            a.focus = Math.max(0, a.focus - dt / Math.max(0.2, DESIGN.forgetSec));
          }
        }
        // Smoothly turn islander toward the Detective when focused, or wander gently!
        const towardDet = Math.atan2(detRoot.position.x - a.root.position.x, detRoot.position.z - a.root.position.z);
        const awayYaw = towardDet + Math.PI + (DESIGN.wander ? Math.sin(t * 0.8 + a.wanderPhase) * 0.55 : 0);
        const goalYaw = a.collectedBy ? towardDet : (awayYaw + (towardDet - awayYaw) * a.focus);
        a.yaw += (goalYaw - a.yaw) * Math.min(1, dt * 6);
        a.root.rotation.y = a.yaw;
      });
    }

    // Animate 3D characters & projector reels
    parts.animate(detBuilt, t);
    reelA.rotation.x = t * 2.2;
    reelB.rotation.x = t * 2.2;
    actors.forEach((a, i) => {
      parts.animate(a.built, t + i * 0.9);
      const targeted = a.idx === STATE.targetIdx;
      a.ring.material.opacity = targeted ? 0.72 : (a.collectedBy ? 0.25 : 0.0);
      a.ring.material.color.setHex(a.collectedBy === 'dialogue' ? 0x2D8A68 : (a.collectedBy === 'lens' ? 0x4BA3C7 : 0xE5A93B));
    });

    // Point Detective & Spotlight Cone toward targeted islander
    if (STATE.targetIdx >= 0) {
      const targetPos = actors[STATE.targetIdx].root.position;
      const dx = targetPos.x - detRoot.position.x;
      const dz = targetPos.z - detRoot.position.z;
      detRoot.rotation.y = Math.atan2(dx, dz);

      spotCone.visible = true;
      const midX = (detRoot.position.x + targetPos.x) * 0.5;
      const midZ = (detRoot.position.z + targetPos.z) * 0.5;
      const dist = Math.hypot(dx, dz);
      spotCone.position.set(midX, 0.95, midZ);
      spotCone.scale.set(1, dist / 4.2, 1);
      spotCone.lookAt(targetPos.x, 0.85, targetPos.z);
      spotCone.rotateX(-Math.PI / 2);
    } else {
      spotCone.visible = false;
    }

    // Throttle 3D cinema screen canvas update (~6fps)
    if (now - lastScreenUpdate > 160) {
      lastScreenUpdate = now;
      drawCinemaScreen(t);
      screenTex.needsUpdate = true;
      syncTelemetry();
    }

    // Update floating numbered pins & speech bubbles
    actors.forEach((a, i) => {
      const ui = pinEls[i];
      const p = project(a.root.position.clone().add(new THREE.Vector3(0, 1.95, 0)));
      ui.btn.style.left = `${p.x}px`;
      ui.btn.style.top = `${p.y}px`;
      ui.btn.classList.toggle('targeted', a.idx === STATE.targetIdx);

      if (a.collectedBy === 'dialogue') ui.status.textContent = '★';
      else if (a.collectedBy === 'lens') ui.status.textContent = '🔦 😮';
      else if (a.idx === STATE.targetIdx) ui.status.textContent = a.focus >= 0.99 ? '· hazır!' : `· ${Math.round(a.focus * 100)}%`;
      else ui.status.textContent = '';

      const showBub = DESIGN.showBubbles && now < a.bubbleUntil;
      ui.bub.hidden = !showBub;
      if (showBub) {
        ui.bub.textContent = a.bubbleText;
        ui.bub.style.left = `${p.x}px`;
        ui.bub.style.top = `${p.y - 34}px`;
      }
    });

    // Update final modal short-film screen if open
    if (STATE.endingKey && endCtx && !$('modal-ending').hidden) {
      drawCinemaScreen(t, endCtx, endCv.width, endCv.height, STATE.endingKey);
    }

    // Render 3D Montour diorama at crisp 1.0 DPR (silky 60fps!)
    const bgHex = STATE.theme === 'night' ? '#131B22' : '#F3ECDC';
    look.render(canvas, scene, cam, bgHex, lookState, 1.0);
    requestAnimationFrame(tick);
  }

  syncTelemetry();
  requestAnimationFrame(tick);
})();
