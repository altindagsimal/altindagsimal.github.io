# Project Note — Analog Camera Studio

## 1. Promise
My site promises that getting to know me feels like looking through my colorful analog camera. Visitors discover this immediately: panning the viewfinder explores five illustrated chapters of my life, swapping color-gel filters tints the lens, pressing the shutter ejects a live Polaroid, and watching each print develop reveals handwritten notes while my Film Lab Receipt replies.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** so each shapes the others. Because of **Agency**, visitors aim the viewfinder, switch four color gels, press the shutter (`Space`), shake prints (`S`), and filter project slides (`js/main.js`). Applying Shneiderman’s (1983) continuous visible object manipulation, every dial and click gives immediate visual and acoustic feedback with keyboard alternatives, bounded by `CONFIG.limits.shutterCooldownMs`. Because of **Temporality**, each Polaroid emerges hazy (`0%`) and runs `RULES.developmentRatio` (`js/rules.js`), sharpening into vivid color over sixteen seconds while revealing a story note. Drawing on Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—images unfold patiently, with a click-to-shake gesture so visitors never feel stuck. Because of **Reciprocity**, `RULES.reciprocityProfile` tracks photographed scenes and gels to print a tailored Film Lab Receipt in Contact, applying Dubberly, Pangaro, and Haque’s (2009) conversational loop while noting shot counters remain a simplified proxy for dialogue.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D meshes clashed with my flat colorful illustration style, choosing **p5.js** for the viewfinder canvas (`CONFIG.camera`) and **GSAP** for flash and Polaroid ejection. I defend keeping every constant inside `js/config.js` for live edits.

## 4. What Testing Taught Me
When a classmate tested my camera without explanation, she snapped a Polaroid immediately but missed that the hazy frame was developing over time. I added the `Developing 0% → 100%` badge and click-to-shake boost so the temporal rule communicates clearly.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
