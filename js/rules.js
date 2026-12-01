/* =========================================================================
   ŞİMAL ALTINDAĞ · CLEAN ANALOG CAMERA & POLAROID STUDIO · RULES.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
     1) AGENCY (Premise 01)      → switch scenes & color gels, snap Polaroids,
                                   filter project cards
     2) TEMPORALITY (Premise 04) → Polaroids develop from hazy (0%) to crisp
                                   color (100%) over time (or when shaken)
     3) RECIPROCITY (Premise 02) → Contact card reflects what scenes & color
                                   gel the visitor photographed most
   ========================================================================= */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;

const RULES = {

  // PREMISE 01 · AGENCY
  canSnap(nowMs, lastSnapMs) {
    const cd = CONFIG.limits.shutterCooldownMs;
    if (cd <= 0) return { ok: true, waitMs: 0 };
    const elapsed = nowMs - lastSnapMs;
    if (elapsed >= cd) return { ok: true, waitMs: 0 };
    return { ok: false, waitMs: cd - elapsed };
  },

  slideMatchesFilter(activeFilter, cardCategory) {
    if (!activeFilter || activeFilter === 'all') return true;
    return cardCategory === activeFilter;
  },

  // PREMISE 04 · TEMPORALITY
  developmentRatio(ageSec) {
    const total = Math.max(1, CONFIG.temporality.developSeconds);
    return clamp(ageSec / total, 0, 1);
  },

  polaroidCssFilter(devRatio) {
    const blurPx = lerp(6.5, 0, devRatio).toFixed(1);
    const brightPct = Math.round(lerp(160, 102, devRatio));
    const contrastPct = Math.round(lerp(55, 106, devRatio));
    const satPct = Math.round(lerp(28, 115, devRatio));
    return `blur(${blurPx}px) brightness(${brightPct}%) contrast(${contrastPct}%) saturate(${satPct}%)`;
  },

  captionOpacity(devRatio) {
    const start = CONFIG.temporality.captionRevealAt;
    if (devRatio < start) return 0.2;
    return clamp((devRatio - start) / Math.max(0.05, 1 - start), 0.2, 1);
  },

  // PREMISE 02 · RECIPROCITY
  dominantScene(sceneCounts) {
    let bestId = null;
    let bestCount = 0;
    Object.keys(sceneCounts).forEach((id) => {
      if (sceneCounts[id] > bestCount) {
        bestCount = sceneCounts[id];
        bestId = id;
      }
    });
    return bestCount > 0 ? bestId : null;
  },

  reciprocityProfile(state) {
    const gel = CONFIG.gels[state.activeGel] || CONFIG.gels.coral;
    const fav = RULES.dominantScene(state.sceneCounts);

    if (fav === 'spatial') {
      return {
        badge: `Shot: Spatial Resonator · ${gel.name} Gel`,
        emailDraft: `Hi Şimal! I snapped your Spatial Resonator scene with the ${gel.name} filter and checked out your NMED 3203 work. I’d love to connect!`,
      };
    }
    if (fav === 'passions') {
      return {
        badge: `Shot: Photo, Film & Travel · ${gel.name} Gel`,
        emailDraft: `Hi Şimal! I loved photographing your Photo, Film & Travel scene using the ${gel.name} filter. Let’s talk cinema, photography, and colorful design!`,
      };
    }
    if (fav === 'experience') {
      return {
        badge: `Shot: Internships & Freelance · ${gel.name} Gel`,
        emailDraft: `Hi Şimal! I saw your internship and freelance journey through your camera portfolio and would love to reach out about a collaboration.`,
      };
    }
    if (fav === 'origin') {
      return {
        badge: `Shot: Düzce → İzmir · ${gel.name} Gel`,
        emailDraft: `Hi Şimal! I snapped a Polaroid of your Düzce to İzmir Yaşar University story with the ${gel.name} lens filter and wanted to say hello.`,
      };
    }
    return {
      badge: `Ready · ${gel.name} Lens Selected`,
      emailDraft: 'Hi Şimal! I visited your Analog Camera & Polaroid portfolio and wanted to say hello.',
    };
  },
};
