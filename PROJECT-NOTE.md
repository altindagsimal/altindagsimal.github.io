# Project Note — Analog Camera Studio

## 1. Promise
My site promises that getting to know me feels like looking through my colorful analog camera. Visitors discover this immediately: stepping across four illustrated scenes of my life, swapping four color-gel lens filters, and pressing Snap Photo ejects a live Polaroid that develops slowly on screen while my Contact card replies to what they photographed.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** so each shapes the others. Because of **Agency**, visitors switch scenes (`←`/`→`), select color gels, snap Polaroids (`Space`), click to shake prints (`S`), and filter project cards (`js/main.js`). Applying Shneiderman’s (1983) continuous visible object manipulation, every control yields immediate visual feedback with keyboard alternatives, bounded by `CONFIG.limits.shutterCooldownMs`. Because of **Temporality**, each Polaroid emerges hazy (`0%`) and runs `RULES.developmentRatio` (`js/rules.js`), sharpening into vivid color over twelve seconds while revealing a personal note. Drawing on Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—images unfold patiently, with a click-to-shake boost so visitors never feel stuck. Because of **Reciprocity**, `RULES.reciprocityProfile` tracks photographed scenes and filters to tailor the Contact badge and message draft, applying Dubberly, Pangaro, and Haque’s (2009) conversational loop while noting shot counters remain a simplified proxy.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D meshes clashed with my flat colorful illustration style, choosing **p5.js** for the viewfinder canvas (`CONFIG.camera`) and **GSAP** for flash and Polaroid ejection. Keeping every constant inside `js/config.js` supports fast live edits.

## 4. What Testing Taught Me
Early testing revealed two issues: my first camera draft had heavy borders and double headers that made the layout hard to read, and a classmate initially missed that white Polaroids developed over time. Stripping visual clutter and adding a clear `Developing 0% → 100%` label with click-to-shake resolved both.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
