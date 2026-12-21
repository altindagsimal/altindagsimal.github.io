# Agency · Lantern Field

**Live Address:** `https://altindagsimal.github.io/in-class-agency/`  
**Personal Site (In-Class Cards):** `https://altindagsimal.github.io/#in-class-assignments`  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University)  
**Student:** Şimal Altındağ (`@altindagsimal`)

---

## 1. Premise & One-Line Design Decision
- **Premise:** **Premise 01 · Agency**
- **Design Decision (One Line):** Making flock attraction depend on how slowly the participant moves the lantern (`Gentle pull` vs. `Fixed pull`) turns restraint and stillness into an active control instrument.

---

## 2. What I Made
- Built an interactive 2D Canvas experiment (`Lantern Field`) where 40 drifting light particles react to the participant's movement speed (`calmSpeed: 120`, `startleSpeed: 260`) rather than raw pointer position alone.
- Included two toggleable mapping conditions (`Gentle pull` vs. `Fixed pull`) so participants can directly feel how changing the pull rule transforms their sense of agency.
- Added an **Input → Rule → Response diagram** directly on the page explaining `stepRules(dt)` and all visual/textual readouts (`Calm`, `Lantern`, `Ring: reached`).

---

## 3. How to Use It
- **Drag the lantern** (or use **Arrow keys**) gently to raise `Calm` and gather the lights into the teal target ring (`≥ 70%` inside = `Reached`).
- Hold **Shift + Arrow keys** (or drag quickly) to trigger the `startleSpeed` rule and watch the lights scatter.
- Hold **Space** (or press **Hold still**) to pause lantern movement and build `Calm`. Switch between **Gentle pull** and **Fixed pull** to compare the mapping rules.

---

## 4. AI Use Note
I used an AI coding assistant (Google Antigravity) to structure the canvas particle physics (`DESIGN`, `STATE`, `INPUT`, `RULE`, `OUTPUT`) and add the accessible Input → Rule → Response diagram for the Make-Up deliverable.

**Example where I corrected or rejected what the AI produced:** Early versions allowed clicking anywhere on the canvas to teleport the lantern immediately, which broke the slow-movement agency rule. I rejected teleportation and enforced a strict `grabRadius: 60` check in `pointerdown` so participants must physically guide the lantern at a deliberate pace.

---

## 5. Credits
- **Course & Concept Framework:** **Interactive Media Applications lab., Mert Seven, PhD**
- **Libraries:** Vanilla HTML5 Canvas, CSS, and JavaScript (no external libraries).
