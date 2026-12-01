# Project Note — 1960s Analog Darkroom Lab

## 1. Promise
My site promises that getting to know me feels like stepping inside my 1960s analog darkroom. Visitors discover this immediately: pulling the safelight chain shifts the room’s glow, picking one of five vintage camera rolls dips a sheet into the chemical bath, and watching each print emerge clips it onto the drying line while my Contact envelope replies.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** as one physical system. Because of **Agency**, visitors pull the safelight chain (`L`), switch five camera negatives (`←`/`→`), dip sheets (`Space`), agitate the chemical tray (`A`), filter projects, and open my fullscreen light-table (`js/main.js`). Applying Shneiderman’s (1983) direct manipulation, every tactile action yields immediate visual and acoustic feedback with keyboard alternatives, bounded by `CONFIG.limits.dipCooldownMs`. Because of **Temporality**, dipped sheets start hazy (`0%`) and run `RULES.developmentRatio` (`js/rules.js`), emerging into archival contrast over ten seconds as the GraLab timer ticks. Drawing on Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—prints unfold patiently, while tray agitation lets impatient visitors accelerate emergence. Because of **Reciprocity**, `RULES.reciprocityEnvelope` tracks which camera rolls and safelight visitors used, stamping a personalized Film Lab Order Envelope in Contact—applying Dubberly, Pangaro, and Haque’s (2009) conversational loop while noting roll counts remain a simplified proxy.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D meshes clashed with my tactile vintage darkroom aesthetic, choosing **p5.js** for chemical bath ripples and enlarger dust (`CONFIG.darkroom`) and **GSAP** for lamp swing, exposure flash, and clothesline clipping. Keeping constants in `js/config.js` enables live edits.

## 4. What Testing Taught Me
Early drafts felt like scrolling cards, and a classmate missed that pale prints developed over time. Rebuilding the hero as a full-screen darkroom with a GraLab timer, live ripples, and tray agitation made the temporal rule unmistakable.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
