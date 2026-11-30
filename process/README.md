# Process Outputs — Designing the Living Risograph Collage Studio

**Student:** Esma Şimal Altındağ (`@altindagsimal`)  
**Course:** NMED 3203 – Interactive Media Applications (Assignment 2)

This folder documents the information architecture, wireframes, and prototype evolution of my personal website (`altindagsimal.github.io`).

---

## 1. Information Architecture, Wireframe & Interaction Flow

![Wireframe and Information Architecture](./01-wireframe-architecture.svg)

**Caption:** I created this wireframe and flow diagram to plan how all six required sections (*Header & Navigation, Hero, About, Portfolio / Projects, Contact, Footer*) connect through one shared interaction promise. Rather than isolating an effect inside the hero, I designed a dependency chain across three premises: visitor actions on the collage board and project cards (**Agency**) combine with visit duration in the Forest & Travel Bloom timer (**Temporality**) to drive the live Studio Dialogue bar and custom Contact Postcard stamp (**Reciprocity**).

---

## 2. Prototype Evolution — From Static Collage to Interactive System

![Prototype Evolution Diagram](./02-prototype-evolution.svg)

**Caption:** My early layout treated collage stickers, botanical cutouts, and project cards as static illustrations. When I tested the early prototype with a friend without explanation, she immediately tried to drag the paper stickers and click the canvas shapes, then asked whether the page remembered what she clicked. Based on this observation, I added the **p5.js** interactive collage stamping canvas, **GSAP** draggable stickers and mood-palette switcher, the visible **Forest Bloom Timer** (`0% → 100%`) with a manual `[🌱 Bloom +5s]` button, and the **Reciprocity Postcard** that dynamically stamps a custom badge onto the Contact section based on what the visitor explored most.
