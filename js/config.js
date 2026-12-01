/* =========================================================================
   MY DARKROOM · ŞİMAL ALTINDAĞ · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every tunable timing, chemical bath speed, safelight mode, camera roll, and
   cooldown limit lives here for fast live edits during my presentation.
   ========================================================================= */
const CONFIG = {

  // ---------- 1. PREMISE 01 · AGENCY (ROOM LAMP, ENLARGER & TRAY) ---------
  darkroom: {
    defaultLightMode: 'amber',  // 'red' (Ruby Safelight) | 'amber' (1960s Warm Glow) | 'white' (Inspection)
    defaultRollIndex: 0,        // 0..4 (five film rolls I develop in my darkroom)
    rippleIntensity: 1.0,       // p5.js chemical bath wave strength (0.3..2.5)
    dustCount: 34,              // floating dust motes in the ceiling lamp beam
    enlargerExposureMs: 360,    // enlarger flash duration when dipping a sheet
  },

  // ---------- 2. PREMISE 04 · TEMPORALITY (CHEMICAL TRAY DEVELOPMENT) -----
  temporality: {
    developSeconds: 10,         // seconds for the submerged print to emerge 0% -> 100%
    agitateBoostSec: 3.0,       // +seconds added when clicking/agitating tray ([A])
    passiveRateMul: 1.0,        // 1.0 = normal speed, 0.5 = 2x slower, 2.0 = 2x faster
    captionRevealAt: 0.50,      // 50% reveals the developed print note
  },

  // ---------- 3. PREMISE 02 · RECIPROCITY (WAX-SEALED CONTACT ENVELOPE) ---
  reciprocity: {
    responseDelayMs: 120,       // ms before the wax-sealed Contact envelope updates
    autoUpdateContact: true,    // automatically customizes Contact stamp & email draft
  },

  // ---------- 4. LIMITS / RATE CONTROL (FOR LIVE-CHANGE DEMO) -------------
  limits: {
    dipCooldownMs: 0,           // minimum ms between enlarger exposures (e.g. 2000 for 2s limit)
  },

  // ---------- 5. THREE VINTAGE ROOM LIGHTING MODES ------------------------
  lights: {
    amber: {
      name: 'Warm Darkroom',
      short: '2200K Warm',
      roomFilter: 'brightness(1.0) contrast(1.04) saturate(1.04)',
      beamColor: 'rgba(255, 186, 82, 0.16)',
      rippleColor: 'rgba(255, 220, 145, 0.65)',
      dustColor: 'rgba(255, 232, 185, 0.36)',
    },
    red: {
      name: 'Red Safelight',
      short: 'Ruby 640nm',
      roomFilter: 'brightness(0.84) contrast(1.12) sepia(55%) hue-rotate(-36deg) saturate(2.1)',
      beamColor: 'rgba(235, 58, 42, 0.22)',
      rippleColor: 'rgba(255, 128, 108, 0.65)',
      dustColor: 'rgba(255, 170, 155, 0.34)',
    },
    white: {
      name: 'Inspection Light',
      short: 'Daylight 5500K',
      roomFilter: 'brightness(1.16) contrast(1.02) saturate(0.95)',
      beamColor: 'rgba(255, 250, 238, 0.14)',
      rippleColor: 'rgba(255, 248, 230, 0.7)',
      dustColor: 'rgba(255, 252, 240, 0.32)',
    },
  },

  // ---------- 6. FIVE CAMERA ROLLS DEVELOPED IN MY CERAMIC TRAY -----------
  rolls: [
    {
      id: 'photos',
      camera: '35mm Silver SLR',
      title: 'My Photography (7 Frames)',
      note: 'Street portraits, 35mm light leaks & B&W studies',
      img: 'assets/photos/photo-07-garden-film.jpg',
      actionType: 'gallery',
      actionTarget: 'photos',
    },
    {
      id: 'bio',
      camera: 'Vintage Polaroid',
      title: 'About Me · Düzce → İzmir',
      note: '2023 YKS Sözel #4,185 · Yaşar Univ. New Media (3rd Yr)',
      img: 'assets/photos/photo-04-analog-lightleak.jpg',
      actionType: 'drawer',
      actionTarget: 'about',
    },
    {
      id: 'brand',
      camera: 'Freelance Prints',
      title: 'Bağlum Öğretmenleri & UGR',
      note: 'Identity logo, community campaign & Dubai event banners',
      img: 'assets/freelance/01-baglum-campaign.jpg',
      actionType: 'gallery',
      actionTarget: 'brand',
    },
    {
      id: 'campaigns',
      camera: 'Poster Archive',
      title: 'Düzce Education Posters (5)',
      note: 'Awareness & cultural posters for Düzce İl MEM',
      img: 'assets/freelance/06-muzeler-haftasi.jpg',
      actionType: 'gallery',
      actionTarget: 'campaigns',
    },
    {
      id: 'spatial',
      camera: 'Rolleiflex Twin-Lens',
      title: 'Spatial Resonator (Assignment 1)',
      note: 'Context × Feedback 8×8 interactive synth',
      img: 'assets/slide-spatial-resonator.svg',
      actionType: 'external',
      actionTarget: 'https://altindagsimal.github.io/premise-remix/',
    },
  ],
};
