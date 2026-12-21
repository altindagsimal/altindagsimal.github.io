# Asset Based · Kayıp Film Makarası (Açık Hava Sineması)

**Live Address:** `https://altindagsimal.github.io/in-class-asset-based/`  
**Personal Site (In-Class Cards):** `https://altindagsimal.github.io/#in-class-assignments`  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University)  
**Student:** Şimal Altındağ (`@altindagsimal`)

---

## 1. Premise & One-Line Design Decision
- **Premises:** **Premise 04 · Temporality** × **Premise 05 · Possibility**
- **Design Decision (One Line):** While the screening countdown ticks down (*Temporality*), choosing whether to wait patiently for each islander to share their film reel or snatch it immediately with the Clue Lens (*Possibility*) changes both remaining residents' trust speed and which of three animated short films plays on the 3D open-air cinema screen.

---

## 2. What I Made & How I Transformed the Assets
Using the **Interaction Island** character recipes, **Montour** engraving style, and **Three.js** kit, I built a focused, single-scene 3D coastal **Open-Air Summer Cinema** micro-experiment:
- **Re-staged the Island & Cast:** Combined 6 official IMA Lab characters (`char.detective` operating a custom 35mm projector in the foreground, plus `char.captain`, `char.traveler`, `char.catcoat`, `char.librarian`, and `char.clockmaker` arranged around a polka-dot Montour beach plaza flanked by the striped Lighthouse and beach umbrella).
- **Custom Cinema Screen & Live 35mm Film Strip:** Added a live 3D outdoor cinema screen (`CanvasTexture`) that updates with your progress and dynamically renders **3 different short-film endings** (*Ada Sakinlerinin Gecesi* documentary, *Geceyarısı Kara Filmi* Film Noir, or *Yönetmenin Özel Kurgusu*), plus a left-hand **35mm Film Strip** capturing live cropped 3D snapshots of each collected reel.
- **Inspectable Classroom Shell (`OYNA | KOD | NOTLAR`):** Paired the live 3D experiment with a 4-cell `GİRDİ / KURAL / DURUM / ÇIKTI` system loop strip, a live-editable `DESIGN` parameter window (`KOD`), and 3 counterfactual `DESIGN TASKS` (`NOTLAR`) with `Okurken duraklat`.

---

## 3. How to Use It
- **Click an islander or press `1–5`:** Point the Detective's projector spotlight at one of the 5 islanders.
- **Wait until `100%` (`listenSec`) and press `● DİNLE & AL [Space]`:** Earn a warm **★ Dialogue Reel** and `+4s` bonus time.
- **Press `🔦 LENSLE HIZLI AL [F]` (or press `Space` early):** Grab a **🔦 Noir Lens Reel** instantly without waiting, at the cost of startling the islander (`😮`), losing `3s`, and slowing down how fast the remaining islanders trust you (`+40%` per `😮`).
- **`C`** opens live `KOD` parameters · **`Shift+N`** opens `NOTLAR` · **`N`** switches Day/Night · **`R`** restarts.

---

## 4. AI Use Note
I used an AI coding assistant (Google Antigravity) to help wire the Three.js Montour diorama, live `CanvasTexture` cinema endings, and `OYNA / KOD / NOTLAR` inspector shell.

**Examples where I corrected or rejected what the AI produced:**
1. **Replacing a heavy, laggy full-island RPG with a crisp 60fps micro-experiment:** My first AI-assisted draft loaded a full 135-item island with double pixel-ratio rendering (`setPixelRatio(2)` on top of `gorunum.js` scaling) and real-time rotating shadows, causing severe lag and drifting away from the in-class experiment format. I rejected that bloated approach, locked `setPixelRatio(1)`, and rebuilt the piece as a tight, responsive single-plaza micro-experiment with `OYNA | KOD | NOTLAR` and live `DESIGN` knobs.
2. **Aligning the folder name, credit line, and dual-path mechanic to the Make-Up Guide:** I renamed the project from `kayip-film-makarasi/` to the required `in-class-asset-based/` path, added live 3D film-strip snapshots, and tightened the interaction so every choice immediately feeds into the 3 final cinema endings.

---

## 5. Credits
- **Assets:** **Interactive Media Applications lab., Mert Seven, PhD** (`Montour` style, `parcalar.js`, `gorunum.js`, and character recipes `char.detective`, `char.captain`, `char.traveler`, `char.catcoat`, `char.librarian`, `char.clockmaker`).
- **3D Library:** Three.js r160 (MIT licence).
- **Fonts:** `Pixelify Sans`, `IM Fell English`, `DM Sans`, `IBM Plex Mono` (open licences via Google Fonts).
