/* =========================================================================
   ESMA ŞİMAL ALTINDAĞ · PERSONAL STUDIO WEBSITE · CONFIG
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every number, speed, limit, threshold, and palette value lives in CONFIG
   so any rule can be modified on the spot during the live demo (either in
   this file or via the in-app </> CODE [E] editor).
   ========================================================================= */
const CONFIG = {

  // ---------- 1. IDENTITY & INTERACTION PROMISE --------------------------
  identity: {
    title: "Hi! I’m Şimal",
    monogram: "SA",
    promiseLine: "Open my envelope, rearrange my scrapbook stamps, wind & develop my 35mm Kodak 400 film over time, and watch my studio reply to what catches your eye.",
  },

  // ---------- 2. PREMISE 01 · AGENCY (PARTICIPATION & LIMITS) ------------
  agency: {
    envelopeOpenOnStart: false, // false = starts closed until visitor opens it
    stampDragScale: 1.08,       // scale boost when dragging a scrapbook stamp
    cardTiltDeg: 5,             // 3D tilt angle (degrees) when hovering project cards
    filmStepPx: 150,            // pixels scrolled per film-reel wind click / arrow key
    defaultFilter: 'all',       // 'all' | 'interactive' | 'poster' | 'photo'
    defaultTVChannel: 1,        // 1..4 on the Retro Red CRT Television
  },

  // ---------- 3. PREMISE 04 · TEMPORALITY (DARKROOM FILM DEVELOPMENT) ----
  temporality: {
    fullDevelopSeconds: 28,     // seconds of visit time needed for 0% -> 100% film development
    agitateBoostSec: 5,         // how many seconds one click on [Agitate Bath / D] adds
    passiveRateMul: 1.0,        // 1.0 = normal speed, 0.5 = twice as slow, 2.0 = twice as fast
    activeHoverMul: 2.2,        // film develops faster while actively inspecting photos
    stage1Threshold: 0.34,      // 0..34%  = Stage 1: Latent Negative (Sepia)
    stage2Threshold: 0.85,      // 34..85% = Stage 2: Chemical Bath Developing
    // >= 85%                   = Stage 3: Fully Developed Print + Forest Secret Unlocked
  },

  // ---------- 4. PREMISE 02 · RECIPROCITY (DIALOGUE & RESPONSE) ----------
  reciprocity: {
    responseDelayMs: 120,       // delay before studio dialogue bar & TV answer visitor action
    autoTuneTV: true,           // true = Retro TV automatically switches channel to match visitor's interest
    memoryThreshold: 2,         // interactions needed before site names visitor's favourite medium
  },

  // ---------- 5.p5.js HERO OP-ART RIBBON WAVE PARAMETERS -----------------
  ribbon: {
    stripes: 18,                // number of black & white optical stripes in the wavy ribbon
    waveSpeed: 0.028,           // base oscillation speed of the p5.js op-art ribbon
    waveAmplitude: 56,          // horizontal curve amplitude in pixels
    cursorInfluence: 0.45,      // how strongly pointer/keyboard bends the ribbon (0..1.5)
    ribbonWidth: 165,           // total width of the striped ribbon in pixels
  },

  // ---------- 6. LIMITS / COOLDOWNS (FOR LIVE-CHANGE DEMO) ---------------
  limits: {
    actionCooldownMs: 0,        // minimum ms between actions (set to 1000 for 1s rate limit)
    maxStampsPinned: 6,         // maximum scrapbook stamps active on the hero desk
  },

  // ---------- 7. SECTION COLOR PALETTE (FROM FIGMA PROTOTYPE) ------------
  colors: {
    heroBg: '#2d1d1c',          // Dark espresso brown (Figma Hero)
    heroAccent: '#f7c8d0',      // Blush pastel pink
    aboutBg: '#630d21',         // Deep burgundy maroon (Figma About Me)
    aboutStripe: '#8ec627',     // Vibrant lime green
    projectsBg: '#f59bb4',      // Soft pastel pink (Figma Projects)
    projectsStripe: '#8c0e1f',  // Deep crimson red
    galleryBg: '#e0a938',       // Warm Kodak mustard yellow (Figma Gallery)
    contactBg: '#0a1e46',       // Deep navy blue (Figma Contact Me)
    tvRed: '#d72626',           // Retro portable CRT TV red
  },
};
