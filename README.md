# Esma Şimal Altındağ — Living Risograph Collage Studio

**Live Personal Website:** `https://altindagsimal.github.io/`  
**Assignment 1 (Spatial Resonator):** `https://altindagsimal.github.io/premise-remix/` ([`./premise-remix/`](./premise-remix/index.html))  
**Short Project Note (300 words):** [`./PROJECT-NOTE.md`](./PROJECT-NOTE.md)  
**Process Outputs (Wireframes & Prototype Evolution):** [`./process/`](./process/README.md)  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)

**One-Line Description:** A colorful risograph paper-collage personal website that brings together my NMED 3203 course work, creative archive, and story through **Agency × Temporality × Reciprocity**.

---

## 1. Interaction Promise

> *"Because of **Agency**, visitors can stamp colorful paper cutouts onto my p5.js collage wall, drag my story stickers, switch my studio’s risograph mood palette, and filter or reorder my project cards; because of **Temporality**, the longer they stay (or boost the bloom timer), the more my Forest & Backpack Journal blooms and unlocks my secret forest-studio note; and because of **Reciprocity**, my studio notices whether they prefer making, exploring projects, or reading my story and stamps a tailored Contact Postcard just for them."*

---

## 2. Premises & Where Each Lives in My Code

| Premise | Behaviour on the Site | Where It Lives in Code | Theory Reading Connected |
| :--- | :--- | :--- | :--- |
| **Premise 01 · Agency** | Visitors click the p5.js canvas (or press `Space`) to stamp paper cutouts, drag 6 paper stickers (`[S]` to shuffle), switch 4 risograph mood palettes (*Pop Risograph, Forest Studio, Backpack Sunset, Night Zine*), and filter/reorder project cards. Bounded by `CONFIG.limits.actionCooldownMs`. | [`js/rules.js`](./js/rules.js) (`RULES.canPerformAction`, `RULES.cutoutVelocityMultiplier`, `RULES.filterMatchesCard`) & [`js/main.js`](./js/main.js) (`stampNewCutout`, `applyMoodPalette`, `initDraggableStickers`) | **Shneiderman (1983)** — *Direct Manipulation* |
| **Premise 04 · Temporality** | My Forest & Backpack Journal starts at `20%` bloom and grows to `100%` over `CONFIG.temporality.fullBloomSeconds` (`28s`) of visit time—or faster when visitors stamp cutouts or press `[🌱 Bloom +5s / T]`. At `85%`, a secret forest-house studio note unlocks. | [`js/config.js`](./js/config.js) (`CONFIG.temporality`) & [`js/rules.js`](./js/rules.js) (`RULES.bloomRatio`, `RULES.bloomStage`) | **Hallnäs & Redström (2001)** — *Slow Technology* |
| **Premise 02 · Reciprocity** | Across every section, the site tracks how the visitor interacts (`STATE.counts`: `maker`, `explorer`, or `story`), updates the live Studio Dialogue bar, and stamps the Contact Postcard with a custom badge (`★ STAMPED: CO-COLLAGE MAKER`, etc.) and tailored message starter. | [`js/config.js`](./js/config.js) (`CONFIG.reciprocity`) & [`js/rules.js`](./js/rules.js) (`RULES.visitorArchetype`, `RULES.dialogueReply`) | **Dubberly, Pangaro & Haque (2009)** — *What is interaction?* |

---

## 3. JavaScript Libraries Chosen with the Interaction Atlas

- **Atlas Clusters Explored:** *Creative Coding / 2D Canvas* and *Animation & Motion*.
- **Libraries Chosen:**
  1. **p5.js (`1.9.4`)** — Powers the live Hero Risograph Paper Cutouts canvas (`initCollageCanvas` in [`js/main.js`](./js/main.js)), drawing hard-shadowed geometric paper cutouts (starbursts, botanical leaves, circles, tickets, diamonds) that drift, spin, and respond to cursor attraction (`CONFIG.agency.cursorMagnetPx`).
  2. **GSAP (`3.12.5`)** — Powers smooth sticker shuffling, card filtering transitions, and collage animations.
- **Library Considered and Rejected:**
  - **Three.js** — I compared Three.js against p5.js and GSAP in the Interaction Atlas. I rejected Three.js because heavy 3D lighting and WebGL meshes clashed with my flat risograph paper-cutout aesthetic and added unnecessary weight for a tactile 2D collage board.

---

## 4. Repository & Course Project Organisation

```text
altindagsimal.github.io/
├── index.html                  # Personal website home page (all 6 required sections + Process + </> Live Code [E])
├── style.css                   # Responsive risograph collage styling with CSS custom palette variables
├── README.md                   # Documentation, Atlas comparison, credits & AI use note
├── PROJECT-NOTE.md             # 300-word project note (Promise, Premises & Theory, Libraries, Testing)
├── js/
│   ├── config.js               # All tunable parameters, speeds, thresholds, cooldown limits & palettes
│   ├── rules.js                # Pure functions for Agency, Temporality & Reciprocity
│   ├── main.js                 # p5.js collage canvas, GSAP animations, event wiring & live code panel
│   └── vendor-fallback.js      # Offline fallback shim if opened without internet access
├── assets/                     # Crisp vector SVG collage illustrations for portfolio project cards
│   ├── project-spatial-resonator.svg
│   ├── project-slot-2.svg
│   ├── project-slot-3.svg
│   └── project-slot-4.svg
├── process/                    # Captioned wireframe, information architecture & prototype evolution diagrams
│   ├── README.md
│   ├── 01-wireframe-architecture.svg
│   └── 02-prototype-evolution.svg
└── premise-remix/              # NMED 3203 Assignment 1: Spatial Resonator (Context × Feedback)
```

---

## 5. AI Use Note

I used an AI coding assistant (Google Antigravity) to help structure my HTML/CSS/JS files, build crisp SVG collage illustrations, and organize the tunable parameters inside `js/config.js` and `js/rules.js`.

**Examples where I rejected or corrected what the AI produced:**
1. **Rejecting low-resolution cropped raster screenshots in favour of crisp vector collage graphics:** When an earlier draft used low-resolution cropped bitmap screenshots from an old mockup and mixed them with mechanical terminal bars, I rejected the design and directed a complete redesign around crisp vector SVG cutouts, hard ink offset shadows, warm paper dot-grid textures, and risograph palettes.
2. **Privacy & public safety correction:** Following Section 1 of the Assignment 2 Guide, I omitted private phone numbers and personal street addresses, publishing only my public email (`altindagsimal@gmail.com`), GitHub (`github.com/altindagsimal`), and Instagram (`@simaltndag_`).
3. **Making Temporality discoverable after peer testing:** So visitors do not miss the time-based Forest Journal bloom rule, I added a live percentage progress bar in the header (`20% → 100%`) alongside an explicit `[🌱 Bloom +5s / T]` button.

---

## 6. Credits

- **Concept, Personal Story & Direction:** Esma Şimal Altındağ (`@altindagsimal`).
- **Course Framework, Lab Examples & Interaction Atlas:** Mert Seven, PhD — *NMED 3203 Interactive Media Applications* ([IMA Lab](https://mertseven.com/ima/lab/bibliography.html)).
- **JavaScript Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1) and [GSAP](https://gsap.com/) via cdnjs.
