/* =========================================================================
   KAYIP FİLM MAKARASI · GAMEPLAY, DUAL-PATH MISSIONS & AUDIO · GAME.JS
   -------------------------------------------------------------------------
   Premise 01 · Agency      → Free 3D movement (click / WASD / auto-walk),
                              Clue Lens [F], Night/Day [T], 360° camera
   Premise 05 · Possibility → Every missing reel can be recovered via
                              Dialogue OR Clue Lens discovery; combination
                              determines which of 3 short films screens!
   ========================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const canvas = $('island-canvas');
  if (!canvas || !window.createCinemaWorld) return;

  const world = window.createCinemaWorld(canvas);

  const STATE = {
    started: false,
    soundOn: true,
    lensOn: false,
    moving: false,
    walkTarget: null,
    pendingAction: null,
    reelsFound: {},      // { reel1: 'dialogue' | 'lens', ... }
    endingKey: null,
    audioCtx: null,
    keys: {},
  };
  window.CINEMA_STATE = STATE;

  // ---------- 1. WEB AUDIO VINTAGE FOLEY SOUNDS ---------------------------
  function audio() {
    if (!STATE.soundOn) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!STATE.audioCtx) STATE.audioCtx = new AC();
    if (STATE.audioCtx.state === 'suspended') STATE.audioCtx.resume();
    return STATE.audioCtx;
  }

  function playTone(freq1, freq2, dur = 0.14, type = 'triangle', vol = 0.09) {
    try {
      const ctx = audio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq1, now);
      osc.frequency.exponentialRampToValueAtTime(freq2, now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.02);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + dur + 0.03);
    } catch (_) {}
  }

  function playReelFanfare() {
    playTone(523, 659, 0.14, 'triangle', 0.1);
    setTimeout(() => playTone(659, 784, 0.16, 'triangle', 0.1), 110);
    setTimeout(() => playTone(784, 1046, 0.24, 'sine', 0.11), 220);
  }

  // ---------- 2. MISSION HUD & STATUS LOG ---------------------------------
  function setStatus(msg) {
    if ($('status-log')) $('status-log').textContent = msg;
  }

  function foundCount() {
    return Object.keys(STATE.reelsFound).length;
  }

  function renderMissionCard() {
    const list = $('reel-list');
    if (!list) return;
    const n = foundCount();
    if ($('reel-progress-count')) $('reel-progress-count').textContent = `${n} / 3 MAKARA`;
    if ($('mission-heading')) {
      $('mission-heading').textContent = n < 3 ? '3 Kayıp Makarayı Bul' : 'Tüm Makaralar Hazır!';
    }
    if ($('btn-start-screening')) {
      $('btn-start-screening').hidden = n < 3;
    }

    list.innerHTML = '';
    GAME_CONFIG.reels.forEach((r) => {
      const how = STATE.reelsFound[r.id];
      const npc = GAME_CONFIG.npcs.find((x) => x.id === r.npcId);
      const row = document.createElement('div');
      row.className = `reel-row ${how ? 'found' : ''}`;
      const statusText = how === 'dialogue'
        ? '✓ Diyalogla kurtarıldı'
        : (how === 'lens' ? '✓ İpucu Lensiyle bulundu' : r.placeLabel);

      row.innerHTML = `
        <div>
          <strong>🎞 ${r.title}</strong>
          <small>${statusText}</small>
        </div>
        ${how ? '' : `<button type="button" class="mini-go-btn" data-go-reel="${r.id}">Yürü →</button>`}
      `;
      list.appendChild(row);

      const goBtn = row.querySelector('[data-go-reel]');
      if (goBtn && npc) {
        goBtn.addEventListener('click', () => {
          const dest = STATE.lensOn ? r.hiddenPos : npc.pos;
          walkTo(dest.x, dest.z, () => {
            if (STATE.lensOn) collectHiddenReel(r);
            else openNpcDialogue(npc);
          });
          setStatus(STATE.lensOn
            ? `İpucu Lensi açık: ${r.title} gizli noktasına yürünülüyor…`
            : `${npc.name} ile konuşmak için yürünülüyor…`);
        });
      }
    });
  }

  // ---------- 3. FLOATING 3D WORLD PINS -----------------------------------
  const pinLayer = $('world-pins');
  const pinEls = [];

  function buildPins() {
    if (!pinLayer) return;
    pinLayer.innerHTML = '';
    pinEls.length = 0;

    // NPC Pins
    world.npcActors.forEach((actor) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-pin';
      btn.textContent = actor.cfg.name;
      btn.addEventListener('click', () => {
        walkTo(actor.cfg.pos.x, actor.cfg.pos.z, () => openNpcDialogue(actor.cfg));
      });
      pinLayer.appendChild(btn);
      pinEls.push({
        el: btn,
        kind: 'npc',
        actor,
        offsetY: 1.55,
      });
    });

    // Hidden Reel Pins (only appear when Clue Lens [F] reveals them!)
    world.reelMeshes.forEach((rm) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-pin pin-reel';
      btn.textContent = `✦ ${rm.cfg.title}`;
      btn.hidden = true;
      btn.addEventListener('click', () => {
        walkTo(rm.cfg.hiddenPos.x, rm.cfg.hiddenPos.z, () => collectHiddenReel(rm.cfg));
      });
      pinLayer.appendChild(btn);
      pinEls.push({
        el: btn,
        kind: 'reel',
        rm,
        offsetY: 0.9,
      });
    });
  }

  function updatePins() {
    pinEls.forEach((item) => {
      if (item.kind === 'reel') {
        if (!item.rm.group.visible || item.rm.collected) {
          item.el.hidden = true;
          return;
        }
        const pos = item.rm.group.position.clone();
        pos.y += item.offsetY;
        const p = world.projectToScreen(pos);
        item.el.hidden = !p.visible;
        if (p.visible) {
          item.el.style.left = `${p.x}px`;
          item.el.style.top = `${p.y}px`;
        }
      } else {
        const pos = item.actor.root.position.clone();
        pos.y += item.offsetY;
        const p = world.projectToScreen(pos);
        item.el.hidden = !p.visible;
        const done = item.actor.cfg.reelId && !!STATE.reelsFound[item.actor.cfg.reelId];
        item.el.classList.toggle('pin-done', done);
        if (p.visible) {
          item.el.style.left = `${p.x}px`;
          item.el.style.top = `${p.y}px`;
        }
      }
    });
  }

  // ---------- 4. MOVEMENT (CLICK-TO-WALK + WASD + AUTO-WALK) --------------
  function walkTo(x, z, onArrive = null) {
    STATE.walkTarget = { x, z };
    STATE.pendingAction = onArrive;
    const ty = world.heightAt(x, z);
    world.targetRing.position.set(x, ty + 0.06, z);
    world.targetRing.visible = true;
    playTone(420, 560, 0.06, 'sine', 0.05);
  }

  world.onGroundClick((x, z) => {
    if (!STATE.started) return;
    walkTo(x, z, null);
    setStatus('Dedektif yeni noktaya yürüyor…');
  });

  function updateMovement(dt) {
    if (!STATE.started) {
      STATE.moving = false;
      return;
    }

    const pos = world.detGroup.position;
    let vx = 0, vz = 0;

    if (STATE.keys['w'] || STATE.keys['arrowup']) vz -= 1;
    if (STATE.keys['s'] || STATE.keys['arrowdown']) vz += 1;
    if (STATE.keys['a'] || STATE.keys['arrowleft']) vx -= 1;
    if (STATE.keys['d'] || STATE.keys['arrowright']) vx += 1;

    if (vx !== 0 || vz !== 0) {
      STATE.walkTarget = null;
      STATE.pendingAction = null;
      world.targetRing.visible = false;
      const len = Math.hypot(vx, vz);
      vx = (vx / len) * GAME_CONFIG.walkSpeed * dt;
      vz = (vz / len) * GAME_CONFIG.walkSpeed * dt;
    } else if (STATE.walkTarget) {
      const dx = STATE.walkTarget.x - pos.x;
      const dz = STATE.walkTarget.z - pos.z;
      const dist = Math.hypot(dx, dz);
      const stopDist = STATE.pendingAction ? 1.25 : 0.25;
      if (dist <= stopDist) {
        const cb = STATE.pendingAction;
        STATE.walkTarget = null;
        STATE.pendingAction = null;
        world.targetRing.visible = false;
        if (cb) cb();
      } else {
        const step = Math.min(dist, GAME_CONFIG.walkSpeed * dt);
        vx = (dx / dist) * step;
        vz = (dz / dist) * step;
      }
    }

    if (vx !== 0 || vz !== 0) {
      const nx = pos.x + vx;
      const nz = pos.z + vz;
      if (world.isWalkable(nx, nz)) {
        pos.x = nx;
        pos.z = nz;
        pos.y = world.heightAt(nx, nz);
        world.detGroup.rotation.y = Math.atan2(vx, vz);
        STATE.moving = true;
      } else {
        STATE.walkTarget = null;
        world.targetRing.visible = false;
        STATE.moving = false;
      }
    } else {
      STATE.moving = false;
    }
  }

  // ---------- 5. DUAL-PATH INTERACTIONS (DIALOGUE VS. CLUE LENS) ----------
  function markReelCollected(reelId, method) {
    if (STATE.reelsFound[reelId]) return;
    STATE.reelsFound[reelId] = method;
    const rm = world.reelMeshes.find((m) => m.cfg.id === reelId);
    if (rm) rm.collected = true;
    playReelFanfare();
    renderMissionCard();

    if (foundCount() === 3) {
      setStatus('Harika! 3 makaranın tamamı bulundu — Makinist Kütüphaneci ile konuş veya "Gösterimi Başlat"a bas!');
    }
  }

  function collectHiddenReel(reelCfg) {
    if (STATE.reelsFound[reelCfg.id]) return;
    markReelCollected(reelCfg.id, 'lens');
    setStatus(reelCfg.hiddenHint);
  }

  function openNpcDialogue(npcCfg) {
    playTone(360, 480, 0.08, 'triangle', 0.07);
    const modal = $('modal-dialogue');
    if (!modal) return;
    $('dlg-role').textContent = npcCfg.role;
    $('dlg-name').textContent = npcCfg.name;
    const choicesEl = $('dlg-choices');
    choicesEl.innerHTML = '';

    // Librarian (Cinema Host)
    if (npcCfg.id === 'librarian') {
      const n = foundCount();
      if (n < 3) {
        $('dlg-text').textContent = `${npcCfg.greeting} (Şu ana kadar ${n} / 3 makara topladın.)`;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn-cta'; b.textContent = 'Keşfe Devam Et';
        b.addEventListener('click', () => { modal.hidden = true; });
        choicesEl.appendChild(b);
      } else {
        $('dlg-text').textContent = 'İnanılmazsın Dedektif! 3 film makarasının tamamı elimizde. Projektörü hemen ateşleyip Ferah Koy açık hava sinemasını başlatalım mı?';
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn-cta'; b.textContent = '🎬 Gösterimi Başlat!';
        b.addEventListener('click', () => { modal.hidden = true; launchFinalScreening(); });
        choicesEl.appendChild(b);
      }
      modal.hidden = false;
      return;
    }

    // Reel-holding NPCs (Captain, Traveler, Cat Coat)
    const already = STATE.reelsFound[npcCfg.reelId];
    if (already) {
      $('dlg-text').textContent = already === 'lens'
        ? 'Vay canına Dedektif! Ben söylemeden makarayı İpucu Lensinle kendin bulmuşsun. Gösterimde görüşürüz!'
        : 'Makarayı güvende teslim ettim Dedektif! Bu akşamki açık hava gösterimini sabırsızlıkla bekliyorum.';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn-cta'; b.textContent = 'Görüşürüz!';
      b.addEventListener('click', () => { modal.hidden = true; });
      choicesEl.appendChild(b);
      modal.hidden = false;
      return;
    }

    $('dlg-text').textContent = npcCfg.question;
    npcCfg.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = ch.label;
      btn.addEventListener('click', () => {
        $('dlg-text').textContent = ch.reply;
        choicesEl.innerHTML = '';
        if (ch.givesReel) markReelCollected(npcCfg.reelId, 'dialogue');
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button'; closeBtn.className = 'btn-cta'; closeBtn.textContent = 'Makarayı Al & Devam Et';
        closeBtn.addEventListener('click', () => { modal.hidden = true; });
        choicesEl.appendChild(closeBtn);
      });
      choicesEl.appendChild(btn);
    });

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button'; skipBtn.className = 'btn-ghost';
    skipBtn.textContent = 'Şimdilik ayrıl (İpucu Lensi [F] ile kendim arayacağım)';
    skipBtn.addEventListener('click', () => { modal.hidden = true; });
    choicesEl.appendChild(skipBtn);
    modal.hidden = false;
  }

  function interactNearest() {
    const p = world.detGroup.position;
    // Check hidden reels first if Lens is ON
    if (STATE.lensOn) {
      for (const rm of world.reelMeshes) {
        if (!rm.collected && rm.group.visible) {
          const d = Math.hypot(p.x - rm.group.position.x, p.z - rm.group.position.z);
          if (d <= GAME_CONFIG.interactRadius) {
            collectHiddenReel(rm.cfg);
            return;
          }
        }
      }
    }
    // Check nearest NPC
    let best = null, bestD = Infinity;
    world.npcActors.forEach((a) => {
      const d = Math.hypot(p.x - a.root.position.x, p.z - a.root.position.z);
      if (d < bestD) { bestD = d; best = a; }
    });
    if (best && bestD <= GAME_CONFIG.interactRadius) {
      openNpcDialogue(best.cfg);
    } else {
      setStatus('Yakında etkileşilecek kimse yok — bir karaktere yaklaş veya üzerine tıkla.');
    }
  }

  // ---------- 6. FINAL SCREENING (3 POSSIBILITY ENDINGS!) -----------------
  function computeEndingKey() {
    const vals = Object.values(STATE.reelsFound);
    const dlg = vals.filter((v) => v === 'dialogue').length;
    const lens = vals.filter((v) => v === 'lens').length;
    if (dlg === 3) return 'dialogue';
    if (lens === 3) return 'lens';
    return 'hybrid';
  }

  function launchFinalScreening() {
    const key = computeEndingKey();
    STATE.endingKey = key;
    world.setEndingKey(key);
    world.setTimeOfDay('night');
    world.setCameraPreset('cinema');
    updateTimeButton();
    playReelFanfare();

    const end = GAME_CONFIG.endings[key];
    const vals = Object.values(STATE.reelsFound);
    const dlgN = vals.filter((v) => v === 'dialogue').length;
    const lensN = vals.filter((v) => v === 'lens').length;

    $('end-code').textContent = end.code;
    $('end-title').textContent = end.title;
    $('end-desc').textContent = end.desc;
    $('end-stats').textContent = `Seçtiğin Yol (Possibility): ${dlgN} Diyalog · ${lensN} İpucu Lensi — Başka bir kombinasyonla tekrar oynarsan farklı film açılır!`;
    $('modal-ending').hidden = false;
  }

  function resetGame() {
    STATE.reelsFound = {};
    STATE.endingKey = null;
    world.setEndingKey(null);
    world.reelMeshes.forEach((rm) => { rm.collected = false; });
    const sx = GAME_CONFIG.startPos.x, sz = GAME_CONFIG.startPos.z;
    world.detGroup.position.set(sx, world.heightAt(sx, sz), sz);
    STATE.walkTarget = null;
    world.targetRing.visible = false;
    world.setCameraPreset('follow');
    renderMissionCard();
    $('modal-ending').hidden = true;
    setStatus('Yeni tur başladı! Farklı bir yol deneyip diğer film finallerini açabilirsin.');
  }

  // ---------- 7. TOGGLES, MODALS & LIVE CODE PANEL ------------------------
  function toggleLens() {
    STATE.lensOn = !STATE.lensOn;
    document.body.classList.toggle('lens-on', STATE.lensOn);
    if ($('btn-lens')) {
      $('btn-lens').classList.toggle('active', STATE.lensOn);
      $('btn-lens').textContent = STATE.lensOn ? '🔦 İpucu Lensi AÇIK [F]' : '🔦 İpucu Lensi [F]';
    }
    playTone(STATE.lensOn ? 620 : 420, STATE.lensOn ? 880 : 280, 0.08, 'sine', 0.07);
    setStatus(STATE.lensOn
      ? 'İpucu Lensi AÇIK! Adada gezinirken gizli parlayan makara kutularını yakalayabilirsin.'
      : 'İpucu Lensi kapatıldı — normal ada görünümüne dönüldü.');
  }

  function updateTimeButton() {
    const isNight = world.getTimeOfDay() === 'night';
    if ($('btn-time')) $('btn-time').textContent = isNight ? '🌙 Gece [T]' : '☀️ Gündüz [T]';
  }

  function toggleTime() {
    world.setTimeOfDay(world.getTimeOfDay() === 'night' ? 'day' : 'night');
    updateTimeButton();
    playTone(340, 520, 0.1, 'sine', 0.06);
  }

  function wireUI() {
    if ($('btn-begin-game')) {
      $('btn-begin-game').addEventListener('click', () => {
        STATE.started = true;
        $('modal-intro').hidden = true;
        playReelFanfare();
        setStatus('Makinist Kütüphaneci ile konuş ya da hemen İpucu Lensi [F] ile adayı tara!');
      });
    }
    if ($('btn-lens')) $('btn-lens').addEventListener('click', toggleLens);
    if ($('btn-time')) $('btn-time').addEventListener('click', toggleTime);
    if ($('btn-sound')) {
      $('btn-sound').addEventListener('click', () => {
        STATE.soundOn = !STATE.soundOn;
        $('btn-sound').classList.toggle('active', STATE.soundOn);
        $('btn-sound').textContent = STATE.soundOn ? '🔊 Ses Açık' : '🔇 Ses Kapalı';
      });
    }
    if ($('btn-premises')) $('btn-premises').addEventListener('click', () => { $('modal-premises').hidden = false; });
    if ($('btn-controls')) $('btn-controls').addEventListener('click', () => { $('modal-controls').hidden = false; });
    if ($('btn-start-screening')) $('btn-start-screening').addEventListener('click', launchFinalScreening);
    if ($('btn-replay')) $('btn-replay').addEventListener('click', resetGame);

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = $(btn.dataset.closeModal);
        if (m) m.hidden = true;
      });
    });

    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('active', b === btn));
        world.setCameraPreset(btn.dataset.cam);
      });
    });

    // Live Code Panel [C]
    if ($('btn-code')) $('btn-code').addEventListener('click', () => { $('code-panel').hidden = !$('code-panel').hidden; });
    if ($('btn-code-close')) $('btn-code-close').addEventListener('click', () => { $('code-panel').hidden = true; });
    document.querySelectorAll('[data-cfg]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const key = inp.dataset.cfg;
        const val = Number(inp.value);
        if (!Number.isNaN(val)) {
          GAME_CONFIG[key] = val;
          if ($('code-live-msg')) $('code-live-msg').textContent = `✓ GAME_CONFIG.${key} = ${val}`;
        }
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      const k = e.key.toLowerCase();
      STATE.keys[k] = true;
      if (k === 'escape') {
        ['modal-dialogue', 'modal-premises', 'modal-controls', 'modal-ending', 'code-panel'].forEach((id) => {
          if ($(id)) $(id).hidden = true;
        });
        return;
      }
      if (!STATE.started) return;
      if (k === 'f') { e.preventDefault(); toggleLens(); }
      else if (k === 't') { e.preventDefault(); toggleTime(); }
      else if (k === 'e') { e.preventDefault(); interactNearest(); }
      else if (k === 'c') { e.preventDefault(); $('code-panel').hidden = !$('code-panel').hidden; }
    });
    window.addEventListener('keyup', (e) => {
      STATE.keys[e.key.toLowerCase()] = false;
    });
  }

  // ---------- 8. MAIN ANIMATION LOOP --------------------------------------
  const endCanvas = $('ending-film-canvas');
  const endCtx = endCanvas ? endCanvas.getContext('2d') : null;

  buildPins();
  renderMissionCard();
  updateTimeButton();
  wireUI();

  let prev = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const t = now * 0.001;

    updateMovement(dt);
    world.stepRender(t, dt, {
      moving: STATE.moving,
      lensOn: STATE.lensOn,
      foundCount: foundCount(),
    });
    updatePins();

    if (STATE.endingKey && endCtx && !$('modal-ending').hidden) {
      world.drawScreenFrame(t, 3, STATE.endingKey, endCtx, endCanvas.width, endCanvas.height);
    }

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();
