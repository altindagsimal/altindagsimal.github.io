# Şimal Altındağ — Personal Website

> **Homepage update, 22 December 2026:** `index.html` is now a new collage-style homepage. The 1960s darkroom version described in sections 1–6 below is kept at [`eski-ana-sayfa.html`](./eski-ana-sayfa.html).

## The New Homepage

- **Files:** `index.html`, `site.css`, `site.js`, `letters.js`. All adjustable numbers are in the `DESIGN` block at the top of `site.js`.
- **In-class assignments:** the five cards are at [`#in-class-assignments`](https://altindagsimal.github.io/#in-class-assignments).
- **AI use note:** I used **Google Antigravity** for the earlier versions of the site and to prepare the first content and Figma assets, and **Claude** for the code and drawings of this version.
- **Examples I rejected or corrected:**
  1. The first new version looked too much like my old Figma midterm. I asked for the same feeling, not a copy, and had it redesigned from my own Pinterest board.
  2. I didn't like how my projects were displayed, so they became framed posters on a wall.
  3. The first cartoon of me looked old and a bit scary. I rejected it and had a cuter one drawn.
  4. The film-strip menu looked too mechanical, so it was rebuilt as cut-out pieces of negatives made from my own photos.
- **Credits:** photographs, posters and texts are mine. Libraries: [GSAP](https://gsap.com/) and [Lenis](https://lenis.dev/) (MIT). Fonts: Special Elite, Abril Fatface, Dela Gothic One, Alfa Slab One and Chonburi (Google Fonts, open licences). In-class assets: **Interactive Media Applications lab., Mert Seven, PhD**.

---

# Previous Homepage: My Darkroom

**Live Personal Website:** `https://altindagsimal.github.io/`  
**Assignment 1 (Spatial Resonator — Dedicated Repository):** [`https://altindagsimal.github.io/premise-remix/`](https://altindagsimal.github.io/premise-remix/) (`github.com/altindagsimal/premise-remix`)  
**Short Project Note (300 words):** [`./PROJECT-NOTE.md`](./PROJECT-NOTE.md)  
**Process Outputs (Wireframe & Evolution):** [`./process/`](./process/README.md)  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)

**One-Line Description:** A full-bleed illustrated 1960s analog darkroom that lets visitors pick up my vintage cameras (35mm SLR, Polaroid, Rolleiflex), inspect my hanging freelance prints, expose film into a live **p5.js** developing tray, and unseal my wax-stamped Contact envelope through **Agency × Temporality × Reciprocity**.

---

## 1. Interaction Promise

> *"Because of **Agency**, visitors can step inside my 1960s darkroom, pull the hanging safelight chain (`Red / Amber / Inspection White`), pick from five vintage camera film rolls (*Polaroid SX-70, 35mm SLR, Medium Format 120, Super-8 Poster Press, Rolleiflex Twin-Lens*), dip photosensitive sheets into the live **p5.js** chemical bath, agitate the liquid, and inspect my designs and photographs on the light-table; because of **Temporality**, each dipped sheet emerges slowly from sepia negative haze (`0%`) into crisp archival detail over `10s` while a vintage GraLab timer ticks and clips finished prints onto the drying line; and because of **Reciprocity**, the studio logs which camera rolls and safelight they preferred and stamps a personalized Film Lab Order Envelope in Contact."*

---

## 2. Premises & Where Each Lives in My Code

| Premise | Behaviour on the Site | Where It Lives in Code | Theory Reading Connected |
| :--- | :--- | :--- | :--- |
| **Premise 01 · Agency** | Pull the brass lamp chain (`L`), switch 5 vintage camera film rolls (`←`/`→`), dip prints (`Space`), agitate the chemical bath (`A` or click tray), filter project cards, and inspect all 9 freelance designs & 7 original photos in the fullscreen lightbox. Bounded by `CONFIG.limits.dipCooldownMs`. | [`js/rules.js`](./js/rules.js) (`RULES.canDipPrint`, `RULES.slideMatchesFilter`) & [`js/main.js`](./js/main.js) (`setLightMode`, `selectRoll`, `dipCurrentRoll`, `agitateTray`) | **Shneiderman (1983)** — *Direct Manipulation* |
| **Premise 04 · Temporality** | Each dipped sheet starts hazy (`0%`) and emerges into archival contrast over `CONFIG.temporality.developSeconds` (`10s`), revealing its caption at `50%`, ticking down the GraLab dial, and clipping onto the overhead clothesline at `100%`. Agitating adds `+3s`. | [`js/config.js`](./js/config.js) (`CONFIG.temporality`) & [`js/rules.js`](./js/rules.js) (`RULES.developmentRatio`, `RULES.printCssFilter`, `RULES.captionOpacity`) | **Hallnäs & Redström (2001)** — *Slow Technology* |
| **Premise 02 · Reciprocity** | Tracks which camera rolls and lighting mode the visitor used most, updating the Darkroom Log card and stamping a tailored **Film Lab Order Envelope** & email draft in Contact. | [`js/config.js`](./js/config.js) (`CONFIG.reciprocity`) & [`js/rules.js`](./js/rules.js) (`RULES.dominantRoll`, `RULES.reciprocityEnvelope`) | **Dubberly, Pangaro & Haque (2009)** — *What is interaction?* |

---

## 3. JavaScript Libraries Chosen with the Interaction Atlas

- **Atlas Clusters Explored:** *Creative Coding / 2D Canvas* and *Animation & Motion*.
- **Libraries Chosen:**
  1. **p5.js (`1.9.4`)** — Powers the live chemical bath surface inside the developer tray (`initDarkroomCanvas` in [`js/main.js`](./js/main.js)), drawing reactive concentric liquid ripples on cursor movement/dips/agitation, translucent safelight bath tint, overhead enlarger light beam, and floating dust motes.
  2. **GSAP (`3.12.5`)** — Powers the overhead pull-chain lamp swing, warm enlarger exposure flash, submerged sheet rocking when agitated, clothespin entrance on the drying line, and project filter transitions.
- **Library Considered and Rejected:**
  - **Three.js** — I compared Three.js against p5.js and GSAP in the Interaction Atlas. I rejected Three.js because heavy 3D WebGL meshes clashed with my warm, tactile 1960s archival print aesthetic and made quick live-code edits harder to inspect.

---

## 4. Repository & Course Project Organisation

```text
altindagsimal.github.io/
├── index.html                  # Home page (1960s Darkroom Hero + all 6 required sections + </> Code [E])
├── style.css                   # Vintage darkroom atmosphere (Red/Amber/White lamp modes & archival paper)
├── README.md                   # Documentation, Atlas comparison, credits & AI use note
├── PROJECT-NOTE.md             # 300-word project note (Promise, Premises & Theory, Libraries, Testing)
├── js/
│   ├── config.js               # All tunable darkroom timing, ripple, lamp, roll & cooldown constants
│   ├── rules.js                # Pure rule functions for Agency, Temporality & Reciprocity
│   ├── main.js                 # p5.js chemical tray, GSAP darkroom physics, lightbox & live code drawer
│   └── vendor-fallback.js      # Offline fallback shim when opened without internet
├── assets/                     # Illustrated darkroom scene, freelance designs & photographs
│   ├── darkroom-room.jpg       # 1376×768 vintage illustrated 1960s darkroom interior
│   ├── freelance/              # 9 original freelance, logo, event & Düzce campaign poster designs
│   ├── photos/                 # 7 original street, portrait & 35mm analog film photographs
│   └── slide-spatial-resonator.svg
├── process/                    # Captioned wireframe & prototype evolution diagrams
│   ├── README.md
│   ├── 01-wireframe-camera-flow.svg
│   └── 02-prototype-evolution.svg
└── (premise-remix lives in its own repository: github.com/altindagsimal/premise-remix → altindagsimal.github.io/premise-remix/)
```

---

## 5. AI Use Note

I used an AI coding assistant (Google Antigravity) to help build the `p5.js` chemical bath ripple canvas, wire the GSAP lamp/tray/clothesline physics, and structure the tunable rules in `js/config.js` and `js/rules.js`.

**Examples where I rejected or corrected what the AI produced:**
1. **Rejecting standard scrolling portfolio layouts in favor of a living darkroom world:** Earlier iterations still looked like ordinary white webpages with a small widget on the side. I rejected those layouts and redirected the whole site into a full-screen 1960s vintage analog darkroom featuring five distinct camera film rolls, a pull-chain safelight, a chemical developer tray, and a hanging clothesline.
2. **Replacing placeholders with my real work and authentic biography:** I replaced all generic copy with my real story (from Düzce, 2023 YKS Sözel rank 4,185th, 3rd-year student at İzmir Yaşar University New Media and Communication, two internships, freelance work, and love of photography, film, and travel), removed personal details I chose not to publish, and populated the portfolio with my 9 real freelance designs and 7 original photographs.
3. **Making temporal development unmistakable after testing:** When a classmate initially missed that pale prints were developing over time, I added the live circular GraLab countdown timer, chemical bath ripples, and tray agitation (`[A]`).

---

## 6. Credits

- **Concept, Personal Story, Photography & Freelance Designs:** Şimal Altındağ (`@altindagsimal`).
- **Course Framework, Lab Examples & Interaction Atlas:** Mert Seven, PhD — *NMED 3203 Interactive Media Applications* ([IMA Lab](https://mertseven.com/ima/lab/bibliography.html)).
- **JavaScript Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1) and [GSAP](https://gsap.com/) via cdnjs.
