# Esma Şimal Altındağ — Interactive Scrapbook & Analogue Darkroom Studio

**Live Personal Website:** `https://altindagsimal.github.io/`  
**Assignment 1 (Spatial Resonator):** `https://altindagsimal.github.io/premise-remix/` ([`./premise-remix/`](./premise-remix/index.html))  
**Short Project Note (300 words):** [`./PROJECT-NOTE.md`](./PROJECT-NOTE.md)  
**Process Outputs (Wireframe & Early Figma Prototype):** [`./process/`](./process/README.md)  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)

**One-Line Description:** An interactive scrapbook and 35mm analogue darkroom portfolio that brings together my NMED 3203 course work, club posters, and Kodak 400 photography through **Agency × Temporality × Reciprocity**.

---

## 1. Interaction Promise

> *"Because of **Agency**, visitors can open my pink `SA` envelope, rearrange my scrapbook stamps, filter my portfolio, and wind my 35mm Kodak 400 film strip; because of **Temporality**, the longer they stay (or agitate the developer bath), the more my sepia film negatives develop into full colour and unlock my forest-studio note; and because of **Reciprocity**, my studio dialogue bar and Retro Red CRT Television notice what catches their eye and tune their reply to match—showing them that I mix tactile analogue craft with rule-driven interactive media."*

---

## 2. Premises & Where Each Lives in My Code

| Premise | Behaviour on the Site | Where It Lives in Code | Theory Reading Connected |
| :--- | :--- | :--- | :--- |
| **Premise 01 · Agency** | Visitors open/close the pink `SA` envelope (`[M]`), drag or pin scrapbook stamps (`[S]`), bend the op-art wave ribbon (`[W]`), filter/reorder project cards, wind the 35mm film strip (`[←/→]`), and switch Retro TV channels (`CH 1–4`). Bounded by `CONFIG.limits.actionCooldownMs`. | [`js/rules.js`](./js/rules.js) (`RULES.canPerformAction`, `RULES.ribbonOffsetAt`, `RULES.filterMatchesCard`) & [`js/main.js`](./js/main.js) (`setEnvelopeOpen`, `initScrapbookStamps`, `applyProjectFilter`) | **Shneiderman (1983)** — *Direct Manipulation* |
| **Premise 04 · Temporality** | My 35mm Kodak 400 photographs start as under-developed sepia negatives (`18%`) and gradually develop into full colour over `CONFIG.temporality.fullDevelopSeconds` (`28s`) of visit time—or faster when visitors hover frames or press `[☀ Develop / D]`. At `85%`, a secret forest-studio note unlocks. | [`js/config.js`](./js/config.js) (`CONFIG.temporality`) & [`js/rules.js`](./js/rules.js) (`RULES.developmentRatio`, `RULES.darkroomStage`, `RULES.filmCssFilter`) | **Hallnäs & Redström (2001)** — *Slow Technology* |
| **Premise 02 · Reciprocity** | Across every section, the site tracks which works the visitor explores (`STATE.counts`: interactive code, club posters, analogue photos, or story lenses), updates the live Studio Dialogue strip, and auto-tunes the Retro Red CRT TV (`CH 1–4`) with a tailored conversation starter. | [`js/config.js`](./js/config.js) (`CONFIG.reciprocity`) & [`js/rules.js`](./js/rules.js) (`RULES.dominantInterest`, `RULES.recommendedTVChannel`, `RULES.dialogueReply`) | **Dubberly, Pangaro & Haque (2009)** — *What is interaction?* |

---

## 3. JavaScript Libraries Chosen with the Interaction Atlas

- **Atlas Clusters Explored:** *Creative Coding / 2D Canvas* and *Animation & Motion*.
- **Libraries Chosen:**
  1. **p5.js (`1.9.4`)** — Powers the live Hero Op-Art Wavy Ribbon canvas (`initHeroRibbon` in [`js/main.js`](./js/main.js)), turning the static black-and-white optical stripe ribbon from my early Figma prototype into a real-time sinusoidal wave (`RULES.ribbonOffsetAt`) that bends with cursor position and `[W]` wave pulses.
  2. **GSAP (`3.12.5`)** — Powers the tactile opening and closing of my pink `SA` envelope insert card, scrapbook stamp rearrangements, and portfolio filter transitions.
- **Library Considered and Rejected:**
  - **Three.js** — I compared Three.js against p5.js and GSAP in the Interaction Atlas. I rejected Three.js because a heavy 3D WebGL scene clashed with my flat scrapbook, torn-paper, and 35mm film strip collage aesthetic, and added unnecessary bundle weight for a 2D tactile layout.

---

## 4. Repository & Course Project Organisation

```text
altindagsimal.github.io/
├── index.html                  # Personal website home page (all 6 required sections + Process + </> CODE [E])
├── style.css                   # Responsive scrapbook, darkroom & retro CRT TV styling
├── README.md                   # Documentation, Atlas comparison, credits & AI use note
├── PROJECT-NOTE.md             # 300-word project note (Promise, Premises & Theory, Libraries, Testing)
├── js/
│   ├── config.js               # All tunable parameters, speeds, thresholds & cooldown limits
│   ├── rules.js                # Pure functions for Agency, Temporality & Reciprocity
│   ├── main.js                 # p5.js sketch, GSAP animations, event wiring & live code panel
│   └── vendor-fallback.js      # Offline fallback shim if opened without internet access
├── assets/                     # Cropped portraits, posters, ornate frames & 35mm Kodak 400 photos
├── process/                    # Captioned wireframe, interaction flow & early Figma prototype images
│   ├── README.md
│   ├── 00-wireframe-and-flow.svg
│   ├── 01-figma-hero-prototype.png
│   ├── 02-figma-envelope-navigation.png
│   ├── 03-figma-about-collage.png
│   ├── 04-figma-projects-overview.png
│   ├── 05-figma-gallery-filmstrip.png
│   └── 06-figma-contact-retro-tv.png
└── premise-remix/              # NMED 3203 Assignment 1: Spatial Resonator (Context × Feedback)
    ├── index.html
    ├── style.css
    ├── README.md
    ├── RATIONALE.md
    └── js/
```

---

## 5. Live Code Change Cheat-Sheet (For Presentation)

Every rule parameter is stored in [`js/config.js`](./js/config.js) and [`js/rules.js`](./js/rules.js) and can also be edited live inside the browser by clicking the green **`</> CODE [E]`** button in the top header:

- **Make response / film development twice as slow:** In `js/config.js`, change `temporality.passiveRateMul: 1.0` to `0.5` and `ribbon.waveSpeed: 0.028` to `0.012` (or click **`2× Slower Response`** in `</> CODE [E]`).
- **Add a rate limit on how often actions can happen:** In `js/config.js`, change `limits.actionCooldownMs: 0` to `1000` (or click **`1s Action Cooldown`** in `</> CODE [E]`).
- **Change what the visitor's action controls:** Edit `RULES.ribbonOffsetAt` or `RULES.filmCssFilter` in `js/rules.js` (or inside the bottom green code box of `</> CODE [E]` and press **`▶ APPLY CODE`**).

---

## 6. AI Use Note

I used an AI coding assistant (Google Antigravity) to help translate my own Figma midterm portfolio prototype (`EsmaŞimalAltındağ_Midterm`) into clean HTML/CSS/JS, structure the `CONFIG` and `RULES` modules, and wire the p5.js optical ribbon and GSAP envelope transitions.

**Examples where I rejected or corrected what the AI produced:**
1. **Preserving my own Figma visual identity instead of a generic template:** Instead of accepting a generic dark-mode tech portfolio layout, I directed the implementation to follow my exact Figma scrapbook design—keeping my espresso-brown hero with the black-and-white op-art ribbon and pink `SA` envelope, my burgundy and lime-green *About Me* frame, my pastel-pink and crimson *Projects* section, my mustard-yellow *Kodak 400* 35mm *Gallery*, and my navy-blue *Contact* section with the red portable CRT TV.
2. **Privacy & public safety correction:** My original Figma contact frame displayed my personal mobile phone number. Following Section 1 of the Assignment 2 Guide, I removed the phone number from the public site and replaced it with my GitHub (`github.com/altindagsimal`), email (`altindagsimal@gmail.com`), and Instagram (`@simaltndag_`).
3. **Refining the Temporality interaction after testing:** When initial sepia film frames looked like a static CSS filter during peer testing, I added an explicit darkroom development meter (`18% → 100%`) and the `[☀ Develop / D]` agitation button so visitors immediately understand that time and interaction develop the 35mm photographs.

---

## 7. Credits

- **Design, Illustration, Posters, Analogue Photography & Bio:** Esma Şimal Altındağ (`@altindagsimal`).
- **Course Framework, Lab Examples & Interaction Atlas:** Mert Seven, PhD — *NMED 3203 Interactive Media Applications* ([IMA Lab](https://mertseven.com/ima/lab/bibliography.html)).
- **JavaScript Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1) and [GSAP](https://gsap.com/) (Standard "No Charge" License) via cdnjs.
