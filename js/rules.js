/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · PERSONAL STUDIO WEBSITE · RULES
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
   Combines three premises from the IMA Lab into one interdependent promise:
     1) AGENCY (Premise 01)      → visitor chooses, rearranges, filters, winds
     2) TEMPORALITY (Premise 04) → dwell time + darkroom agitation develop film
     3) RECIPROCITY (Premise 02) → site notices what visitor explores & replies
   ========================================================================= */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;

const RULES = {

  // -----------------------------------------------------------------------
  // PREMISE 01 · AGENCY — Visitor control, rate-limit check, & ribbon bend
  // -----------------------------------------------------------------------
  canPerformAction(nowMs, lastActionMs) {
    const cd = CONFIG.limits.actionCooldownMs;
    if (cd <= 0) return { ok: true, waitMs: 0 };
    const elapsed = nowMs - lastActionMs;
    if (elapsed >= cd) return { ok: true, waitMs: 0 };
    return { ok: false, waitMs: cd - elapsed };
  },

  ribbonOffsetAt(yNorm, frameTick, pointerXNorm) {
    const r = CONFIG.ribbon;
    const wave1 = Math.sin(yNorm * Math.PI * 2.2 + frameTick) * r.waveAmplitude;
    const wave2 = Math.cos(yNorm * Math.PI * 4.0 - frameTick * 0.7) * (r.waveAmplitude * 0.35);
    const pull = (pointerXNorm - 0.5) * 220 * r.cursorInfluence * Math.sin(yNorm * Math.PI);
    return wave1 + wave2 + pull;
  },

  filterMatchesCard(activeFilter, cardCategory) {
    if (!activeFilter || activeFilter === 'all') return true;
    return cardCategory === activeFilter;
  },

  // -----------------------------------------------------------------------
  // PREMISE 04 · TEMPORALITY — Darkroom 35mm film chemical development
  // -----------------------------------------------------------------------
  developmentRatio(exposureSec) {
    const full = Math.max(1, CONFIG.temporality.fullDevelopSeconds);
    return clamp(exposureSec / full, 0, 1);
  },

  darkroomStage(devRatio) {
    const t = CONFIG.temporality;
    if (devRatio < t.stage1Threshold) {
      return {
        index: 1,
        code: 'LATENT NEGATIVE',
        label: 'Stage 1/3 · Unexposed 35mm Negative (Stay or press [D] to develop)',
      };
    }
    if (devRatio < t.stage2Threshold) {
      return {
        index: 2,
        code: 'DEVELOPER BATH',
        label: 'Stage 2/3 · Chemical Bath Developing Colours & Secret Notes…',
      };
    }
    return {
      index: 3,
      code: 'FULLY DEVELOPED',
      label: 'Stage 3/3 · Full Kodak 400 Colour + Forest Studio Note Unlocked!',
    };
  },

  filmCssFilter(devRatio) {
    // At 0% development: heavy sepia negative, low saturation, blurred grain
    // At 100% development: crisp, warm Kodak 400 full-colour print
    const sepiaPct = Math.round(lerp(92, 0, devRatio));
    const satPct = Math.round(lerp(38, 112, devRatio));
    const contrastPct = Math.round(lerp(78, 106, devRatio));
    const brightPct = Math.round(lerp(82, 102, devRatio));
    return `sepia(${sepiaPct}%) saturate(${satPct}%) contrast(${contrastPct}%) brightness(${brightPct}%)`;
  },

  // -----------------------------------------------------------------------
  // PREMISE 02 · RECIPROCITY — Studio notices visitor behaviour & answers
  // -----------------------------------------------------------------------
  dominantInterest(counts) {
    const entries = [
      ['interactive', counts.interactive || 0],
      ['poster', counts.poster || 0],
      ['photo', counts.photo || 0],
      ['story', counts.story || 0],
    ];
    entries.sort((a, b) => b[1] - a[1]);
    if (entries[0][1] < CONFIG.reciprocity.memoryThreshold) return 'newcomer';
    return entries[0][0];
  },

  recommendedTVChannel(interest) {
    if (interest === 'interactive') return 2; // CH 2: NMED 3203 & Code Systems
    if (interest === 'poster') return 3;      // CH 3: Social & Club Poster Design
    if (interest === 'photo') return 4;       // CH 4: Analogue 35mm Photography
    return 1;                                 // CH 1: Welcome / Getting to Know Şimal
  },

  dialogueReply(state) {
    const devPct = Math.round(RULES.developmentRatio(state.exposureSec) * 100);
    const interest = RULES.dominantInterest(state.counts);

    if (interest === 'interactive') {
      return {
        badge: 'RECIPROCITY · CODE & SOUND EXPLORER',
        line: `You spent time with Spatial Resonator & my interactive rules (${devPct}% film developed). I tuned the Retro TV to CH 2 for interactive media collaborations!`,
        tvPrompt: 'Hi Şimal! I tried Spatial Resonator and loved how window size and room light reshape the sound. Let’s talk about interactive media!',
      };
    }
    if (interest === 'poster') {
      return {
        badge: 'RECIPROCITY · VISUAL ADVOCACY EXPLORER',
        line: `You inspected ${state.counts.poster} of my Gender Equality Club & community posters (${devPct}% film developed). I tuned the Retro TV to CH 3 for visual design!`,
        tvPrompt: 'Hi Şimal! I explored your Yaşar University Gender Equality Club posters (8 Mart & Cinsiyetsiz Koltuklar) and would love to connect.',
      };
    }
    if (interest === 'photo') {
      return {
        badge: 'RECIPROCITY · ANALOGUE DARKROOM EXPLORER',
        line: `You wound and developed my Kodak 400 35mm film strip to ${devPct}%. I tuned the Retro TV to CH 4 for analogue photography & travel stories!`,
        tvPrompt: 'Hi Şimal! I developed your Kodak 400 film strip in the Gallery. Let’s talk about analogue photography and your one-backpack travel dream!',
      };
    }
    if (interest === 'story') {
      return {
        badge: 'RECIPROCITY · STORY & FOREST DREAM EXPLORER',
        line: `You read my journey from Düzce to Yaşar University (YKS #4,185) and my forest-studio dream (${devPct}% film developed). Say hello on the Retro TV below!`,
        tvPrompt: 'Hi Şimal! Reading your story from Düzce to Yaşar University New Media inspired me—reaching out via your retro red TV!',
      };
    }
    return {
      badge: 'PROMISE · AGENCY × TEMPORALITY × RECIPROCITY',
      line: `Welcome! Open my envelope, drag a scrapbook stamp, inspect a project, or press [D] to develop my 35mm film (${devPct}% developed)—this studio answers how you explore.`,
      tvPrompt: 'Hi Şimal! I just opened your interactive scrapbook portfolio and wanted to say hello.',
    };
  },
};
