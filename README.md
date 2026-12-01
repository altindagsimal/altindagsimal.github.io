# Şimal Altındağ — Colorful Analog Camera & Polaroid Studio

**Live Personal Website:** `https://altindagsimal.github.io/`  
**Assignment 1 (Spatial Resonator — Dedicated Repository):** [`https://altindagsimal.github.io/premise-remix/`](https://altindagsimal.github.io/premise-remix/) (`github.com/altindagsimal/premise-remix`)  
**Short Project Note (300 words):** [`./PROJECT-NOTE.md`](./PROJECT-NOTE.md)  
**Process Outputs (Wireframe & Simplification):** [`./process/`](./process/README.md)  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)

**One-Line Description:** A clean, colorful analog camera viewfinder and developing Polaroid studio that introduces my journey from Düzce to İzmir Yaşar University New Media, my two internships, freelance work, love of photography, film, and travel, and my NMED 3203 projects through **Agency × Temporality × Reciprocity**.

---

## 1. Interaction Promise

> *"Because of **Agency**, visitors can step through four illustrated chapters of my life inside my colorful camera viewfinder, switch four color-gel lens filters, press **Snap Photo** to eject live Polaroids, and filter my project cards; because of **Temporality**, each ejected Polaroid starts hazy (`0%`) and develops into vivid full color over `12s` (or faster when clicked/shaken) while revealing a handwritten note; and because of **Reciprocity**, my Contact section tracks which scenes and lens filter they photographed most and updates the badge and email draft to match—showing that I combine photography, cinema, travel, and colorful interactive design."*

---

## 2. Premises & Where Each Lives in My Code

| Premise | Behaviour on the Site | Where It Lives in Code | Theory Reading Connected |
| :--- | :--- | :--- | :--- |
| **Premise 01 · Agency** | Visitors step between 4 live **p5.js** scenes (`‹`/`›` buttons or `←`/`→` keys), switch 4 color-gel lens filters (*Coral, Warm Gold, Sky Blue, Fresh Mint*), press **`◉ Snap Photo`** (`Space`) to eject live Polaroids, click/shake prints (`S`), and filter project cards. Bounded by `CONFIG.limits.shutterCooldownMs`. | [`js/rules.js`](./js/rules.js) (`RULES.canSnap`, `RULES.slideMatchesFilter`) & [`js/main.js`](./js/main.js) (`initViewfinder`, `setColorGel`, `snapPolaroid`) | **Shneiderman (1983)** — *Direct Manipulation* |
| **Premise 04 · Temporality** | Every ejected Polaroid emerges hazy (`0%`) and chemically develops into vivid full color over `CONFIG.temporality.developSeconds` (`12s`), revealing its personal caption starting at `55%`. Clicking any Polaroid (or pressing `S`) shakes it and adds `+4s` of development. | [`js/config.js`](./js/config.js) (`CONFIG.temporality`) & [`js/rules.js`](./js/rules.js) (`RULES.developmentRatio`, `RULES.polaroidCssFilter`, `RULES.captionOpacity`) | **Hallnäs & Redström (2001)** — *Slow Technology* |
| **Premise 02 · Reciprocity** | Across the site, `RULES.reciprocityProfile` tracks which scenes and color-gel filter the visitor photographed most, then updates the status pill and pre-written email draft inside the Contact section. | [`js/config.js`](./js/config.js) (`CONFIG.reciprocity`) & [`js/rules.js`](./js/rules.js) (`RULES.dominantScene`, `RULES.reciprocityProfile`) | **Dubberly, Pangaro & Haque (2009)** — *What is interaction?* |

---

## 3. JavaScript Libraries Chosen with the Interaction Atlas

- **Atlas Clusters Explored:** *Creative Coding / 2D Canvas* and *Animation & Motion*.
- **Libraries Chosen:**
  1. **p5.js (`1.9.4`)** — Powers the live 4-scene optical viewfinder (`initViewfinder` in [`js/main.js`](./js/main.js)), drawing animated colorful illustrated scenes (*Düzce → İzmir*, *Internships & Freelance*, *Photo, Film & Travel*, *Spatial Resonator*), optical focus corners, soft bokeh light spots, and live color-gel tints—and captures canvas snapshots (`toDataURL`) for every ejected Polaroid.
  2. **GSAP (`3.12.5`)** — Powers the camera shutter flash, Polaroid ejection entrance into the shelf below, Polaroid shake feedback, and project filter transitions.
- **Library Considered and Rejected:**
  - **Three.js** — I compared Three.js against p5.js and GSAP in the Interaction Atlas. I rejected Three.js because heavy 3D WebGL meshes clashed with my flat, playful, colorful illustration aesthetic and added unnecessary complexity for a clean 2D optical viewfinder.

---

## 4. Repository & Course Project Organisation

```text
altindagsimal.github.io/
├── index.html                  # Home page (all 6 required sections + clean Camera Hero + </> Code [E])
├── style.css                   # Clean, spacious colorful editorial + Polaroid studio styling
├── README.md                   # Documentation, Atlas comparison, credits & AI use note
├── PROJECT-NOTE.md             # 300-word project note (Promise, Premises & Theory, Libraries, Testing)
├── js/
│   ├── config.js               # All tunable camera, development time, zoom, gel & cooldown constants
│   ├── rules.js                # Pure rule functions for Agency, Temporality & Reciprocity
│   ├── main.js                 # p5.js 4-scene viewfinder, GSAP Polaroid ejection & live code panel
│   └── vendor-fallback.js      # Offline fallback shim when opened without internet
├── assets/                     # Project covers + original freelance designs & photographs
│   ├── freelance/              # 9 original freelance, logo, event & campaign poster designs
│   ├── photos/                 # 7 original street, portrait & 35mm analog film photographs
│   ├── slide-spatial-resonator.svg
│   ├── slide-freelance.svg
│   ├── slide-film-photo.svg
│   └── slide-upcoming.svg
├── process/                    # Captioned wireframe & prototype simplification diagrams
│   ├── README.md
│   ├── 01-wireframe-camera-flow.svg
│   └── 02-prototype-evolution.svg
└── (premise-remix lives in its own repository: github.com/altindagsimal/premise-remix → altindagsimal.github.io/premise-remix/)
```

---

## 5. AI Use Note

I used an AI coding assistant (Google Antigravity) to help implement the p5.js viewfinder scenes, wire the GSAP Polaroid ejection and development timer, and organize the tunable rules inside `js/config.js` and `js/rules.js`.

**Examples where I rejected or corrected what the AI produced:**
1. **Stripping out a cluttered first camera layout:** An earlier draft packed thick black borders, double sticky bars, and competing HUD labels across the page, making it confusing to see where each section lived. I rejected that noisy styling and simplified the layout into one calm header, generous whitespace, soft colorful accents, and one clear camera card.
2. **Updating and editing my personal biography:** I replaced generic placeholder copy with my real current background—from Düzce, 2023 YKS Sözel rank 4,185th, 3rd-year student at İzmir Yaşar University New Media and Communication, two internships (one via *Ulusal Staj Programı*, one via another channel), freelance work, and my love of photography, cinema, travel, and colorful design—and removed details I chose not to publish.
3. **Making Polaroid development legible after peer testing:** When a classmate snapped a Polaroid and did not immediately realize the pale frame was developing over time, I added a clear `Developing 0% → 100%` label and click-to-shake gesture (`[S]`).

---

## 6. Credits

- **Concept, Personal Story & Creative Direction:** Şimal Altındağ (`@altindagsimal`).
- **Course Framework, Lab Examples & Interaction Atlas:** Mert Seven, PhD — *NMED 3203 Interactive Media Applications* ([IMA Lab](https://mertseven.com/ima/lab/bibliography.html)).
- **JavaScript Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1) and [GSAP](https://gsap.com/) via cdnjs.
