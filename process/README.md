# Process Outputs — Designing Şimal’s Colorful Analog Camera & Polaroid Studio

**Student:** Şimal Altındağ (`@altindagsimal`)  
**Course:** NMED 3203 – Interactive Media Applications (Assignment 2)

This folder documents the wireframe, information architecture, and iterative prototype decisions behind my personal website (`altindagsimal.github.io`).

---

## 1. Information Architecture, Wireframe & Interaction Flow

![Wireframe and Camera Interaction Architecture](./01-wireframe-camera-flow.svg)

**Caption:** I created this wireframe and flow diagram to design a single world metaphor—a colorful analog camera and Polaroid studio—that unites all six required sections (*Header & Navigation, Hero Viewfinder, About Contact Sheet, Portfolio Light-Table, Contact Film Lab, Footer*). Visitor actions inside the viewfinder and shutter (**Agency**) produce physical Polaroid prints that chemically develop over time (**Temporality**), which in turn generate a personalized Film Lab Receipt and conversation prompt in the Contact section (**Reciprocity**).

---

## 2. Prototype Evolution & Peer Testing Findings

![Prototype Evolution Diagram](./02-prototype-evolution.svg)

**Caption:** My first draft used a standard boxed card layout that felt disconnected from my real interests in photography, cinema, travel, and colorful design. I rebuilt the entire site around a live **p5.js** camera viewfinder and **GSAP** Polaroid ejection slot. When a classmate tested the new prototype without explanation, she snapped a Polaroid right away but did not immediately notice that the hazy print was developing over time. Adding the live `Developing 0% → 100%` badge and the **Shake to Develop (`[S]`)** gesture made the temporal rule intuitive and rewarding.
