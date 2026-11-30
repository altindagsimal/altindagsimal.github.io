/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · LIVING COLLAGE STUDIO · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every number, speed, limit, threshold, and colour palette lives in CONFIG
   so any rule can be modified on the spot during the live presentation.
   ========================================================================= */
const CONFIG = {

  // ---------- 1. PREMISE 01 · AGENCY (COLLAGE CANVAS & PARTICIPATION) ----
  agency: {
    initialCutouts: 14,       // number of paper cutouts on the p5.js collage canvas at start
    maxCutouts: 36,           // maximum paper cutouts on the canvas
    cutoutDriftSpeed: 0.75,   // base floating speed of p5.js collage cutouts
    cursorMagnetPx: 140,      // how far the cursor gently attracts/rotates nearby cutouts
    cardTiltDeg: 4,           // 3D tilt angle when hovering project & story cards
    defaultPalette: 'risograph', // 'risograph' | 'forest' | 'sunset' | 'midnight'
    defaultFilter: 'all',     // 'all' | 'interactive' | 'visual' | 'photo'
  },

  // ---------- 2. PREMISE 04 · TEMPORALITY (FOREST & TRAVEL BLOOM) --------
  temporality: {
    fullBloomSeconds: 28,     // seconds of visit time needed for 0% -> 100% Forest Journal Bloom
    bloomBoostSec: 5,         // +seconds added each time visitor clicks [🌱 Bloom +5s / T]
    passiveRateMul: 1.0,      // 1.0 = normal speed, 0.5 = twice as slow, 2.0 = twice as fast
    activeMakerMul: 1.8,      // blooms faster while visitor actively stamps or drags stickers
    stage1Threshold: 0.34,    // 0..34%  = Stage 1: First Paper Sketch
    stage2Threshold: 0.85,    // 34..85% = Stage 2: Sprouting Forest Collage
    // >= 85%                 = Stage 3: Full Forest Studio Bloom (Secret Note Unlocked!)
  },

  // ---------- 3. PREMISE 02 · RECIPROCITY (DIALOGUE & POSTCARD STAMP) ----
  reciprocity: {
    responseDelayMs: 100,     // ms delay before studio dialogue & postcard respond
    memoryThreshold: 2,       // interactions needed before site names visitor's explorer style
    autoStampPostcard: true,  // true = automatically updates Contact Postcard stamp & message
  },

  // ---------- 4. LIMITS / COOLDOWNS (FOR LIVE-CHANGE DEMO) ---------------
  limits: {
    actionCooldownMs: 0,      // minimum ms between actions (set to 1000 for 1s rate limit)
  },

  // ---------- 5. RISOGRAPH COLLAGE MOOD PALETTES -------------------------
  palettes: {
    risograph: {
      name: 'Pop Risograph',
      bg: '#FAF6EE',
      card: '#FFFFFF',
      ink: '#141210',
      accent1: '#FF4D2E', // Poppy Red-Orange
      accent2: '#FFB800', // Sunny Yellow
      accent3: '#2454FF', // Cobalt Blue
      accent4: '#14B866', // Emerald Mint
      accent5: '#FF85A2', // Bubblegum Pink
    },
    forest: {
      name: 'Forest Studio',
      bg: '#F2F7F1',
      card: '#FFFFFF',
      ink: '#102015',
      accent1: '#14B866',
      accent2: '#FFB800',
      accent3: '#1F6E43',
      accent4: '#FF6B4A',
      accent5: '#84D9A0',
    },
    sunset: {
      name: 'Backpack Sunset',
      bg: '#FFF4EC',
      card: '#FFFFFF',
      ink: '#1E1114',
      accent1: '#FF4D2E',
      accent2: '#FF85A2',
      accent3: '#FFB800',
      accent4: '#7A28FF',
      accent5: '#14B866',
    },
    midnight: {
      name: 'Night Zine',
      bg: '#161426',
      card: '#221F38',
      ink: '#FAF6EE',
      accent1: '#FFB800',
      accent2: '#FF85A2',
      accent3: '#14B866',
      accent4: '#5278FF',
      accent5: '#FF4D2E',
    },
  },
};
