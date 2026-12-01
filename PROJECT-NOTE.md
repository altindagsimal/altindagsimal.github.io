# Project Note — My 1960s Analog Darkroom

## 1. Promise
My site promises that getting to know me feels like stepping inside my 1960s analog darkroom. Visitors discover this immediately: pulling the ceiling lamp chain shifts the room’s glow, picking up my 35mm SLR, Polaroid, Rolleiflex, hanging prints, or sketchbook reveals my work, and exposing film dips a wet print into the ceramic tray while my wax-sealed envelope replies.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** inside one illustrated room. Because of **Agency**, visitors pull the lamp chain (`L`), click my vintage cameras, hanging prints, enlarger (`Space`), ceramic tray (`A`), sketchbook, and envelope (`js/main.js`). Applying Shneiderman’s (1983) direct manipulation, every physical object yields immediate visual and acoustic feedback with keyboard alternatives, bounded by `CONFIG.limits.dipCooldownMs`. Because of **Temporality**, the submerged print inside the ceramic tray starts hazy (`0%`) and runs `RULES.developmentRatio` (`js/rules.js`), emerging over ten seconds as the wall clock counts down. Drawing on Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—prints unfold patiently, while clicking the tray ripples the liquid to accelerate emergence. Because of **Reciprocity**, `RULES.reciprocityEnvelope` tracks which cameras and objects visitors explored, stamping my Contact envelope—applying Dubberly, Pangaro, and Haque’s (2009) conversational loop while noting action counts remain a simplified proxy.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D meshes clashed with my warm gouache darkroom illustration, choosing **p5.js** for volumetric lamp rays, dust, and tray ripples (`CONFIG.darkroom`) and **GSAP** for exposure flash and transitions. Keeping constants in `js/config.js` enables live edits.

## 4. What Testing Taught Me
Early drafts still looked like boxed webpage cards, and a classmate missed that pale prints developed over time. Replacing web boxes with a full-bleed illustrated darkroom, live tray ripples, and a wall-clock countdown made the space feel genuinely alive.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
