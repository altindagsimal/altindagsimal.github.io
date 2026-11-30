# Process Outputs — From Static Figma Collage to Interactive Analogue Scrapbook

**Student:** Esma Şimal Altındağ (`@altindagsimal`)  
**Course:** NMED 3203 – Interactive Media Applications (Assignment 2)

This folder documents the design process of my personal site (`altindagsimal.github.io`), showing how my early static Figma prototype (`EsmaŞimalAltındağ_Midterm`) evolved into an interactive web experience powered by **p5.js** and **GSAP** around three premises: **Agency × Temporality × Reciprocity**.

---

## 1. Information Architecture, Wireframe & Interaction Flow

![Information Architecture, Wireframe and Interaction Flow](./00-wireframe-and-flow.svg)

**Caption:** I drew this wireframe and flow diagram to map how all six required sections (*Header & Navigation, Hero, About, Portfolio / Projects, Contact, Footer*) connect through a single interaction promise. Instead of treating my sections as separate static slides, I connected **Agency** (opening the envelope, dragging scrapbook stamps, filtering projects, winding the 35mm film strip, switching Retro TV channels), **Temporality** (a darkroom development timer that gradually develops my Kodak 400 photographs from sepia negatives into full-color frames as the visitor stays on the site), and **Reciprocity** (a live studio dialogue banner and Retro TV screen that notice which works the visitor explores and reply in kind).

---

## 2. Early Prototype (Figma) vs. Final Interactive Decisions

### A. Hero & Envelope Navigation (`01-figma-hero-prototype.png` & `02-figma-envelope-navigation.png`)

![Early Figma Hero Prototype](./01-figma-hero-prototype.png)
![Early Figma Envelope Menu Prototype](./02-figma-envelope-navigation.png)

**Caption:** In my early Figma prototype, the black-and-white optical ribbon behind my portrait was a flat static illustration and the pink envelope (`SA`) only swapped between two fixed frames. In the final website, I replaced the static background with a live **p5.js** optical-wave canvas (`CONFIG.ribbon`) that bends with cursor velocity and keyboard wave keys, and I animated the pink envelope flap with **GSAP** while adding draggable scrapbook stamps so the visitor can physically rearrange my hero desk (**Agency**).

---

### B. About Me Scrapbook (`03-figma-about-collage.png`)

![Early Figma About Me Prototype](./03-figma-about-collage.png)

**Caption:** My early Figma *About Me* screen had a burgundy background, lime-green intersecting stripes, my portrait in an ornate green frame, and a washi-taped card telling my story from Düzce to ranking 4,185th in YKS for a full scholarship at Yaşar University's New Media and Communication department. In the final site, I kept this exact colour palette and personal bio, and added interactive **Story Lens Cards** (*Origin & Scholarship*, *Way of Making*, *Forest & Backpack Dream*) that update the site's reciprocity dialogue when clicked or focused via keyboard.

---

### C. Portfolio / Projects (`04-figma-projects-overview.png`)

![Early Figma Projects Prototype](./04-figma-projects-overview.png)

**Caption:** My early prototype only showed five static poster and photography cards (*8 Mart Film Screening*, *Kent Konseyi Meetup*, *Toplu Yoga Event*, *Emotion Eye Photography*, and *Cinsiyetsiz Koltuklar Workshop*). For the final site, I added my NMED 3203 course project **Spatial Resonator** (`./premise-remix/`) with its live playable link, added category filtering and card reordering controls (**Agency**), and built an ornate vintage red frame lightbox that tracks which discipline the visitor inspects most (**Reciprocity**).

---

### D. Analogue 35mm Film Gallery (`05-figma-gallery-filmstrip.png`)

![Early Figma Gallery Prototype](./05-figma-gallery-filmstrip.png)

**Caption:** In my early Figma prototype, the two 35mm Kodak 400 film strips on the mustard-yellow background were static images. In the final website, I turned the film strips into a time-based **Analogue Darkroom** (**Temporality**): frames begin as under-developed sepia negatives and gradually develop into full colour as the visitor spends time on the page (or clicks/presses `D` to agitate the developer bath), and the film reel can be wound left/right with buttons, drag, or arrow keys.

---

### E. Contact & Retro Red CRT Television (`06-figma-contact-retro-tv.png`)

![Early Figma Contact Prototype](./06-figma-contact-retro-tv.png)

**Caption:** In my early Figma prototype, the red portable CRT television on the navy-blue background held non-interactive mockup rectangles for *Name*, *Mail*, and *Message*, and listed my personal phone number. Following the Assignment 2 privacy guidelines, I removed my phone number, added my GitHub (`github.com/altindagsimal`), and turned the red CRT TV into a live interactive terminal with working channel buttons (`CH 1–4`) that pre-fill a personalized conversation starter based on which sections and projects the visitor explored (**Reciprocity**).
