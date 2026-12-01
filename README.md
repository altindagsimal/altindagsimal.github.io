# Şimal Altındağ — Colorful Analog Camera & Polaroid Studio

**Live Personal Website:** `https://altindagsimal.github.io/`  
**Assignment 1 (Spatial Resonator):** `https://altindagsimal.github.io/premise-remix/` ([`./premise-remix/`](./premise-remix/index.html))  
**Short Project Note (300 words):** [`./PROJECT-NOTE.md`](./PROJECT-NOTE.md)  
**Process Outputs (Wireframes & Prototype Evolution):** [`./process/`](./process/README.md)  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)

**One-Line Description:** A colorful analog camera viewfinder and developing Polaroid studio that introduces my journey from Düzce to Yaşar University New Media, my internships, my NMED 3203 course work, and my Erasmus dream through **Agency × Temporality × Reciprocity**.

---

## 1. Interaction Promise

> *"Because of **Agency**, visitors can aim my colorful analog camera viewfinder across five illustrated chapters of my life, swap four color-gel lens filters, press the shutter to eject live Polaroids, and filter my 35mm project slides; because of **Temporality**, each ejected Polaroid emerges hazy (`0%`) and chemically develops into vivid full color over `16s` (or faster when shaken) to reveal a handwritten note; and because of **Reciprocity**, my studio tracks which scenes and gels they photographed most and prints a personalized Film Lab Receipt & email draft in the Contact section—showing them that I combine photography, cinema, travel, and colorful interactive design."*

---

## 2. Premises & Where Each Lives in My Code

| Premise | Behaviour on the Site | Where It Lives in Code | Theory Reading Connected |
| :--- | :--- | :--- | :--- |
| **Premise 01 · Agency** | Visitors pan the live **p5.js** viewfinder (cursor, scene dial pills, or `←`/`→`), switch 4 color-gel lenses (*Coral Sunset, Kodak Gold, Aegean Cobalt, Mint Retro*), press **`◉ SNAP`** (`Space`) to eject live Polaroids, shake prints (`S`), and filter/reorder project slides. Bounded by `CONFIG.limits.shutterCooldownMs`. | [`js/rules.js`](./js/rules.js) (`RULES.canSnap`, `RULES.sceneIndexAtPan`, `RULES.slideMatchesFilter`) & [`js/main.js`](./js/main.js) (`initViewfinder`, `setColorGel`, `snapPolaroid`) | **Shneiderman (1983)** — *Direct Manipulation* |
| **Premise 04 · Temporality** | Every ejected Polaroid begins washed-out and blurred (`0%`) and chemically sharpens into vivid full color over `CONFIG.temporality.developSeconds` (`16s`), fading in a handwritten personal caption at `65%`. Clicking/shaking a Polaroid (`S`) accelerates development by `+4s`. | [`js/config.js`](./js/config.js) (`CONFIG.temporality`) & [`js/rules.js`](./js/rules.js) (`RULES.developmentRatio`, `RULES.polaroidCssFilter`, `RULES.captionOpacity`) | **Hallnäs & Redström (2001)** — *Slow Technology* |
| **Premise 02 · Reciprocity** | Across the entire site, `RULES.reciprocityProfile` reads which life scenes and color-gel filters the visitor photographed most, updates the live viewfinder HUD strip, and prints a tailored **Film Lab Receipt** & email draft in the Contact section. | [`js/config.js`](./js/config.js) (`CONFIG.reciprocity`) & [`js/rules.js`](./js/rules.js) (`RULES.dominantScene`, `RULES.reciprocityProfile`) | **Dubberly, Pangaro & Haque (2009)** — *What is interaction?* |

---

## 3. JavaScript Libraries Chosen with the Interaction Atlas

- **Atlas Clusters Explored:** *Creative Coding / 2D Canvas* and *Animation & Motion*.
- **Libraries Chosen:**
  1. **p5.js (`1.9.4`)** — Powers the live panoramic 5-scene optical viewfinder (`initViewfinder` in [`js/main.js`](./js/main.js)), drawing animated illustrated scenes (*Düzce → İzmir*, *2 Internships + Freelance*, *Photography & Cinema*, *Spatial Resonator*, *Erasmus Dream*), optical focus brackets, bokeh film dust, and live color-gel tints—and captures real canvas snapshots (`toDataURL`) for every ejected Polaroid.
  2. **GSAP (`3.12.5`)** — Powers the camera shutter flash, tactile Polaroid ejection animation out of the bottom film slot, Polaroid shake feedback, and project slide filter transitions.
- **Library Considered and Rejected:**
  - **Three.js** — I compared Three.js against p5.js and GSAP in the Interaction Atlas. I rejected Three.js because heavy 3D WebGL meshes clashed with my flat, playful, colorful analog illustration aesthetic and added unnecessary complexity for a 2D optical viewfinder.

---

## 4. Repository & Course Project Organisation

```text
altindagsimal.github.io/
├── index.html                  # Home page (all 6 required sections + Camera Hero + </> Live Code [E])
├── style.css                   # Responsive colorful analog camera, Polaroid tray & light-table styling
├── README.md                   # Documentation, Atlas comparison, credits & AI use note
├── PROJECT-NOTE.md             # 300-word project note (Promise, Premises & Theory, Libraries, Testing)
├── js/
│   ├── config.js               # All tunable camera, development time, zoom, gel & cooldown constants
│   ├── rules.js                # Pure rule functions for Agency, Temporality & Reciprocity
│   ├── main.js                 # p5.js 5-scene viewfinder, GSAP Polaroid ejection & live code panel
│   └── vendor-fallback.js      # Offline fallback shim when opened without internet
├── assets/                     # Crisp vector 35mm slide-mount illustrations for Portfolio / Projects
│   ├── slide-spatial-resonator.svg
│   ├── slide-freelance.svg
│   ├── slide-film-photo.svg
│   └── slide-erasmus-lab.svg
├── process/                    # Captioned wireframe & prototype evolution diagrams
│   ├── README.md
│   ├── 01-wireframe-camera-flow.svg
│   └── 02-prototype-evolution.svg
└── premise-remix/              # NMED 3203 Assignment 1: Spatial Resonator (Context × Feedback)
```

---

## 5. AI Use Note

I used an AI coding assistant (Google Antigravity) to help implement the p5.js panoramic viewfinder scenes, wire the GSAP Polaroid ejection and chemical development timer, and organize the tunable rules inside `js/config.js` and `js/rules.js`.

**Examples where I rejected or corrected what the AI produced:**
1. **Rejecting generic card layouts in favour of a personal world metaphor:** Earlier drafts looked like standard boxed portfolio grids or reused low-resolution screenshots from an old mockup. I rejected those directions and directed the redesign around a colorful analog camera viewfinder & Polaroid studio reflecting my real passions (photography, cinema, travel, colorful design, and my Erasmus goal).
2. **Updating the biography to my real current profile:** I replaced older placeholder text with my accurate current details—from Düzce, 2023 YKS Sözel rank 4,185th, 3rd-year student at İzmir Yaşar University New Media and Communication, two internships (one via *Ulusal Staj Programı*, one via another network), freelance projects, and my nearest dream of going on Erasmus.
3. **Making Polaroid chemical development obvious after peer testing:** When a classmate snapped a Polaroid and did not immediately realize the white frame was developing over time, I added the `Developing 0% → 100%` badge and the click-to-shake gesture (`[S]`).

---

## 6. Credits

- **Concept, Personal Story & Creative Direction:** Şimal Altındağ (`@altindagsimal`).
- **Course Framework, Lab Examples & Interaction Atlas:** Mert Seven, PhD — *NMED 3203 Interactive Media Applications* ([IMA Lab](https://mertseven.com/ima/lab/bibliography.html)).
- **JavaScript Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1) and [GSAP](https://gsap.com/) via cdnjs.
