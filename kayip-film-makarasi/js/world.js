/* =========================================================================
   KAYIP FİLM MAKARASI · 3D MONTOUR ISLAND & OPEN-AIR CINEMA · WORLD.JS
   -------------------------------------------------------------------------
   Uses the official NMED 3203 IMA Lab Island Engine (Montour + Ferah Koy +
   Official Characters) and adds:
     - Playable 3D Detective (`char.detective`) with glowing Clue Lens aura
     - 4 official IMA Lab NPCs (`librarian`, `captain`, `traveler`, `catcoat`)
     - Custom 3D Open-Air Cinema Screen with LIVE animated CanvasTexture
     - Custom 3D Vintage 35mm Film Projector + volumetric projection cone
     - 3 Hidden Glowing 3D Film Reel Canisters revealed by the Clue Lens [F]
     - Smooth 3D orbit/follow camera + click-to-walk terrain raycasting
   ========================================================================= */
window.createCinemaWorld = function (canvas) {
  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  // gorunum.js scales render targets by its own dpr argument — keep renderer pixelRatio at 1 to avoid double-scaling!
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const parts = createParts(THREE, renderer);
  const look = createLook(THREE, renderer);
  const yapi = createStructures(THREE, parts);
  const islandKit = createIslandKit(THREE, { parts, look, yapi });

  const plan = window.KUTUPHANE.adalar['plan.c2'];
  const ST = window.KUTUPHANE.stil;
  const palId = (ST && ST.palette) || 'c';
  const C = look.rolesOf(look.PALS[palId]);

  const isl = islandKit.build(plan, palId, { fresh: true });
  const scene = isl.scene;
  const terrain = isl.terrain;

  // Orthographic isometric-style camera matching IMA Lab Montour look
  const cam = new THREE.OrthographicCamera(-10, 10, 10, -10, -60, 140);
  const camState = {
    mode: 'follow', // 'follow' | 'overview' | 'cinema'
    center: new THREE.Vector3(GAME_CONFIG.startPos.x, 0.8, GAME_CONFIG.startPos.z),
    targetCenter: new THREE.Vector3(GAME_CONFIG.startPos.x, 0.8, GAME_CONFIG.startPos.z),
    yaw: 0.62,
    targetYaw: 0.62,
    pitch: 0.68,
    targetPitch: 0.68,
    half: 6.4,
    targetHalf: 6.4,
  };

  function heightAt(x, z) {
    return terrain.heightAt(x, z);
  }

  function isWalkable(x, z) {
    return terrain.inside(x, z);
  }

  // ---------- 1. PLAYABLE 3D DETECTIVE (OFFICIAL `char.detective`) --------
  const detective = parts.build(islandKit.CHARS['char.detective'], C);
  const detGroup = detective.root;
  detGroup.scale.setScalar(1.22);
  const startY = heightAt(GAME_CONFIG.startPos.x, GAME_CONFIG.startPos.z);
  detGroup.position.set(GAME_CONFIG.startPos.x, startY, GAME_CONFIG.startPos.z);
  scene.add(detGroup);
  look.patchObject(detGroup);

  // Subtle brass Detective Clue-Lens aura ring on ground (visible when Lens [F] is ON)
  const lensRing = new THREE.Mesh(
    new THREE.RingGeometry(0.4, 1.8, 36),
    new THREE.MeshBasicMaterial({ color: 0xE4B34C, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
  );
  lensRing.rotation.x = -Math.PI / 2;
  lensRing.position.y = 0.08;
  lensRing.visible = false;
  lensRing.userData.noOutline = true;
  detGroup.add(lensRing);

  const lensLight = new THREE.PointLight(0xFFD27D, 0, 9.5);
  lensLight.position.set(0, 1.4, 0);
  detGroup.add(lensLight);

  // Click-to-walk target marker ring
  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.34, 24),
    new THREE.MeshBasicMaterial({ color: 0xE4B34C, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
  );
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.visible = false;
  targetRing.userData.noOutline = true;
  scene.add(targetRing);

  // ---------- 2. 4 OFFICIAL IMA LAB NPCs ON THE ISLAND --------------------
  const npcActors = [];
  GAME_CONFIG.npcs.forEach((cfg) => {
    const rec = islandKit.CHARS[cfg.charId] || islandKit.CHARS['char.traveler'];
    const built = parts.build(rec, C);
    const y = heightAt(cfg.pos.x, cfg.pos.z);
    built.root.position.set(cfg.pos.x, y, cfg.pos.z);
    built.root.rotation.y = cfg.rotY || 0;
    built.root.scale.setScalar(1.16);
    scene.add(built.root);
    look.patchObject(built.root);

    // Subtle ground ring so NPC stands out cleanly
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.44, 24),
      new THREE.MeshBasicMaterial({ color: cfg.accent, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.05;
    halo.userData.noOutline = true;
    built.root.add(halo);

    npcActors.push({ cfg, built, root: built.root });
  });

  // ---------- 3. CUSTOM 3D OPEN-AIR SUMMER CINEMA SCREEN + PROJECTOR ------
  const cinemaGroup = new THREE.Group();
  const cPos = GAME_CONFIG.cinemaPos;
  const cy = heightAt(cPos.x, cPos.z);
  cinemaGroup.position.set(cPos.x, cy, cPos.z);
  cinemaGroup.rotation.y = cPos.rotY;

  const woodMat = new THREE.MeshToonMaterial({ color: C.wood || '#6e4a2e', gradientMap: parts.LAMBERT });
  const darkMat = new THREE.MeshToonMaterial({ color: C.ink || '#1d242b', gradientMap: parts.LAMBERT });

  // Wooden posts & frame
  [-1.35, 1.35].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.5, 10), woodMat);
    post.position.set(px, 1.25, 0);
    cinemaGroup.add(post);
  });
  const frameBack = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.72, 0.12), darkMat);
  frameBack.position.set(0, 1.62, -0.05);
  cinemaGroup.add(frameBack);

  // Live animated canvas texture for the 3D outdoor cinema screen (lightweight 256x144)
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 256;
  screenCanvas.height = 144;
  const sCtx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.generateMipmaps = false;
  screenTex.minFilter = THREE.LinearFilter;
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 1.48), screenMat);
  screenPlane.position.set(0, 1.62, 0.03);
  screenPlane.userData.noOutline = true;
  cinemaGroup.add(screenPlane);

  // Vintage 35mm Projector on Tripod standing in front of screen
  const projGroup = new THREE.Group();
  projGroup.position.set(0, 0, 2.2);
  const tripod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.22, 0.85, 8), darkMat);
  tripod.position.y = 0.42;
  projGroup.add(tripod);
  const projBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.52), darkMat);
  projBody.position.y = 0.96;
  projGroup.add(projBody);
  const reelMat = new THREE.MeshToonMaterial({ color: '#E4B34C', gradientMap: parts.LAMBERT });
  const topReelA = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16), reelMat);
  topReelA.rotation.z = Math.PI / 2; topReelA.position.set(0, 1.22, 0.12);
  const topReelB = topReelA.clone(); topReelB.position.set(0, 1.22, -0.14);
  projGroup.add(topReelA, topReelB);

  // Volumetric projector light cone
  const projCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.1, 2.2, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xFFE3A3, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
  );
  projCone.rotation.x = Math.PI / 2;
  projCone.position.set(0, 1.28, -1.1);
  projCone.userData.noOutline = true;
  projGroup.add(projCone);

  const cinemaGlow = new THREE.PointLight(0xFFD58C, 2.2, 8);
  cinemaGlow.position.set(0, 1.7, 0.9);
  cinemaGroup.add(cinemaGlow);

  cinemaGroup.add(projGroup);
  scene.add(cinemaGroup);
  look.patchObject(cinemaGroup);

  // ---------- 4. THREE HIDDEN 3D FILM REELS (REVEALED BY CLUE LENS [F]) ---
  const reelMeshes = [];
  GAME_CONFIG.reels.forEach((rCfg) => {
    const g = new THREE.Group();
    const ry = heightAt(rCfg.hiddenPos.x, rCfg.hiddenPos.z);
    g.position.set(rCfg.hiddenPos.x, ry + 0.35, rCfg.hiddenPos.z);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.1, 20),
      new THREE.MeshToonMaterial({ color: '#E4B34C', gradientMap: parts.LAMBERT })
    );
    disc.rotation.x = Math.PI / 2;
    g.add(disc);

    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.13, 14),
      darkMat
    );
    core.rotation.x = Math.PI / 2;
    g.add(core);

    const beacon = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.48, 24),
      new THREE.MeshBasicMaterial({ color: 0xFFE08A, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    beacon.rotation.x = -Math.PI / 2;
    beacon.position.y = -0.26;
    beacon.userData.noOutline = true;
    g.add(beacon);

    g.visible = false; // Only shines into view when Clue Lens [F] is active!
    scene.add(g);
    look.patchObject(g);
    reelMeshes.push({ cfg: rCfg, group: g, disc, beacon, baseY: ry + 0.35, collected: false });
  });

  // ---------- 5. LIVE 3D CINEMA SCREEN CANVAS ANIMATION -------------------
  let activeEndingKey = null;
  let lastScreenDrawMs = -999;
  function drawScreenFrame(t, foundCount, endingKey, ctxTarget, cw, ch) {
    const ctx = ctxTarget || sCtx;
    const w = cw || 256;
    const h = ch || 144;
    const sc = w / 512;

    if (!endingKey) {
      ctx.fillStyle = '#141B22';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(244, 235, 220, 0.28)';
      ctx.lineWidth = Math.max(1.5, 3 * sc);
      ctx.strokeRect(14 * sc, 14 * sc, w - 28 * sc, h - 28 * sc);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, (58 + Math.sin(t * 2.5) * 4) * sc, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#E4B34C';
      ctx.font = `bold ${Math.round(22 * sc)}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.fillText('FERAH KOY SİNEMASI', w / 2, h * 0.36);

      ctx.fillStyle = '#F4EBDC';
      ctx.font = `bold ${Math.round(32 * sc)}px Menlo, monospace`;
      ctx.fillText(`${foundCount} / 3 MAKARA`, w / 2, h * 0.58);

      ctx.fillStyle = '#9EB0BA';
      ctx.font = `${Math.round(14 * sc)}px sans-serif`;
      ctx.fillText(foundCount < 3 ? 'Makaraları topla…' : 'Gösterime hazır!', w / 2, h * 0.76);
    } else {
      const end = GAME_CONFIG.endings[endingKey] || GAME_CONFIG.endings.hybrid;
      const [bg, c1, c2, paper] = end.palette;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 18; i++) {
        const sx = ((i * 73 + t * (endingKey === 'lens' ? 90 : 12)) % w);
        const sy = ((i * 41 + (endingKey === 'lens' ? t * 180 : Math.sin(t + i) * 6)) % h);
        ctx.fillStyle = paper;
        if (endingKey === 'lens') {
          ctx.fillRect(sx, sy, Math.max(1, 1.5 * sc), 12 * sc);
        } else {
          ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, 2 * sc), 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.arc(w * 0.78, h * 0.25, 30 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.moveTo(w * 0.22, h * 0.58);
      ctx.lineTo(w * 0.95, h * (0.28 + Math.sin(t * 1.4) * 0.16));
      ctx.lineTo(w * 0.95, h * (0.58 + Math.sin(t * 1.4) * 0.16));
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#0D1318';
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.86, w * 0.44, h * 0.24, 0, Math.PI, 0);
      ctx.fill();
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = c1;
        ctx.fillRect(w * (0.26 + b * 0.11), h * 0.73, 12 * sc, 14 * sc);
      }

      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, h - 58 * sc, w, 58 * sc);
      ctx.fillStyle = paper;
      ctx.textAlign = 'center';
      ctx.font = `bold ${Math.round(20 * sc)}px Georgia, serif`;
      ctx.fillText(end.title, w / 2, h - 32 * sc);
      ctx.fillStyle = c1;
      ctx.font = `${Math.round(12 * sc)}px Menlo, monospace`;
      ctx.fillText(`${end.code} · ${end.subtitle}`, w / 2, h - 12 * sc);
    }

    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    for (let y = 10 * sc; y < h; y += 26 * sc) {
      ctx.fillRect(4 * sc, y, 7 * sc, 11 * sc);
      ctx.fillRect(w - 11 * sc, y, 7 * sc, 11 * sc);
    }
  }

  // ---------- 6. MONTOUR LIGHTING & RENDER LOOP ---------------------------
  const lookState = Object.assign({}, look.DEFAULTS, { time: GAME_CONFIG.defaultTimeOfDay });
  let timeOfDay = GAME_CONFIG.defaultTimeOfDay;
  let beamDeg = 20;

  function buildLightParams() {
    const L = (ST && ST.light) || {};
    const B = (ST && ST.beacon) || {};
    const isNight = timeOfDay === 'night';
    return {
      time: timeOfDay,
      az: L.azimuth ?? 35,
      el: L.elevation ?? 48,
      sunI: isNight ? 0 : (L.sun ?? 1.3),
      amb: isNight ? 0.55 : (L.ambient ?? 2.1),
      moonI: isNight ? (L.moon ?? 0.65) : 0,
      lampI: isNight ? (L.streetLamps ?? 2.8) : 0,
      lampR: L.lampRange ?? 3.6,
      beamOn: isNight && (B.on !== false),
      beamCone: B.cone !== false,
      beamShadow: false,
      bWidth: B.width ?? 0.18,
      bPow: B.power ?? 60,
      bTilt: B.tilt ?? 0.16,
      bRange: B.range ?? 30,
    };
  }

  function setTimeOfDay(mode) {
    timeOfDay = mode === 'day' ? 'day' : 'night';
    lookState.time = timeOfDay;
    projCone.visible = timeOfDay === 'night';
    cinemaGlow.intensity = timeOfDay === 'night' ? 2.4 : 0.4;
    islandKit.applyLights(isl, buildLightParams(), beamDeg);
    renderer.shadowMap.needsUpdate = true;
  }
  setTimeOfDay(GAME_CONFIG.defaultTimeOfDay);

  function setCameraPreset(mode) {
    camState.mode = mode;
    if (mode === 'overview') {
      camState.targetCenter.set(-0.5, 0.6, 0.8);
      camState.targetYaw = 0.55;
      camState.targetPitch = 0.72;
      camState.targetHalf = 11.4;
    } else if (mode === 'cinema') {
      camState.targetCenter.set(cPos.x + 0.5, cy + 1.1, cPos.z + 0.4);
      camState.targetYaw = 0.68;
      camState.targetPitch = 0.46;
      camState.targetHalf = 4.6;
    } else {
      camState.targetHalf = 6.2;
      camState.targetPitch = 0.66;
    }
  }

  // Orbit drag & scroll zoom
  let dragging = false, dragMoved = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; dragMoved = false; lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    if (Math.hypot(dx, dy) > 4) dragMoved = true;
    lastX = e.clientX; lastY = e.clientY;
    camState.targetYaw -= dx * 0.0065;
    camState.targetPitch = Math.max(0.32, Math.min(1.28, camState.targetPitch + dy * 0.005));
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.targetHalf = Math.max(3.6, Math.min(14.5, camState.targetHalf + e.deltaY * 0.006));
  }, { passive: false });

  // Ground click raycast
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let onGroundClickCb = null;

  canvas.addEventListener('click', (e) => {
    if (dragMoved || !onGroundClickCb) return;
    const r = canvas.getBoundingClientRect();
    pointerNdc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, cam);
    const hits = raycaster.intersectObject(terrain.group, true);
    if (hits.length > 0) {
      const pt = hits[0].point;
      if (isWalkable(pt.x, pt.z)) {
        onGroundClickCb(pt.x, pt.z);
      }
    }
  });

  function updateCamera(dt) {
    if (camState.mode === 'follow') {
      camState.targetCenter.set(detGroup.position.x, detGroup.position.y + 0.7, detGroup.position.z);
    }
    const k = Math.min(1, GAME_CONFIG.cameraSmooth * (dt * 60));
    camState.center.lerp(camState.targetCenter, k);
    camState.yaw += (camState.targetYaw - camState.yaw) * k;
    camState.pitch += (camState.targetPitch - camState.pitch) * k;
    camState.half += (camState.targetHalf - camState.half) * k;

    const aspect = Math.max(0.5, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    cam.left = -camState.half * aspect;
    cam.right = camState.half * aspect;
    cam.top = camState.half;
    cam.bottom = -camState.half;
    cam.updateProjectionMatrix();

    const dist = 36;
    cam.position.set(
      camState.center.x + Math.sin(camState.yaw) * Math.cos(camState.pitch) * dist,
      camState.center.y + Math.sin(camState.pitch) * dist,
      camState.center.z + Math.cos(camState.yaw) * Math.cos(camState.pitch) * dist
    );
    cam.lookAt(camState.center);
  }

  function projectToScreen(worldPos) {
    const v = worldPos.clone().project(cam);
    return {
      x: (v.x * 0.5 + 0.5) * canvas.clientWidth,
      y: (-v.y * 0.5 + 0.5) * canvas.clientHeight,
      visible: v.z < 1 && v.x > -1.05 && v.x < 1.05 && v.y > -1.05 && v.y < 1.05,
    };
  }

  function stepRender(t, dt, state) {
    // Animate island built-ins (birds, clouds, flags, waves, ambient residents)
    isl.anims.forEach((fn) => fn(t));
    beamDeg = (beamDeg + GAME_CONFIG.beamSpeedDeg * dt) % 360;
    islandKit.applyLights(isl, buildLightParams(), beamDeg);

    // Animate Detective & NPCs
    parts.animate(detective, t * (state.moving ? 2.4 : 1.0));
    npcActors.forEach((n, i) => parts.animate(n.built, t + i * 1.1));

    // Animate Projector reels & throttle 3D cinema screen texture updates (~6fps)
    topReelA.rotation.x = t * (activeEndingKey ? 4.5 : 1.1);
    topReelB.rotation.x = t * (activeEndingKey ? 4.5 : 1.1);
    const nowMs = t * 1000;
    if (nowMs - lastScreenDrawMs > 160) {
      lastScreenDrawMs = nowMs;
      drawScreenFrame(t, state.foundCount, activeEndingKey);
      screenTex.needsUpdate = true;
    }

    // Clue Lens visuals on Detective & Hidden 3D Reels
    lensRing.visible = state.lensOn;
    if (state.lensOn) lensRing.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
    lensLight.intensity = state.lensOn ? 3.2 : 0;

    reelMeshes.forEach((rm, i) => {
      if (rm.collected) {
        rm.group.visible = false;
        return;
      }
      const dist = Math.hypot(detGroup.position.x - rm.group.position.x, detGroup.position.z - rm.group.position.z);
      const revealed = state.lensOn && dist <= GAME_CONFIG.lensRevealRadius;
      rm.group.visible = revealed;
      if (revealed) {
        rm.group.position.y = rm.baseY + Math.sin(t * 3 + i) * 0.14;
        rm.disc.rotation.z = t * 2.2;
        rm.beacon.scale.setScalar(1 + Math.sin(t * 5 + i) * 0.18);
      }
    });

    if (targetRing.visible) {
      targetRing.scale.setScalar(0.9 + Math.sin(t * 8) * 0.15);
    }

    updateCamera(dt);
    const bgHex = timeOfDay === 'night' ? '#0C1720' : '#A9CAD4';
    // Render cleanly at native CSS pixel resolution (1.0) — crisp Montour outlines at silky 60fps!
    look.render(canvas, scene, cam, bgHex, lookState, 1.0);
  }

  return {
    detGroup,
    npcActors,
    reelMeshes,
    cinemaGroup,
    targetRing,
    heightAt,
    isWalkable,
    setTimeOfDay,
    getTimeOfDay: () => timeOfDay,
    setCameraPreset,
    projectToScreen,
    stepRender,
    drawScreenFrame,
    setEndingKey: (k) => { activeEndingKey = k; },
    onGroundClick: (fn) => { onGroundClickCb = fn; },
  };
};
