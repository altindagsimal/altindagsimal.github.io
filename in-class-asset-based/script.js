/* =========================================================================
   KAYIP FİLM MAKARASI · 3D YAZLIK BAHÇE SİNEMASI DIORAMA · SCRIPT.JS
   -------------------------------------------------------------------------
   Original 3D Pine-Forest Turkish Open-Air Summer Cinema Courtyard:
     - Terraced stone & terracotta checkerboard courtyard (NO beach/lighthouse!)
     - Surrounding engraved Montour cypress & pine forest grove
     - Overhead wooden poles with glowing festoon string-light bulbs
     - Ornate crimson-curtain Open-Air Cinema Marquee + live 3D CanvasTexture
     - Striped vintage Ticket & Popcorn Booth (GİŞE) + wooden cinema benches
     - 6 Official IMA Lab Characters: char.detective (Projection Booth) +
       char.captain, char.traveler, char.catcoat, char.librarian, char.clockmaker
   Assets: Interactive Media Applications lab., Mert Seven, PhD
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const THREE = window.THREE;
  const canvas = $('cinema-canvas');
  if (!canvas || !THREE) return;

  // -----------------------------------------------------------------------
  // 1. LIVE-EDITABLE DESIGN CONSTANTS (SYNCED WITH KOD TAB)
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

  // Characters spread naturally around the terraced Yazlık Sinema courtyard!
  const CAST = [
    {
      id: 'captain', num: 1, charId: 'char.captain', name: 'Kaptan',
      pos: [-3.5, -0.4],
      readyLine: 'Deniz Makarası çamların altında! Dinlediğin için sağ ol.',
      rushLine: 'Hey, biraz yavaş! Fenerim sönüyordu!',
    },
    {
      id: 'traveler', num: 2, charId: 'char.traveler', name: 'Gezgin',
      pos: [-1.7, 0.8],
      readyLine: 'Yolculuk Makarası senin — en güzel seyahat perdede başlar!',
      rushLine: 'Bir selam bile vermeden kaptın!',
    },
    {
      id: 'catcoat', num: 3, charId: 'char.catcoat', name: 'Kedili Palto',
      pos: [0.2, -0.7],
      readyLine: 'Melodi Makarası! Kediler bile yazlık sinemayı bekliyor.',
      rushLine: 'Miyav! Kedileri ürküttün Dedektif!',
    },
    {
      id: 'librarian', num: 4, charId: 'char.librarian', name: 'Kütüphaneci',
      pos: [2.2, 0.6],
      readyLine: 'Arşiv Makarası emin ellerde, projektörü ateşle!',
      rushLine: 'Gişe önünde bu kadar acele edilmez!',
    },
    {
      id: 'clockmaker', num: 5, charId: 'char.clockmaker', name: 'Saatçi',
      pos: [3.6, -1.1],
      readyLine: 'Final Makarası tam vaktinde! Gösterim başlasın.',
      rushLine: 'Zamanı kaçırıyorsun, biraz durup dinleseydin!',
    },
  ];

  const ENDINGS = {
    dialogue: {
      code: 'FİNAL A · DİYALOG YOLU',
      title: '“Yazlık Sinema Gecesi”',
      subtitle: 'Sıcak Mahalle Belgeseli',
      desc: 'Bahçedeki konukları sabırla dinleyip makaraları sohbetle topladığın için perdede sarı ampuller, çam kokusu ve dostluk temalı sıcak bir belgesel oynuyor!',
      palette: ['#18242E', '#EBB854', '#D94E3B', '#F6ECD9'],
    },
    lens: {
      code: 'FİNAL B · HIZLI LENS YOLU',
      title: '“Geceyarısı Kara Filmi”',
      subtitle: 'Gizemli Film Noir Kurgusu',
      desc: 'Beklemeden İpucu Lensiyle hızlıca hareket ettiğin için perdede yağmurlu, yüksek kontrastlı siyah-beyaz bir dedektif kara filmi oynuyor!',
      palette: ['#090D12', '#DCE3EA', '#6E7F8F', '#F5F7FA'],
    },
    hybrid: {
      code: 'FİNAL C · KARMA YOL',
      title: '“Yönetmenin Özel Kurgusu”',
      subtitle: 'Altın Saat Nostaljik Kolaj',
      desc: 'Hem bazı konukları dinleyip hem kritik anlarda lensini kullandığın için perdede belgesel ve gizemi harmanlayan özel kurgu oynuyor!',
      palette: ['#1A1528', '#EBB854', '#3CA2A2', '#F6ECD9'],
    },
    timeout: {
      code: 'SÜRE DOLDU · YARIM GÖSTERİM',
      title: '“Eksik Kalan Kareler”',
      subtitle: 'Kısmi Ön Gösterim',
      desc: 'Gösterim saati doldu! Topladığın makaralarla kısa bir ön gösterim başladı — tekrar deneyip 5 makaranın tamamını kurtarabilirsin.',
      palette: ['#221A18', '#D97B66', '#8E7C74', '#F6ECD9'],
    },
  };

  // -----------------------------------------------------------------------
  // 2. FAST 60FPS 3D PINE-FOREST YAZLIK SİNEMA COURTYARD (MONTOUR ENGINE)
  // -----------------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); // gorunum.js manages DPR cleanly — locked 60fps!
  renderer.shadowMap.enabled = false;

  const parts = createParts(THREE, renderer);
  const look = createLook(THREE, renderer);
  const ST = window.KUTUPHANE.stil;
  const palId = (ST && ST.palette) || 'c';
  const C = look.rolesOf(look.PALS[palId]);
  const CHARS = Object.fromEntries(window.KUTUPHANE.karakterler.map((r) => [r.id, r]));

  const scene = new THREE.Scene();

  // Lighting (Default = Cozy Twilight Yazlık Sinema Night!)
  const hemi = new THREE.HemisphereLight(0xFFDDA8, 0x1A2B36, 0.95);
  const sun = new THREE.DirectionalLight(0xFFE8BE, 0.72);
  sun.position.set(11, 16, 10);
  scene.add(hemi, sun);

  const warmGardenGlow = new THREE.PointLight(0xFFCA72, 2.4, 18);
  warmGardenGlow.position.set(0, 4.2, 0.2);
  scene.add(warmGardenGlow);

  // Outer Forest Ground Plane (Lush Montour Dark Green Pine Lawn — NO OCEAN!)
  const grassTex = parts.texFrom(parts.patternCanvas('diag', [C.green || '#386641', C.ink || '#192228']), [14, 14]);
  const groundMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshToonMaterial({ map: grassTex, gradientMap: parts.LAMBERT })
  );
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.22;
  groundMesh.layers.set(2);
  scene.add(groundMesh);

  // Rectangular Stepped Terracotta & Cream Checkerboard Cinema Courtyard!
  const tileTex = parts.texFrom(parts.patternCanvas('blocks', [C.paper || '#f4ead8', C.warm || '#d8a66c', C.hot || '#c85a43', C.paper || '#f4ead8']), [5, 4]);
  const courtyardBase = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.26, 9.2),
    new THREE.MeshToonMaterial({ map: tileTex, gradientMap: parts.LAMBERT })
  );
  courtyardBase.position.set(0, -0.13, 0.2);
  courtyardBase.layers.set(1);
  scene.add(courtyardBase);

  // Low Vintage Stone Garden Walls bordering the courtyard
  const wallMat = new THREE.MeshToonMaterial({ color: C.paper || '#ede2cf', gradientMap: parts.LAMBERT });
  const woodMat = new THREE.MeshToonMaterial({ color: C.wood || '#6e472b', gradientMap: parts.LAMBERT });
  const inkMat = new THREE.MeshToonMaterial({ color: C.ink || '#181c20', gradientMap: parts.LAMBERT });
  const crimsonMat = new THREE.MeshToonMaterial({ color: C.hot || '#d4473a', gradientMap: parts.LAMBERT });
  const goldMat = new THREE.MeshToonMaterial({ color: '#EBB854', gradientMap: parts.LAMBERT });

  // Left & Right Low Garden Walls
  [-5.7, 5.7].forEach((wx) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.62, 9.2), wallMat);
    wall.position.set(wx, 0.31, 0.2);
    scene.add(wall);
  });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.68, 0.85, 0.3), wallMat);
  backWall.position.set(0, 0.42, -4.4);
  scene.add(backWall);

  // Surrounding Montour Cypress & Pine Forest Grove (16 Trees Framing the Garden!)
  const pineTexA = parts.texFrom(parts.patternCanvas('diag', [C.green || '#2f6a4f', C.ink || '#152026']), [3, 2]);
  const pineTexB = parts.texFrom(parts.patternCanvas('fur', [C.green || '#3c7a57', C.paper || '#f3ecdc']), [2, 2]);
  const treeCoords = [
    [-7.1, -4.8, 2.7, true], [-5.2, -5.6, 2.3, false], [-3.1, -5.8, 2.9, true], [3.3, -5.8, 2.6, true],
    [5.4, -5.5, 2.9, false], [7.2, -4.6, 2.5, true], [-7.2, -2.0, 2.4, true], [-7.4, 0.8, 2.8, false],
    [-7.0, 3.4, 2.2, true], [7.2, -1.8, 2.8, true], [7.4, 1.2, 2.3, false], [6.9, 3.6, 2.6, true],
    [-6.6, -3.5, 2.1, false], [6.7, -3.3, 2.2, false], [-4.8, -5.9, 2.5, true], [4.9, -5.9, 2.4, true],
  ];
  treeCoords.forEach(([tx, tz, th, isCypress], ti) => {
    const tg = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.7, 7), woodMat);
    trunk.position.y = 0.35;
    const crown = isCypress
      ? new THREE.Mesh(new THREE.ConeGeometry(th * 0.23, th, 12), new THREE.MeshToonMaterial({ map: ti % 2 ? pineTexA : pineTexB, gradientMap: parts.LAMBERT }))
      : new THREE.Mesh(new THREE.SphereGeometry(th * 0.34, 12, 10), new THREE.MeshToonMaterial({ map: pineTexA, gradientMap: parts.LAMBERT }));
    crown.position.y = isCypress ? (0.55 + th * 0.5) : (0.65 + th * 0.3);
    tg.add(trunk, crown);
    tg.position.set(tx, -0.2, tz);
    scene.add(tg);
  });

  // 4 Wooden Garden Poles + Overhead Glowing Festoon String Lights (Sarı Ampuller!)
  const bulbMeshes = [];
  const polePts = [[-5.3, -3.8], [5.3, -3.8], [-5.3, 3.9], [5.3, 3.9]];
  polePts.forEach(([px, pz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.7, 8), woodMat);
    p.position.set(px, 1.85, pz);
    scene.add(p);
  });

  function addStringLights(a, b, count) {
    const pts = [];
    for (let i = 0; i <= count; i++) {
      const u = i / count;
      const x = a[0] + (b[0] - a[0]) * u;
      const z = a[1] + (b[1] - a[1]) * u;
      const sag = Math.sin(u * Math.PI) * 0.55;
      const y = 3.55 - sag;
      pts.push(new THREE.Vector3(x, y, z));
      if (i > 0 && i < count) {
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xFFE28A })
        );
        bulb.position.set(x, y - 0.11, z);
        bulb.userData.noOutline = true;
        scene.add(bulb);
        bulbMeshes.push(bulb);
      }
    }
    const wire = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0x26211E })
    );
    wire.userData.noOutline = true;
    scene.add(wire);
  }
  addStringLights([-5.3, -3.8], [5.3, 3.9], 9);
  addStringLights([5.3, -3.8], [-5.3, 3.9], 9);
  addStringLights([-5.3, 0.1], [5.3, 0.1], 7);

  // VINTAGE OPEN-AIR CINEMA MARQUEE STAGE & CURTAINS (BACK CENTER)
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, 0, -3.7);
  const dais = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.32, 1.5), woodMat);
  dais.position.set(0, 0.16, 0.25);
  stageGroup.add(dais);

  // Crimson velvet side curtains framing the screen!
  [-2.68, 2.68].forEach((cx) => {
    const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.75, 0.24), crimsonMat);
    curtain.position.set(cx, 1.72, 0.02);
    stageGroup.add(curtain);
  });
  const topArch = new THREE.Mesh(new THREE.BoxGeometry(5.85, 0.42, 0.28), crimsonMat);
  topArch.position.set(0, 3.22, 0.04);
  stageGroup.add(topArch);

  // Marquee gold bulbs across the top arch
  for (let i = -4; i <= 4; i++) {
    const mb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), new THREE.MeshBasicMaterial({ color: 0xFFE599 }));
    mb.position.set(i * 0.62, 3.22, 0.2);
    mb.userData.noOutline = true;
    stageGroup.add(mb);
  }

  const screenBack = new THREE.Mesh(new THREE.BoxGeometry(4.95, 2.68, 0.16), inkMat);
  screenBack.position.set(0, 1.72, -0.06);
  stageGroup.add(screenBack);

  const screenCv = document.createElement('canvas');
  screenCv.width = 256; screenCv.height = 144;
  const screenCtx = screenCv.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCv);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.generateMipmaps = false;
  screenTex.minFilter = THREE.LinearFilter;

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.65, 2.38),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screenMesh.position.set(0, 1.72, 0.04);
  screenMesh.userData.noOutline = true;
  stageGroup.add(screenMesh);
  scene.add(stageGroup);

  // VINTAGE TICKET & POPCORN BOOTH ("GİŞE") ON RIGHT EDGE
  const boothGroup = new THREE.Group();
  boothGroup.position.set(4.55, 0, 2.45);
  boothGroup.rotation.y = -0.55;
  const boothBase = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.75, 1.25), woodMat);
  boothBase.position.y = 0.87;
  const boothWindow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.72), new THREE.MeshBasicMaterial({ color: 0xFFE09E }));
  boothWindow.position.set(0, 1.15, 0.64);
  boothWindow.userData.noOutline = true;
  const awningTex = parts.texFrom(parts.patternCanvas('stripe', [C.hot || '#d4473a', C.paper || '#f6ecd9']), [5, 1]);
  const boothRoof = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.55, 4), new THREE.MeshToonMaterial({ map: awningTex, gradientMap: parts.LAMBERT }));
  boothRoof.rotation.y = Math.PI / 4;
  boothRoof.position.y = 2.02;
  boothGroup.add(boothBase, boothWindow, boothRoof);
  scene.add(boothGroup);

  // VINTAGE WOODEN GARDEN BENCHES (3 Rows!)
  [[-2.5, -1.65], [2.4, -1.65], [-2.5, 1.85]].forEach(([bx, bz]) => {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 0.45), woodMat);
    seat.position.y = 0.34;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.32, 0.09), woodMat);
    back.position.set(0, 0.55, 0.19);
    bench.add(seat, back);
    bench.position.set(bx, 0, bz);
    scene.add(bench);
  });

  // STACKED FILM REEL CRATES ON LEFT EDGE
  const crateGroup = new THREE.Group();
  crateGroup.position.set(-4.5, 0, 2.3);
  const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.65, 0.85), woodMat);
  crate1.position.y = 0.32;
  const tin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 16), goldMat);
  tin1.position.set(0, 0.72, 0);
  const tin2 = tin1.clone(); tin2.position.set(0.08, 0.84, -0.05);
  crateGroup.add(crate1, tin1, tin2);
  scene.add(crateGroup);

  // FOREGROUND PROJECTION BOOTH DESK + OFFICIAL `char.detective` + 35MM PROJECTOR
  const detBuilt = parts.build(CHARS['char.detective'], C);
  const detRoot = detBuilt.root;
  detRoot.position.set(-0.35, 0, 3.65);
  detRoot.scale.setScalar(1.36);
  detRoot.rotation.y = Math.PI;
  scene.add(detRoot);

  const projGroup = new THREE.Group();
  projGroup.position.set(0.65, 0, 3.45);
  const projTable = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.82, 0.68), woodMat);
  projTable.position.y = 0.41;
  const projBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.56), inkMat);
  projBody.position.y = 0.98;
  const reelA = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 14), goldMat);
  reelA.rotation.z = Math.PI / 2; reelA.position.set(0, 1.25, 0.14);
  const reelB = reelA.clone(); reelB.position.set(0, 1.25, -0.14);
  projGroup.add(projTable, projBody, reelA, reelB);
  scene.add(projGroup);

  // Dynamic Spotlight Cone aiming from Projection Booth to Selected Guest!
  const spotCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.78, 4.2, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xFFE296, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
  );
  spotCone.userData.noOutline = true;
  spotCone.visible = false;
  scene.add(spotCone);

  // 5 OFFICIAL IMA LAB CHARACTERS AROUND THE GARDEN COURTYARD
  const actors = CAST.map((cfg, idx) => {
    const built = parts.build(CHARS[cfg.charId] || CHARS['char.traveler'], C);
    const root = built.root;
    root.position.set(cfg.pos[0], 0, cfg.pos[1]);
    root.scale.setScalar(1.3);
    scene.add(root);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.6, 24),
      new THREE.MeshBasicMaterial({ color: 0xEBB854, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    ring.userData.noOutline = true;
    root.add(ring);

    const hit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.75, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.88;
    hit.userData.actorIndex = idx;
    hit.userData.noOutline = true;
    root.add(hit);

    return {
      cfg, idx, built, root, ring, hit,
      focus: 0,
      collectedBy: null,
      startled: false,
      yaw: (idx - 2) * 0.45 + Math.PI,
      wanderPhase: idx * 1.4,
      bubbleText: '',
      bubbleUntil: 0,
    };
  });

  look.patchObject(scene);

  // 3/4 DIAGONAL ARCHITECTURAL ISOMETRIC CAMERA (Distinct from flat front-on beach!)
  const cam = new THREE.OrthographicCamera(-6, 6, 4, -4, -35, 70);
  function updateCamera() {
    const aspect = Math.max(0.6, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const halfH = aspect < 1.1 ? 6.2 : 5.15;
    cam.left = -halfH * aspect;
    cam.right = halfH * aspect;
    cam.top = halfH;
    cam.bottom = -halfH;
    cam.updateProjectionMatrix();
    cam.position.set(-4.6, 8.8, 11.8);
    cam.lookAt(0.35, 0.75, -0.35);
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
    theme: 'night',
    targetIdx: -1,
    timeLeft: DESIGN.totalTimeSec,
    frames: [],
    endingKey: null,
    audioCtx: null,
  };
  window.EXPERIMENT_STATE = STATE;

  const lookState = Object.assign({}, look.DEFAULTS, { time: 'night' });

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
      ctx.fillStyle = '#101820';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(235, 184, 84, 0.45)';
      ctx.lineWidth = Math.max(1.5, 3 * sc);
      ctx.strokeRect(14 * sc, 14 * sc, w - 28 * sc, h - 28 * sc);

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, (56 + Math.sin(t * 2.5) * 4) * sc, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#EBB854';
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(22 * sc)}px Georgia, serif`;
      ctx.fillText('YAZLIK BAHÇE SİNEMASI', w / 2, h * 0.34);

      ctx.fillStyle = '#F6ECD9';
      ctx.font = `bold ${Math.round(34 * sc)}px Menlo, monospace`;
      ctx.fillText(`${total} / 5 MAKARA`, w / 2, h * 0.57);

      ctx.fillStyle = '#A9BAC6';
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
      ctx.beginPath(); ctx.arc(w * 0.78, h * 0.25, 28 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.moveTo(w * 0.2, h * 0.6);
      ctx.lineTo(w * 0.96, h * (0.28 + Math.sin(t * 1.4) * 0.14));
      ctx.lineTo(w * 0.96, h * (0.58 + Math.sin(t * 1.4) * 0.14));
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;

      // Pine tree silhouettes along bottom of film frame
      ctx.fillStyle = '#0B1116';
      for (let p = 0; p < 8; p++) {
        const px = w * (0.08 + p * 0.12);
        ctx.beginPath();
        ctx.moveTo(px, h * 0.62);
        ctx.lineTo(px - 22 * sc, h * 0.88);
        ctx.lineTo(px + 22 * sc, h * 0.88);
        ctx.closePath(); ctx.fill();
      }

      ctx.fillStyle = 'rgba(0,0,0,0.52)';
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
  // 4. FLOATING PINS, 35MM FILM STRIP & CORE GAMEPLAY LOOP
  // -----------------------------------------------------------------------
  const overlay = $('world-overlay');
  const pinEls = actors.map((a) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'actor-pin';
    btn.innerHTML = `<span class="actor-num">${a.cfg.num}</span><span>${a.cfg.name}</span><span class="actor-status"></span>`;
    btn.addEventListener('click', () => {
      if (!STATE.started) startPlay();
      if (STATE.targetIdx === a.idx && a.focus >= 1 && !a.collectedBy) attemptTakeReel(false);
      else selectActor(a.idx);
    });
    overlay.appendChild(btn);

    const bub = document.createElement('div');
    bub.className = 'speech-bubble';
    bub.hidden = true;
    overlay.appendChild(bub);
    return { btn, status: btn.querySelector('.actor-status'), bub };
  });

  function showBubble(actor, text, durationSec = 2.8) {
    actor.bubbleText = text;
    actor.bubbleUntil = performance.now() + durationSec * 1000;
  }

  function captureActorSnapshot(actor) {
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
      box.innerHTML = '<div class="film-empty">Bahçedeki bir karaktere tıkla (1–5); topladığın film makaraları şeride dizilir.</div>';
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
      $('status-prompt').innerHTML = `<b>${a.cfg.name}</b> makarasını zaten verdi (${a.collectedBy === 'dialogue' ? '★ Diyalog' : '🔦 Lens'}). Başka bir konuk seç!`;
    } else {
      $('status-prompt').innerHTML = `Spot ışığı <b>${a.cfg.name}</b> üzerinde — <b>%100</b> olmasını bekle (★ Diyalog) ya da <b>🔦 Lensle Hızlı Al [F]</b>!`;
    }
    syncTelemetry();
  }

  function attemptTakeReel(forceLens) {
    if (!STATE.started || STATE.endingKey) return;
    if (STATE.targetIdx < 0) {
      $('status-prompt').innerHTML = 'Önce bahçeden bir konuğa tıkla veya <b>1–5</b> tuşlarına bas!';
      return;
    }
    const a = actors[STATE.targetIdx];
    if (a.collectedBy) {
      $('status-prompt').innerHTML = `<b>${a.cfg.name}</b> makarasını zaten aldın — sıradaki konuğa geç!`;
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
      a.yaw = (i - 2) * 0.45 + Math.PI;
    });
    renderFilmStrip();
    selectActor(0);
    syncTelemetry();
  }

  function setTheme(theme) {
    STATE.theme = theme;
    document.body.setAttribute('data-theme', theme);
    lookState.time = theme;
    const isNight = theme === 'night';
    hemi.intensity = isNight ? 0.95 : 1.65;
    sun.intensity = isNight ? 0.72 : 1.4;
    warmGardenGlow.intensity = isNight ? 2.4 : 0.4;
    bulbMeshes.forEach((b) => b.material.color.setHex(isNight ? 0xFFE28A : 0xFAF0D7));
    $('btn-theme').textContent = isNight ? '☀️ GÜNDÜZ' : '🌙 GECE';
  }

  // -----------------------------------------------------------------------
  // 5. CLICK RAYCASTER ON 3D GUESTS + UI & KEYBOARD WIRING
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
      if (STATE.targetIdx === idx && actors[idx].focus >= 1 && !actors[idx].collectedBy) attemptTakeReel(false);
      else selectActor(idx);
    }
  });

  $('btn-start-play').addEventListener('click', startPlay);
  $('btn-restart').addEventListener('click', restartExperiment);
  $('btn-play-again').addEventListener('click', restartExperiment);
  $('btn-close-ending').addEventListener('click', () => { $('modal-ending').hidden = true; });
  $('btn-take-reel').addEventListener('click', () => attemptTakeReel(false));
  $('btn-lens-snatch').addEventListener('click', () => attemptTakeReel(true));
  $('btn-theme').addEventListener('click', () => setTheme(STATE.theme === 'night' ? 'day' : 'night'));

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
      setTheme(STATE.theme === 'night' ? 'day' : 'night');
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
      STATE.timeLeft = Math.max(0, STATE.timeLeft - dt);
      if (STATE.timeLeft <= 0 && !STATE.endingKey) finishScreening(true);

      const startledN = actors.filter((a) => a.startled).length;
      const effectiveListenSec = Math.max(0.05, DESIGN.listenSec * (1 + startledN * DESIGN.startleSlowdown));

      actors.forEach((a) => {
        const isTarget = a.idx === STATE.targetIdx;
        if (!a.collectedBy) {
          if (isTarget) a.focus = Math.min(1, a.focus + dt / effectiveListenSec);
          else a.focus = Math.max(0, a.focus - dt / Math.max(0.2, DESIGN.forgetSec));
        }
        const towardDet = Math.atan2(detRoot.position.x - a.root.position.x, detRoot.position.z - a.root.position.z);
        const awayYaw = towardDet + Math.PI + (DESIGN.wander ? Math.sin(t * 0.8 + a.wanderPhase) * 0.55 : 0);
        const goalYaw = a.collectedBy ? towardDet : (awayYaw + (towardDet - awayYaw) * a.focus);
        a.yaw += (goalYaw - a.yaw) * Math.min(1, dt * 6);
        a.root.rotation.y = a.yaw;
      });
    }

    parts.animate(detBuilt, t);
    reelA.rotation.x = t * 2.2;
    reelB.rotation.x = t * 2.2;
    actors.forEach((a, i) => {
      parts.animate(a.built, t + i * 0.9);
      const targeted = a.idx === STATE.targetIdx;
      a.ring.material.opacity = targeted ? 0.78 : (a.collectedBy ? 0.28 : 0.0);
      a.ring.material.color.setHex(a.collectedBy === 'dialogue' ? 0x3CA2A2 : (a.collectedBy === 'lens' ? 0xD94E3B : 0xEBB854));
    });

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

    if (now - lastScreenUpdate > 160) {
      lastScreenUpdate = now;
      drawCinemaScreen(t);
      screenTex.needsUpdate = true;
      syncTelemetry();
    }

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

    if (STATE.endingKey && endCtx && !$('modal-ending').hidden) {
      drawCinemaScreen(t, endCtx, endCv.width, endCv.height);
    }

    const bgHex = STATE.theme === 'night' ? '#0D161E' : '#E8D9C1';
    look.render(canvas, scene, cam, bgHex, lookState, 1.0);
    requestAnimationFrame(tick);
  }

  setTheme('night');
  syncTelemetry();
  requestAnimationFrame(tick);
})();
