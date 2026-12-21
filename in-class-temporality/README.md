# Temporality · Steep — The Memory of Tea

**Live Address:** `https://altindagsimal.github.io/in-class-temporality/`  
**Personal Site (In-Class Cards):** `https://altindagsimal.github.io/#in-class-assignments`  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University)  
**Student:** Şimal Altındağ (`@altindagsimal`)

---

## 1. Premise & One-Line Design Decision
- **Premise:** **Premise 04 · Temporality**
- **Design Decision (One Line):** Turning hold duration into continuous liquid darkening (`[2, 5, 8, 12]s`) and archiving up to 5 released cups on a visible shelf lets participants compare their own timing habits across attempts.

---

## 2. What I Made
- Built an interactive steeping study (`Steep — The Memory of Tea`) where holding the tea bag continuously advances elapsed time (`50ms` ticks) across 5 strength/color thresholds (`Very light`, `Light`, `Medium`, `Strong`, `Over-steeped`).
- On release, `stopBrewing()` stores `{ duration, strength, color }` into `state.cups` (up to `maxMemory: 5`) so past timing choices remain physically visible on **The Tea Shelf**.
- Added an on-page **Present Action & Stored History Diagram** mapping the live steeping thresholds directly to the stored cup memory shelf.

---

## 3. How to Use It
- **Press and hold the tea bag** (or focus it and hold **Space / Enter**) to steep; watch the timer, progress bar, label, and tea colour deepen.
- **Release** when it feels right to save that cup onto **The Tea Shelf** (cancelling a pointer drag discards the brew without saving).
- Click **Reset current cup** to clear only the active cup while preserving your stored shelf history.

---

## 4. AI Use Note
I used an AI coding assistant (Google Antigravity) to help style the tactile cup/shelf interface, wire pointer/keyboard hold timers, and add the Present Action & Stored History diagram.

**Example where I corrected or rejected what the AI produced:** The initial draft wiped the entire tea shelf when clicking Reset, which erased the stored history aspect of Temporality. I rejected that behaviour and changed `resetCurrent()` so resetting clears only the active cup while keeping the 5-cup brewing history intact.

---

## 5. Credits
- **Course & Concept Framework:** **Interactive Media Applications lab., Mert Seven, PhD**
- **Fonts:** `Playfair Display`, `DM Sans`, `DM Mono` (open licences via Google Fonts).
- **Libraries:** Vanilla HTML, CSS, and JavaScript (no external libraries).
