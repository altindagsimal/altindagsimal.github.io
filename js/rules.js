/* =========================================================================
   MY DARKROOM · ŞİMAL ALTINDAĞ · RULES.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
     1) AGENCY (Premise 01)      → pull the ceiling lamp chain, inspect each
                                   vintage camera & object in my darkroom,
                                   expose film & agitate the ceramic tray
     2) TEMPORALITY (Premise 04) → submerged photo inside the ceramic tray
                                   emerges 0% -> 100% over time (or when
                                   agitated), ticking the wall clock readout
     3) RECIPROCITY (Premise 02) → my red-wax-sealed Contact envelope remembers
                                   which objects & lighting you explored most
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

  printCssFilter(devRatio, lightMode) {
    const blurPx = lerp(6.0, 0, devRatio).toFixed(1);
    const brightPct = Math.round(lerp(180, 102, devRatio));
    const contrastPct = Math.round(lerp(35, 110, devRatio));
    const sepiaPct = Math.round(lerp(90, lightMode === 'white' ? 6 : 24, devRatio));
    const satPct = Math.round(lerp(20, 108, devRatio));
    return `blur(${blurPx}px) brightness(${brightPct}%) contrast(${contrastPct}%) sepia(${sepiaPct}%) saturate(${satPct}%)`;
  },

  // ---------- PREMISE 02 · RECIPROCITY -----------------------------------
  dominantObject(counts) {
    let bestId = null;
    let bestCount = 0;
    Object.keys(counts).forEach((id) => {
      if (counts[id] > bestCount) {
        bestCount = counts[id];
        bestId = id;
      }
    });
    return bestCount > 0 ? bestId : null;
  },

  reciprocityEnvelope(state) {
    const light = CONFIG.lights[state.lightMode] || CONFIG.lights.amber;
    const fav = RULES.dominantObject(state.objectCounts);
    const interactions = state.totalInteractions || 0;

    if (fav === 'photos') {
      return {
        stamp: `EXPLORED: 35MM SLR CAMERA (${interactions} ACTIONS) · ${light.name.toUpperCase()}`,
        headline: 'You picked up my 35mm SLR and looked through my photography.',
        emailDraft: `Hi Şimal! I stepped into your darkroom under the ${light.name} lamp, picked up your 35mm SLR camera, and loved your photographs. Let’s connect!`,
      };
    }
    if (fav === 'freelance' || fav === 'brand' || fav === 'campaigns') {
      return {
        stamp: `EXPLORED: HANGING PRINTS (${interactions} ACTIONS) · ${light.name.toUpperCase()}`,
        headline: 'You inspected my freelance designs & campaign posters.',
        emailDraft: `Hi Şimal! I explored the hanging prints in your darkroom and saw your Bağlum Öğretmenleri, UGR, and Düzce campaign posters. I’d love to collaborate!`,
      };
    }
    if (fav === 'spatial') {
      return {
        stamp: `EXPLORED: ROLLEIFLEX SYNTH (${interactions} ACTIONS) · ${light.name.toUpperCase()}`,
        headline: 'You inspected my Rolleiflex & Spatial Resonator work.',
        emailDraft: `Hi Şimal! I explored your Rolleiflex Spatial Resonator work inside your darkroom portfolio and wanted to say hello!`,
      };
    }
    if (fav === 'bio' || fav === 'process') {
      return {
        stamp: `EXPLORED: POLAROID & NOTEBOOK (${interactions} ACTIONS) · ${light.name.toUpperCase()}`,
        headline: 'You read my Polaroid story and darkroom sketchbook.',
        emailDraft: `Hi Şimal! I picked up your Polaroid and sketchbook in your darkroom portfolio and enjoyed learning about your journey from Düzce to İzmir.`,
      };
    }
    return {
      stamp: `MY DARKROOM · ${light.name.toUpperCase()}`,
      headline: 'Explore any camera or print in my room and this envelope replies.',
      emailDraft: 'Hi Şimal! I stepped inside your analog darkroom portfolio and wanted to say hello.',
    };
  },
};
