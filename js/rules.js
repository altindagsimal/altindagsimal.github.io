/* =========================================================================
   ŞİMAL ALTINDAĞ · 1960s ANALOG DARKROOM LAB · RULES.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
     1) AGENCY (Premise 01)      → pull lamp chain, pick camera film rolls,
                                   dip & agitate prints in chemical tray,
                                   filter & inspect enlargements
     2) TEMPORALITY (Premise 04) → prints emerge from negative haze (0%) to
                                   archival contrast (100%) in the bath
     3) RECIPROCITY (Premise 02) → Contact lab envelope remembers which
                                   camera rolls & safelight you preferred
   ========================================================================= */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;

const RULES = {

  // ---------- PREMISE 01 · AGENCY ----------------------------------------
  canDipPrint(nowMs, lastDipMs) {
    const cd = CONFIG.limits.dipCooldownMs;
    if (cd <= 0) return { ok: true, waitMs: 0 };
    const elapsed = nowMs - lastDipMs;
    if (elapsed >= cd) return { ok: true, waitMs: 0 };
    return { ok: false, waitMs: cd - elapsed };
  },

  slideMatchesFilter(activeFilter, cardCategory) {
    if (!activeFilter || activeFilter === 'all') return true;
    return cardCategory === activeFilter;
  },

  // ---------- PREMISE 04 · TEMPORALITY -----------------------------------
  developmentRatio(ageSec) {
    const total = Math.max(1, CONFIG.temporality.developSeconds);
    return clamp(ageSec / total, 0, 1);
  },

  // Authentic analog darkroom emergence: starts ghostly/washed sepia & blurred,
  // gradually deepens into crisp archival photography as chemical time passes.
  printCssFilter(devRatio, lightMode) {
    const blurPx = lerp(8.0, 0, devRatio).toFixed(1);
    const brightPct = Math.round(lerp(185, 100, devRatio));
    const contrastPct = Math.round(lerp(35, 108, devRatio));
    const sepiaPct = Math.round(lerp(88, lightMode === 'white' ? 4 : 18, devRatio));
    const satPct = Math.round(lerp(20, lightMode === 'red' ? 92 : 108, devRatio));
    return `blur(${blurPx}px) brightness(${brightPct}%) contrast(${contrastPct}%) sepia(${sepiaPct}%) saturate(${satPct}%)`;
  },

  captionOpacity(devRatio) {
    const start = CONFIG.temporality.captionRevealAt;
    if (devRatio < start) return 0.15;
    return clamp((devRatio - start) / Math.max(0.05, 1 - start), 0.15, 1);
  },

  // ---------- PREMISE 02 · RECIPROCITY -----------------------------------
  dominantRoll(rollCounts) {
    let bestId = null;
    let bestCount = 0;
    Object.keys(rollCounts).forEach((id) => {
      if (rollCounts[id] > bestCount) {
        bestCount = rollCounts[id];
        bestId = id;
      }
    });
    return bestCount > 0 ? bestId : null;
  },

  reciprocityEnvelope(state) {
    const light = CONFIG.lights[state.lightMode] || CONFIG.lights.red;
    const fav = RULES.dominantRoll(state.rollCounts);
    const total = state.developedCount || 0;

    if (fav === 'photos') {
      return {
        stamp: `DEVELOPED: 35MM ANALOG SLR (${total} PRINTS) · ${light.name.toUpperCase()}`,
        headline: 'You lingered over my 35mm photography roll.',
        emailDraft: `Hi Şimal! I developed your 35mm Analog SLR roll under the ${light.name} in your darkroom portfolio and loved your photographs. I’d love to connect about photography and cinema!`,
      };
    }
    if (fav === 'brand') {
      return {
        stamp: `DEVELOPED: MEDIUM FORMAT FREELANCE (${total} PRINTS) · ${light.name.toUpperCase()}`,
        headline: 'You inspected my Bağlum & UGR freelance designs.',
        emailDraft: `Hi Şimal! I developed your Medium Format freelance roll in your darkroom lab and saw your Bağlum Öğretmenleri & UGR work. Let’s talk about a visual design project!`,
      };
    }
    if (fav === 'campaigns') {
      return {
        stamp: `DEVELOPED: SUPER-8 POSTER PRESS (${total} PRINTS) · ${light.name.toUpperCase()}`,
        headline: 'You printed my Düzce campaign poster series.',
        emailDraft: `Hi Şimal! I explored your Düzce İl Millî Eğitim Müdürlüğü poster series in your darkroom portfolio and would love to reach out.`,
      };
    }
    if (fav === 'spatial') {
      return {
        stamp: `DEVELOPED: ROLLEIFLEX SYNTH LAB (${total} PRINTS) · ${light.name.toUpperCase()}`,
        headline: 'You tested my Spatial Resonator roll.',
        emailDraft: `Hi Şimal! I developed your Rolleiflex Spatial Resonator print under the ${light.name} and explored your NMED 3203 interactive work!`,
      };
    }
    if (fav === 'bio') {
      return {
        stamp: `DEVELOPED: POLAROID SX-70 BIO (${total} PRINTS) · ${light.name.toUpperCase()}`,
        headline: 'You started with my Düzce → İzmir story.',
        emailDraft: `Hi Şimal! I developed your Polaroid SX-70 story roll in your 1960s darkroom portfolio and wanted to say hello!`,
      };
    }
    return {
      stamp: `DARKROOM READY · ${light.name.toUpperCase()}`,
      headline: 'Dip any camera film roll above and this envelope replies.',
      emailDraft: 'Hi Şimal! I visited your 1960s Analog Darkroom portfolio and wanted to say hello.',
    };
  },
};
