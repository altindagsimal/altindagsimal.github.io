/* =========================================================================
   ŞİMAL ALTINDAĞ · COLORFUL ANALOG CAMERA & POLAROID STUDIO · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every tunable speed, time threshold, lens gel, and limit lives here so
   any rule can be changed live during the presentation (in this file or
   via the in-app </> Live Code [E] panel).
   ========================================================================= */
const CONFIG = {

  // ---------- 1. PREMISE 01 · AGENCY (CAMERA VIEWFINDER & SHUTTER) -------
  camera: {
    defaultSceneIndex: 0,     // 0=Düzce→İzmir, 1=Internships, 2=Cinema/Photo, 3=Spatial, 4=Erasmus
    defaultGel: 'coral',      // 'coral' | 'gold' | 'cobalt' | 'mint'
    panSpeed: 0.12,           // smoothness of viewfinder panning (0.04 = slow, 0.35 = snappy)
    zoomScale: 1.0,           // lens zoom multiplier inside p5.js viewfinder (0.75..1.5)
    grainAmount: 18,          // floating film-dust/bokeh particles inside viewfinder
    flashDurationMs: 260,     // duration of the white camera shutter flash
    maxPolaroids: 6,          // max prints on the Polaroid developing tray
  },

  // ---------- 2. PREMISE 04 · TEMPORALITY (POLAROID CHEMICAL DEVELOPMENT) -
  temporality: {
    developSeconds: 16,       // seconds for an ejected Polaroid to develop from 0% -> 100%
    shakeBoostSec: 4,         // +seconds added when visitor clicks/shakes a Polaroid (or presses [S])
    passiveRateMul: 1.0,      // 1.0 = normal speed, 0.5 = twice as slow, 2.0 = twice as fast
    captionRevealAt: 0.65,    // 65% development reveals the handwritten story note on the Polaroid
  },

  // ---------- 3. PREMISE 02 · RECIPROCITY (FILM LAB RECEIPT & DIALOGUE) --
  reciprocity: {
    responseDelayMs: 120,     // delay before viewfinder HUD & Contact Film Lab reply
    autoUpdateReceipt: true,  // true = automatically updates Contact Film Lab Receipt & email draft
  },

  // ---------- 4. LIMITS / RATE CONTROL (FOR LIVE-CHANGE DEMO) ------------
  limits: {
    shutterCooldownMs: 0,     // minimum ms between shutter clicks (set to 1500 for 1.5s film wind delay)
  },

  // ---------- 5. FOUR COLOR-GEL LENS FILTERS -----------------------------
  gels: {
    coral: {
      name: 'Coral Sunset',
      code: 'GEL-01 CORAL',
      tint: 'rgba(255, 71, 87, 0.24)',
      accent: '#FF4757',
      leak: '#FFBE0B',
      iso: 'ISO 400 · WARM',
    },
    gold: {
      name: 'Kodak Gold',
      code: 'GEL-02 GOLD',
      tint: 'rgba(255, 190, 11, 0.24)',
      accent: '#FFBE0B',
      leak: '#FF4757',
      iso: 'ISO 200 · SUNNY',
    },
    cobalt: {
      name: 'Aegean Cobalt',
      code: 'GEL-03 COBALT',
      tint: 'rgba(46, 107, 255, 0.24)',
      accent: '#2E6BFF',
      leak: '#06D6A0',
      iso: 'ISO 800 · CINEMA',
    },
    mint: {
      name: 'Mint Retro',
      code: 'GEL-04 MINT',
      tint: 'rgba(6, 214, 160, 0.22)',
      accent: '#06D6A0',
      leak: '#A855F7',
      iso: 'ISO 400 · FRESH',
    },
  },

  // ---------- 6. FIVE AIMABLE SCENES INSIDE THE VIEWFINDER ---------------
  scenes: [
    {
      id: 'origin',
      shortTitle: 'Düzce → İzmir',
      tag: 'SCENE 01 · ORIGIN & UNI',
      caption: 'Düzce to İzmir · 2023 YKS Sözel #4,185 · Yaşar Univ. New Media (3rd Year)',
      secretNote: 'Started in Düzce, ranked 4,185th in YKS Sözel (2023), now a 3rd-year New Media & Communication student in İzmir!',
      bgA: '#1B4332',
      bgB: '#2E6BFF',
      accent: '#FFBE0B',
    },
    {
      id: 'experience',
      shortTitle: '2 Internships + Freelance',
      tag: 'SCENE 02 · EXPERIENCE',
      caption: 'National Internship Program + 2nd Internship & Freelance Design Projects',
      secretNote: 'Completed one internship via Ulusal Staj Programı, a second through my own network, plus freelance creative works!',
      bgA: '#3A0CA3',
      bgB: '#FF4757',
      accent: '#06D6A0',
    },
    {
      id: 'cinema',
      shortTitle: 'Photography & Cinema',
      tag: 'SCENE 03 · PASSIONS',
      caption: 'Capturing everyday moments on camera, watching films & colorful design',
      secretNote: 'Photography, watching films, and bold colorful visual storytelling are what energize every project I make.',
      bgA: '#B5174E',
      bgB: '#FFBE0B',
      accent: '#FBF7F0',
    },
    {
      id: 'spatial',
      shortTitle: 'Spatial Resonator',
      tag: 'SCENE 04 · NMED 3203',
      caption: 'Assignment 1 · 8×8 Musical Sequencer shaped by window size & room light',
      secretNote: 'My NMED 3203 interactive sound app (/premise-remix/) combines Context × Feedback in an 8×8 grid!',
      bgA: '#141B41',
      bgB: '#06D6A0',
      accent: '#FF4757',
    },
    {
      id: 'erasmus',
      shortTitle: 'Erasmus Dream',
      tag: 'SCENE 05 · NEXT STOP',
      caption: 'My nearest dream: Travelling Europe on Erasmus with my camera in hand!',
      secretNote: 'Next chapter on my film roll: going on Erasmus, exploring new cities, and shooting every street in vibrant color!',
      bgA: '#004E89',
      bgB: '#FF6B6B',
      accent: '#FFBE0B',
    },
  ],
};
