# Project Note — Interactive Scrapbook

## 1. Promise
My site promises that getting to know me feels like opening a handmade scrapbook and developing a 35mm film roll. Visitors discover this immediately: moving the cursor bends my optical wave ribbon, clicking the pink button unfolds my `SA` envelope menu, dragging stamps rearranges my desk, and staying develops my Kodak 400 photographs while my studio replies.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** so each depends on the others. Because of **Agency**, visitors unfold my envelope, drag stamps, filter projects, and wind the 35mm reel (`js/main.js`). Applying Shneiderman’s (1983) continuous visible object manipulation, stamps and cards respond physically with keyboard alternatives (`M`, `S`, `D`, arrows), bounded by `CONFIG.limits.actionCooldownMs`. Because of **Temporality**, dwell time and `[D]` agitations run `RULES.developmentRatio` (`js/rules.js`), shifting my 35mm frames from sepia negatives into full colour over twenty-eight seconds. Inspired by Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—I hid a forest-studio note until eighty-five percent development, while adding manual agitation so visitors never feel blocked. Because of **Reciprocity**, `RULES.dialogueReply` tracks whether visitors inspect code, posters, or film and auto-tunes my Retro Red CRT TV (`CH 1–4`), applying Dubberly, Pangaro, and Haque’s (2009) conversational loop model while noting that click counters remain a simplified proxy for dialogue.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D shaders clashed with my flat collage style, choosing **p5.js** for the op-art ribbon (`CONFIG.ribbon`) and **GSAP** for envelope and card motion. I defend isolating every threshold inside `js/config.js` for live edits.

## 4. What Testing Taught Me
When a friend tested the site without explanation, she opened the envelope and dragged stamps, but scrolled past the sepia 35mm gallery thinking the muted colours were static. I added the live darkroom meter and `[☀ Agitate Bath / D]` button so temporal development invites action.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
