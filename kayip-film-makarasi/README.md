# Kayıp Film Makarası — Ferah Koy Açık Hava Sineması

**Course:** NMED 3203 – Interactive Media Applications (Yaşar University · Instructor: Mert Seven, PhD)  
**Author:** Şimal Altındağ (`@altindagsimal`)  
**Type:** Asset-Based Creation (3D Interactive Mini-Adventure built on IMA Lab Assets)

## 1. Concept
Before the traditional open-air summer cinema screening starts in **Ferah Koy**, **3 film reels** (*Makara I · Deniz*, *Makara II · Kumsal*, *Makara III · Melodi*) have gone missing around the 3D island. Playing as the **Detective** (`char.detective`), you explore the island, talk to residents (`char.librarian`, `char.captain`, `char.traveler`, `char.catcoat`), or toggle your **Clue Lens (`[F]`)** to uncover hidden glowing film canisters on your own—then screen the rescued film on the 3D outdoor cinema screen!

## 2. Two Design Premises (`Agency × Possibility`)
- **Premise 01 · Agency:** Visitors freely navigate the 3D island (click-to-walk on the terrain, `WASD`/Arrows, or auto-walk buttons), rotate/zoom the camera, switch Night/Day lighting (`T`), and toggle the Detective Clue Lens (`F`).
- **Premise 05 · Possibility:** Every missing film reel can be recovered through **two independent routes** (*Dialogue with residents* vs. *Clue Lens discovery*). The combination of routes you choose dynamically unlocks **3 different animated short-film endings** on the 3D cinema screen (*Belgesel*, *Film Noir*, or *Director's Cut*).

## 3. IMA Lab Assets & Credits
- **Engine, Style, Island & Characters:** Built with official assets from **Interactive Media Applications lab., Mert Seven, PhD** (`https://mertseven.com/ima/lab/assets.html`):
  - **Style:** `Montour` (`montour.js` + `gorunum.js` engraving shader & outlines)
  - **Island Plan:** `C2 · Open Cove / Ferah Koy` (`ferah-koy.js` + `arazi.js` + `ada-sahne.js`)
  - **Characters:** `char.detective`, `char.librarian`, `char.captain`, `char.traveler`, `char.catcoat` (`karakterler.js`, `sakinler.js`, `parcalar.js`)
  - **3D Library:** Three.js r160 (MIT licence)
- **Custom Additions:** 3D Open-Air Cinema Screen with live animated `CanvasTexture`, 35mm vintage projector & light cone, glowing Clue Lens aura & hidden 3D film reel canisters, Turkish dialogue & branching endings, Web Audio sound effects, and live parameter editor (`</> Kod [C]`).

## 4. Controls
- **Click ground / `WASD` / Arrow keys:** Walk around the 3D island
- **Drag / Scroll:** Orbit and zoom camera
- **`F`:** Toggle Detective Clue Lens (reveals hidden 3D film canisters)
- **`E`:** Interact with nearby character or revealed film reel
- **`T`:** Switch Night / Day atmosphere
- **`C`:** Open live `js/config.js` parameter editor
