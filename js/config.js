/* =========================================================================
   ŞİMAL ALTINDAĞ · 1960s ANALOG DARKROOM LAB · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every tunable timing, chemical rate, safelight mode, camera roll, and limit
   lives here for fast live edits during the presentation.
   ========================================================================= */
const CONFIG = {

  // ---------- 1. PREMISE 01 · AGENCY (DARKROOM LAMP, ENLARGER & TRAY) -----
  darkroom: {
    defaultLightMode: 'red',    // 'red' (Safelight) | 'amber' (Warm Tungsten) | 'white' (Inspection)
    defaultRollIndex: 0,        // 0..4 (5 different vintage camera film rolls)
    rippleIntensity: 1.0,       // p5.js chemical bath wave amplitude (0.3..2.5)
    dustCount: 28,              // floating dust motes in the enlarger light beam
    maxHangingPrints: 5,        // max developed prints clipped onto the clothesline
    enlargerExposureMs: 360,    // duration of the enlarger light exposure flash
  },

  // ---------- 2. PREMISE 04 · TEMPORALITY (CHEMICAL TRAY DEVELOPMENT) -----
  temporality: {
    developSeconds: 10,         // seconds for a dipped sheet to emerge 0% -> 100%
    agitateBoostSec: 3.0,       // +seconds added when visitor rocks/agitates tray ([A] or click)
    passiveRateMul: 1.0,        // 1.0 = normal chemical speed, 0.5 = 2x slower, 2.0 = 2x faster
    captionRevealAt: 0.50,      // 50% development reveals the handwritten archive stamp
  },

  // ---------- 3. PREMISE 02 · RECIPROCITY (FILM LAB ORDER ENVELOPE) -------
  reciprocity: {
    responseDelayMs: 120,       // ms before the Contact lab envelope updates
    autoUpdateContact: true,    // automatically customizes Contact envelope badge & message
  },

  // ---------- 4. LIMITS / RATE CONTROL (FOR LIVE-CHANGE DEMO) -------------
  limits: {
    dipCooldownMs: 0,           // minimum ms between dipping new prints (e.g. 2000 for 2s limit)
  },

  // ---------- 5. THREE VINTAGE DARKROOM LIGHTING MODES --------------------
  lights: {
    red: {
      name: 'Red Safelight',
      short: 'Ruby 640nm',
      accent: '#E04F3E',
      beamColor: 'rgba(224, 79, 62, 0.24)',
      rippleColor: 'rgba(255, 130, 108, 0.55)',
      trayTint: 'rgba(130, 18, 12, 0.42)',
    },
    amber: {
      name: 'Amber Tungsten',
      short: 'Warm 2200K',
      accent: '#E2A336',
      beamColor: 'rgba(226, 163, 54, 0.24)',
      rippleColor: 'rgba(255, 214, 130, 0.55)',
      trayTint: 'rgba(110, 62, 12, 0.34)',
    },
    white: {
      name: 'Inspection Light',
      short: 'Daylight 5500K',
      accent: '#D97742',
      beamColor: 'rgba(255, 248, 232, 0.22)',
      rippleColor: 'rgba(255, 245, 224, 0.55)',
      trayTint: 'rgba(30, 26, 22, 0.16)',
    },
  },

  // ---------- 6. FIVE VINTAGE CAMERA FILM ROLLS (NEGATIVES) ---------------
  rolls: [
    {
      id: 'bio',
      code: 'ROLL 01',
      camera: 'Polaroid SX-70 (1972)',
      title: 'Düzce → İzmir Story',
      caption: '2023 YKS Sözel #4,185 · Yaşar Univ. New Media (3rd Yr) · 2 Internships & Freelance',
      img: 'assets/photos/photo-04-analog-lightleak.jpg',
      actionType: 'section',
      actionTarget: '#about',
      actionLabel: 'Read Full Biography ↓',
    },
    {
      id: 'photos',
      code: 'ROLL 02',
      camera: '35mm Analog SLR',
      title: 'My Photography (7 Frames)',
      caption: 'Original street portraits, 35mm analog light leaks, mirror study & B&W triptych',
      img: 'assets/photos/photo-07-garden-film.jpg',
      actionType: 'gallery',
      actionTarget: 'photos',
      actionLabel: 'Inspect All 7 Photos ↗',
    },
    {
      id: 'brand',
      code: 'ROLL 03',
      camera: 'Medium Format 120',
      title: 'Bağlum & UGR Freelance',
      caption: 'Identity logo, community campaign & Dubai BreakBulk 2026 banners (4 works)',
      img: 'assets/freelance/01-baglum-campaign.jpg',
      actionType: 'gallery',
      actionTarget: 'brand',
      actionLabel: 'Inspect 4 Freelance Works ↗',
    },
    {
      id: 'campaigns',
      code: 'ROLL 04',
      camera: 'Super-8 Poster Press',
      title: 'Düzce Education Posters',
      caption: '5 institutional awareness posters for Düzce İl Millî Eğitim Müdürlüğü',
      img: 'assets/freelance/06-muzeler-haftasi.jpg',
      actionType: 'gallery',
      actionTarget: 'campaigns',
      actionLabel: 'Inspect 5 Campaign Posters ↗',
    },
    {
      id: 'spatial',
      code: 'ROLL 05',
      camera: 'Rolleiflex Twin-Lens',
      title: 'Spatial Resonator (A1)',
      caption: 'NMED 3203 Assignment 1 · Context × Feedback 8×8 interactive synth',
      img: 'assets/slide-spatial-resonator.svg',
      actionType: 'external',
      actionTarget: 'https://altindagsimal.github.io/premise-remix/',
      actionLabel: 'Launch Live Synth ↗',
    },
  ],
};
