/* =========================================================================
   ŞİMAL ALTINDAĞ · CLEAN ANALOG CAMERA & POLAROID STUDIO · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 – Assignment 2 ("Getting to know you. What does the site promise?")
   Every tunable speed, time threshold, lens gel, and limit lives here for
   fast live edits during the presentation.
   ========================================================================= */
const CONFIG = {

  // ---------- 1. PREMISE 01 · AGENCY (CAMERA VIEWFINDER & SHUTTER) -------
  camera: {
    defaultSceneIndex: 0,     // 0=Düzce→İzmir, 1=Internships, 2=Photo & Film, 3=Spatial Resonator
    defaultGel: 'coral',      // 'coral' | 'gold' | 'cobalt' | 'mint'
    panSpeed: 0.14,           // viewfinder transition smoothness
    zoomScale: 1.0,           // optical lens zoom factor (0.75..1.5)
    grainAmount: 14,          // floating bokeh light spots inside viewfinder
    flashDurationMs: 220,     // shutter flash duration
    maxPolaroids: 4,          // max prints shown cleanly in a single row
  },

  // ---------- 2. PREMISE 04 · TEMPORALITY (POLAROID DEVELOPMENT) ---------
  temporality: {
    developSeconds: 12,       // seconds for an ejected Polaroid to develop from 0% -> 100%
    shakeBoostSec: 4,         // +seconds added when visitor clicks/shakes a Polaroid (or presses [S])
    passiveRateMul: 1.0,      // 1.0 = normal speed, 0.5 = twice as slow, 2.0 = twice as fast
    captionRevealAt: 0.55,    // 55% development reveals the handwritten note
  },

  // ---------- 3. PREMISE 02 · RECIPROCITY (CONTACT MESSAGE TAILORING) ----
  reciprocity: {
    responseDelayMs: 100,     // ms before status & contact message update
    autoUpdateContact: true,  // true = automatically updates Contact badge & email draft
  },

  // ---------- 4. LIMITS / RATE CONTROL (FOR LIVE-CHANGE DEMO) ------------
  limits: {
    shutterCooldownMs: 0,     // minimum ms between shutter clicks (set to 1500 for 1.5s limit)
  },

  // ---------- 5. FOUR COLOR-GEL LENS FILTERS -----------------------------
  gels: {
    coral: {
      name: 'Coral',
      tint: 'rgba(255, 107, 107, 0.22)',
      accent: '#FF5E62',
    },
    gold: {
      name: 'Warm Gold',
      tint: 'rgba(255, 196, 61, 0.22)',
      accent: '#F59E0B',
    },
    cobalt: {
      name: 'Sky Blue',
      tint: 'rgba(59, 130, 246, 0.22)',
      accent: '#2563EB',
    },
    mint: {
      name: 'Fresh Mint',
      tint: 'rgba(16, 185, 129, 0.20)',
      accent: '#059669',
    },
  },

  // ---------- 6. FOUR CLEAN SCENES INSIDE THE VIEWFINDER -----------------
  scenes: [
    {
      id: 'origin',
      title: 'Düzce → İzmir',
      note: '2023 YKS Sözel #4,185 · Yaşar University New Media (3rd Year)',
    },
    {
      id: 'experience',
      title: 'Internships & Freelance',
      note: 'National Internship Program, a 2nd internship & freelance projects',
    },
    {
      id: 'passions',
      title: 'Photo, Film & Travel',
      note: 'Taking photos, watching films, traveling & colorful design',
    },
    {
      id: 'spatial',
      title: 'Spatial Resonator',
      note: 'NMED 3203 Assignment 1 · Context × Feedback 8×8 synth',
    },
  ],
};
