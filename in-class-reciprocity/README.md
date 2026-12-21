# Reciprocity · Counter (Barista)

**Live Address:** `https://altindagsimal.github.io/in-class-reciprocity/`  
**Personal Site (In-Class Cards):** `https://altindagsimal.github.io/#in-class-assignments`  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University)  
**Student:** Şimal Altındağ (`@altindagsimal`)

---

## 1. Premise & One-Line Design Decision
- **Premise:** **Premise 02 · Reciprocity**
- **Design Decision (One Line):** Remembering the last 3 orders (`Remembers` vs. `Does not remember`) lets the barista respond to habit and surprise, turning identical drink clicks into a developing relationship.

---

## 2. What I Made
- Built an interactive SVG café counter (`Counter`) with 4 distinct response states (`Stranger`, `Changed`, `Familiar`, `Regular`) evaluated in `decide(drink, state)`.
- Coupled each state to multiple non-color-only visual cues: barista facial expression, rosy cheeks, animated sparkles, cup steam line count (`1–3`), deterministic speech-bubble replies, and a visit log.
- Added an on-page **Response States, Entry Rules & Next Turns** specification grid so every entry rule, visible behaviour, and possible next turn is explicit.

---

## 3. How to Use It
- Click **Tea (`1`)**, **Coffee (`2`)**, or **Lemonade (`3`)** and wait for the barista's reply (`replyDelayMs: 1100`).
- Repeat the same drink across visits to move from **Stranger → Familiar → Regular**, then order a different drink to trigger the **Changed** response state.
- Switch between **Remembers** and **Does not remember** to compare reciprocal memory against a stateless counter.

---

## 4. AI Use Note
I used an AI coding assistant (Google Antigravity) to help wire the SVG café scene animations, state transitions, and the Make-Up deliverable state table.

**Example where I corrected or rejected what the AI produced:** The initial AI draft picked random dialogue lines every turn, which made comparing `Remembers` against `Does not remember` inconsistent. I replaced random selection with deterministic turn-indexed lines (`(s.day + drink) % pool.length`) so identical order sequences always produce fair, comparable responses.

---

## 5. Credits
- **Course & Concept Framework:** **Interactive Media Applications lab., Mert Seven, PhD**
- **Libraries:** Vanilla HTML, SVG, CSS, and JavaScript (no external libraries).
