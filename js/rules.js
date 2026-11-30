/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · LIVING COLLAGE STUDIO · RULES.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2: Premise Synthesis
   Combines three premises from the IMA Lab into one interdependent promise:
     1) AGENCY (Premise 01)      → visitor stamps cutouts, drags stickers,
                                   switches palettes, & filters/reorders cards
     2) TEMPORALITY (Premise 04) → dwell time & bloom actions grow the
                                   Forest & Travel Collage Journal (0%→100%)
     3) RECIPROCITY (Premise 02) → studio observes how visitor interacts &
                                   stamps a personalized Contact Postcard
   ========================================================================= */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;

const RULES = {

  // -----------------------------------------------------------------------
  // PREMISE 01 · AGENCY — Rate-limit check, cutout motion & portfolio filter
  // -----------------------------------------------------------------------
  canPerformAction(nowMs, lastActionMs) {
    const cd = CONFIG.limits.actionCooldownMs;
    if (cd <= 0) return { ok: true, waitMs: 0 };
    const elapsed = nowMs - lastActionMs;
    if (elapsed >= cd) return { ok: true, waitMs: 0 };
    return { ok: false, waitMs: cd - elapsed };
  },

  cutoutVelocityMultiplier(bloomRatio) {
    // Cutouts drift gently at start and gain lively energy as the collage blooms
    return CONFIG.agency.cutoutDriftSpeed * lerp(0.8, 1.35, bloomRatio);
  },

  filterMatchesCard(activeFilter, cardCategory) {
    if (!activeFilter || activeFilter === 'all') return true;
    return cardCategory === activeFilter;
  },

  // -----------------------------------------------------------------------
  // PREMISE 04 · TEMPORALITY — Forest & Travel Journal Bloom Over Time
  // -----------------------------------------------------------------------
  bloomRatio(elapsedSec) {
    const full = Math.max(1, CONFIG.temporality.fullBloomSeconds);
    return clamp(elapsedSec / full, 0, 1);
  },

  bloomStage(ratio) {
    const t = CONFIG.temporality;
    if (ratio < t.stage1Threshold) {
      return {
        index: 1,
        badge: 'STAGE 1/3 · PAPER SEED',
        title: 'First Encounter · Fresh Paper Cutouts',
        note: 'Stay a little longer—or click [🌱 Bloom Time +5s]—to watch my forest studio journal sprout new botanical layers.',
      };
    }
    if (ratio < t.stage2Threshold) {
      return {
        index: 2,
        badge: 'STAGE 2/3 · SPROUTING ZINE',
        title: 'Growing Collage · Travel & Studio Layers Active',
        note: 'The collage is blooming! Keep exploring or stamp more cutouts to reach 85% and unlock my secret Forest Studio note.',
      };
    }
    return {
      index: 3,
      badge: 'STAGE 3/3 · FULL FOREST BLOOM',
      title: '100% Forest Studio Unlocked!',
      note: '🌲 Secret Note Unlocked: “My biggest dream is to travel the world with one backpack and run my own communication studio from a house in the middle of a forest—thank you for spending time in my world!”',
    };
  },

  // -----------------------------------------------------------------------
  // PREMISE 02 · RECIPROCITY — Studio notices visitor style & replies
  // -----------------------------------------------------------------------
  visitorArchetype(counts) {
    const entries = [
      ['maker', counts.maker || 0],
      ['explorer', counts.explorer || 0],
      ['story', counts.story || 0],
    ];
    entries.sort((a, b) => b[1] - a[1]);
    if (entries[0][1] < CONFIG.reciprocity.memoryThreshold) return 'newcomer';
    return entries[0][0];
  },

  dialogueReply(state) {
    const pct = Math.round(RULES.bloomRatio(state.bloomSec) * 100);
    const kind = RULES.visitorArchetype(state.counts);

    if (kind === 'maker') {
      return {
        tag: 'RECIPROCITY · CO-COLLAGE ARTIST',
        whisper: `You stamped & rearranged ${state.counts.maker} collage pieces on my wall (${pct}% bloomed)! I stamped your Contact Postcard below as a Co-Collage Artist.`,
        stampTitle: '★ STAMPED: CO-COLLAGE MAKER',
        postcardText: 'Hi Şimal! I had fun stamping paper cutouts and remixing stickers on your Living Collage Wall. Let’s create something together!',
      };
    }
    if (kind === 'explorer') {
      return {
        tag: 'RECIPROCITY · PROJECT & CODE EXPLORER',
        whisper: `You explored my NMED 3203 projects & Spatial Resonator (${pct}% bloomed)! I stamped your Contact Postcard below for Interactive Media.`,
        stampTitle: '★ STAMPED: INTERACTIVE MEDIA EXPLORER',
        postcardText: 'Hi Şimal! I explored Spatial Resonator (/premise-remix/) and your portfolio cards. I’d love to talk about interactive media and design!',
      };
    }
    if (kind === 'story') {
      return {
        tag: 'RECIPROCITY · STORY & FOREST FRIEND',
        whisper: `You explored my journey from Düzce to Yaşar University (YKS #4,185) and my forest-house dream (${pct}% bloomed)! Check your custom Postcard below.`,
        stampTitle: '★ STAMPED: FOREST & BACKPACK FRIEND',
        postcardText: 'Hi Şimal! Reading your story from Düzce to Yaşar University New Media and your one-backpack forest studio dream really resonated with me!',
      };
    }
    return {
      tag: 'PROMISE · AGENCY × TEMPORALITY × RECIPROCITY',
      whisper: `Welcome! Stamp cutouts on my collage canvas, drag paper stickers, or switch mood palettes (${pct}% bloomed)—this studio remembers what you touch.`,
      stampTitle: '★ STAMPED: FIRST ENCOUNTER VISITOR',
      postcardText: 'Hi Şimal! I just visited your interactive risograph collage portfolio and wanted to say hello.',
    };
  },
};
