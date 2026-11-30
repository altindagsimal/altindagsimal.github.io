# Project Note — Living Collage

## 1. Promise
My site promises that getting to know me feels like co-creating a colorful paper collage wall. Visitors discover this immediately in the hero: clicking the canvas or pressing Space stamps geometric cutouts, dragging stickers rearranges my story tags, switching palettes recolors the studio, and staying blooms my Forest Journal while my studio stamps a tailored Contact Postcard.

## 2. Premises and Theory
I combined **Agency**, **Temporality**, and **Reciprocity** so each depends on the others. Because of **Agency**, visitors stamp paper cutouts, drag six stickers, switch four risograph palettes, and filter or reorder project cards (`js/main.js`). Applying Shneiderman’s (1983) continuous visible object manipulation, every sticker and cutout responds physically with keyboard alternatives (`Space`, `S`, `T`), bounded by `CONFIG.limits.actionCooldownMs`. Because of **Temporality**, dwell duration and `[🌱 Bloom +5s]` actions run `RULES.bloomRatio` (`js/rules.js`), growing my Forest Journal across twenty-eight seconds. Inspired by Hallnäs and Redström’s (2001) slow technology—designing for reflection rather than instant consumption—I hid my forest-studio note until eighty-five percent bloom, while adding manual bloom boosts so visitors never feel blocked. Because of **Reciprocity**, `RULES.dialogueReply` observes whether visitors act as Collage Makers, Project Explorers, or Story Readers and stamps their Contact Postcard with a matching badge and message, applying Dubberly, Pangaro, and Haque’s (2009) conversational loop model while noting that action counters remain a simplified proxy for dialogue.

## 3. Libraries and Decisions
In the Interaction Atlas, I compared **p5.js**, **GSAP**, and **Three.js** across Creative Coding and Animation clusters. I rejected Three.js because heavy 3D shaders clashed with my flat paper-cutout style, choosing **p5.js** for the cutout canvas (`CONFIG.agency`) and **GSAP** for sticker motion. I defend isolating every threshold inside `js/config.js` for live edits.

## 4. What Testing Taught Me
When a friend tested my early prototype without explanation, she tried dragging the paper stickers and asked if the site noticed what she clicked. I added draggable stickers, the Forest Bloom meter with `[🌱 Bloom +5s]`, and the auto-stamped Reciprocity Postcard so the system visibly answers her choices.

---

## References (Not Counted in the 300-Word Note)
- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Hallnäs, L., & Redström, J. (2001). *Slow Technology – Designing for Reflection.* Personal and Ubiquitous Computing, 5(3), 201–212. https://doi.org/10.1007/PL00000019
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
