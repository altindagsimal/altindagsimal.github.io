/* =========================================================================
   ŞİMAL ALTINDAĞ · COLORFUL ANALOG CAMERA & POLAROID STUDIO · RULES.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
   Combines three premises from the IMA Lab into one interdependent promise:
     1) AGENCY (Premise 01)      → aim viewfinder, switch color-gel filters,
                                   press shutter to eject Polaroids, filter slides
     2) TEMPORALITY (Premise 04) → each Polaroid chemically develops from pale
                                   film (0%) to vivid full color (100%) over time
     3) RECIPROCITY (Premise 02) → camera reads which scenes & gels you shot
                                   and prints a custom Film Lab Receipt in Contact
   ========================================================================= */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;

const RULES = {

  // -----------------------------------------------------------------------
  // PREMISE 01 · AGENCY — Shutter rate-limit, active scene & slide filter
  // -----------------------------------------------------------------------
  canSnap(nowMs, lastSnapMs) {
    const cd = CONFIG.limits.shutterCooldownMs;
    if (cd <= 0) return { ok: true, waitMs: 0 };
    const elapsed = nowMs - lastSnapMs;
    if (elapsed >= cd) return { ok: true, waitMs: 0 };
    return { ok: false, waitMs: cd - elapsed };
  },

  sceneIndexAtPan(panNorm) {
    const count = CONFIG.scenes.length;
    return clamp(Math.floor(clamp(panNorm, 0, 0.9999) * count), 0, count - 1);
  },

  slideMatchesFilter(activeFilter, cardCategory) {
    if (!activeFilter || activeFilter === 'all') return true;
    return cardCategory === activeFilter;
  },

  // -----------------------------------------------------------------------
  // PREMISE 04 · TEMPORALITY — Polaroid Chemical Development (0% -> 100%)
  // -----------------------------------------------------------------------
  developmentRatio(ageSec) {
    const total = Math.max(1, CONFIG.temporality.developSeconds);
    return clamp(ageSec / total, 0, 1);
  },

  polaroidCssFilter(devRatio) {
    // 0% = freshly ejected pale/hazy film; 100% = crisp, vibrant full color!
    const blurPx = lerp(7.5, 0, devRatio).toFixed(1);
    const brightPct = Math.round(lerp(172, 102, devRatio));
    const contrastPct = Math.round(lerp(48, 108, devRatio));
    const satPct = Math.round(lerp(22, 118, devRatio));
    const sepiaPct = Math.round(lerp(55, 0, devRatio));
    return `blur(${blurPx}px) brightness(${brightPct}%) contrast(${contrastPct}%) saturate(${satPct}%) sepia(${sepiaPct}%)`;
  },

  captionOpacity(devRatio) {
    const start = CONFIG.temporality.captionRevealAt;
    if (devRatio < start) return 0.15;
    return clamp((devRatio - start) / Math.max(0.05, 1 - start), 0.15, 1);
  },

  // -----------------------------------------------------------------------
  // PREMISE 02 · RECIPROCITY — Custom Film Lab Receipt & Studio Dialogue
  // -----------------------------------------------------------------------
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
    const totalShots = state.polaroids.length;
    const developedCount = state.polaroids.filter((p) => RULES.developmentRatio(p.ageSec) >= 0.95).length;
    const gel = CONFIG.gels[state.activeGel] || CONFIG.gels.coral;
    const fav = RULES.dominantScene(state.sceneCounts);

    if (fav === 'erasmus') {
      return {
        badge: '✈ ERASMUS & TRAVEL EXPLORER',
        hudLine: `You snapped my Erasmus Dream with ${gel.name} (${totalShots} shots, ${developedCount} developed). Your Film Lab Receipt in Contact is ready!`,
        receiptTitle: 'FILM LAB PROFILE: ERASMUS DREAMER',
        emailDraft: `Hi Şimal! I snapped a Polaroid of your Erasmus Dream with the ${gel.name} lens filter on your camera portfolio. Let’s talk travel, photography & creative projects!`,
      };
    }
    if (fav === 'spatial') {
      return {
        badge: '♪ INTERACTIVE CODE SHOOTER',
        hudLine: `You photographed Spatial Resonator with ${gel.name} (${totalShots} shots). I printed an Interactive Media Film Lab Receipt in Contact!`,
        receiptTitle: 'FILM LAB PROFILE: INTERACTIVE MEDIA HUNTER',
        emailDraft: `Hi Şimal! I snapped your Spatial Resonator scene with the ${gel.name} filter and explored your NMED 3203 work. I’d love to connect!`,
      };
    }
    if (fav === 'cinema') {
      return {
        badge: '🎬 CINEMA & 35MM LOVER',
        hudLine: `You framed my Photography & Cinema world using ${gel.name} (${totalShots} shots). Check your custom Film Lab Receipt below!`,
        receiptTitle: 'FILM LAB PROFILE: CINEMA & 35MM KINDRED SPIRIT',
        emailDraft: `Hi Şimal! I loved photographing your Cinema & 35mm scene using the ${gel.name} gel filter. Let’s trade film recommendations and photography stories!`,
      };
    }
    if (fav === 'experience') {
      return {
        badge: '★ INTERNSHIP & FREELANCE SCOUT',
        hudLine: `You focused on my 2 Internships & Freelance journey with ${gel.name} (${totalShots} shots). Your Film Lab Receipt in Contact is customized!`,
        receiptTitle: 'FILM LAB PROFILE: CREATIVE COLLABORATOR',
        emailDraft: `Hi Şimal! I explored your internships (Ulusal Staj Programı + studio work) and freelance path through your camera viewfinder and would love to reach out.`,
      };
    }
    if (fav === 'origin') {
      return {
        badge: '◉ DÜZCE → İZMİR STORYTELLER',
        hudLine: `You captured my Düzce → Yaşar University (#4,185 YKS) story with ${gel.name} (${totalShots} shots)!`,
        receiptTitle: 'FILM LAB PROFILE: STORY COLLECTOR',
        emailDraft: `Hi Şimal! I loved snapping your Düzce to İzmir Yaşar University story through your colorful camera viewfinder.`,
      };
    }
    return {
      badge: '◉ VIEWFINDER READY · AIM & SNAP',
      hudLine: `Aim the colorful camera viewfinder across my 5 life scenes, pick a lens gel (${gel.name}), and press [◉ SNAP] to eject a developing Polaroid!`,
      receiptTitle: 'FILM LAB PROFILE: FIRST-TIME VISITOR',
      emailDraft: 'Hi Şimal! I just visited your Colorful Analog Camera & Polaroid portfolio and wanted to say hello.',
    };
  },
};
