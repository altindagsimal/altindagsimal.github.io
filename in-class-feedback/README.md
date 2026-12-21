# Feedback · The Thermal Loop

**Live Address:** `https://altindagsimal.github.io/in-class-feedback/`  
**Personal Site (In-Class Cards):** `https://altindagsimal.github.io/#in-class-assignments`  
**Course:** NMED 3203 – Interactive Media Applications (Yaşar University)  
**Student:** Şimal Altındağ (`@altindagsimal`)

---

## 1. Premise & One-Line Design Decision
- **Premise:** **Premise 03 · Feedback**
- **Design Decision (One Line):** Visualizing hidden thermal velocity (`state.momentum`) as pulsing inner waves and particle density lets participants stop heating before the needle overshoots the 22.0–24.0 °C target zone.

---

## 2. What I Made
- Built a thermostat latency simulator (`The Thermal Loop`) whose physics engine (`updateSimulation`) models hidden thermal inertia (`heatPower: 0.08`, `ambientCooling: 0.015`, `inertiaDamping: 0.94`).
- Provided two live feedback conditions: **Condition A** (temperature needle only — hidden momentum masked) and **Condition B** (predictive sinusoidal momentum waves + 24 orbiting particles scaled to `|momentum|`).
- Added an **Annotated Before vs. After Comparison** and physics loop diagram on the page explaining what participants can infer before and after revealing the hidden state.

---

## 3. How to Use It
- Hold **HOLD TO HEAT** (or press and hold **Spacebar**) to inject thermal momentum and try to stabilize inside **22.0 °C – 24.0 °C**.
- Switch **Feedback Mode** between **Condition A (Masked)** and **Condition B (Hidden State Visible)**, press **Reset Simulation**, and compare how early you can anticipate overshoot.

---

## 4. AI Use Note
I used an AI coding assistant (Google Antigravity) to help build the canvas dial/wave renderer and format the Before/After annotated comparison section.

**Example where I corrected or rejected what the AI produced:** An early version updated temperature directly while holding Space with no inertia, which removed the overshoot problem altogether. I rejected instant temperature updates and introduced `state.momentum` with `inertiaDamping: 0.94` so the hidden state genuinely causes latency that Condition B makes readable.

---

## 5. Credits
- **Course & Concept Framework:** **Interactive Media Applications lab., Mert Seven, PhD**
- **Libraries:** Vanilla HTML5 Canvas, CSS, and JavaScript (no external libraries).
