# Şimal Altındağ: Personal Website

**Live site:** https://altindagsimal.github.io/  
**Course:** NMED 3203, Interactive Media Applications (Yaşar University, Mert Seven, PhD)  
**In-class assignment cards:** https://altindagsimal.github.io/#in-class-assignments  
**Project note:** [PROJECT-NOTE.md](./PROJECT-NOTE.md) · **Process:** [process/](./process/README.md)

A handmade, collage-style portfolio where visitors can touch almost everything, and a small cartoon of me reacts.

## Interaction promise

> Because of **Agency**, visitors can change, pop, spin and open the things on my site in any order, and because of **Reciprocity**, the site responds by reacting to what they touch and telling them about it at the end, which shows them that I make things by hand and like company while doing it.

## Premises and where they live in the code

All rules are in `site.js`. All adjustable numbers are in the `DESIGN` block at the top of that file.

| Premise | What happens | Where | What to change |
|---|---|---|---|
| **Agency** (01) | Each click gives a letter of my name its next pattern | `HERO HARFLERİ`, list `order` | Order of the patterns |
| **Agency** | Hold the gum until it pops. Let go early and it shrinks | `SAKIZ`: `start`, `stop`, `pop` | `gumSeconds`, `gumMaxScale` |
| **Agency** | Spin the record. The top photo is worked out from its angle | `PLAK`: `read`, `snap` | List `PHOTOS` |
| **Agency** | The faster the page scrolls, the more the frames swing | `ÇERÇEVE DUVARI` | `frameSway`, `frameSwayMax` |
| **Reciprocity** (02) | My cartoon cheers when a letter is changed | `cheer()` | `cheerSeconds` |
| **Reciprocity** | Cursor Şimal looks at what you point at and changes her face | `FAREYLE GEZEN ŞİMAL`: `FACES`, `look()` | `buddyLag`, `buddySleep` |
| **Reciprocity** | The sentence above the letter is built from what you did | `KARŞILIKLILIK`: `did`, `remember()` | The texts in `say` |

**Other ways to use it:** letters, gum, frames and record also work with Tab and Enter or Space, and the record has arrow buttons. The cursor cartoon needs a mouse, so on phones the cartoon in the hero and the sentence above the letter do the reacting. All text can be read without touching anything, and animations are reduced when the device asks for it.

## Libraries, chosen with the Interaction Atlas

- **Starting cluster:** Motion & Time.
- **Used:** [GSAP](https://gsap.com/) 3.12.5 with ScrollTrigger and Draggable, for the letters, record, gum and envelope. [Lenis](https://lenis.dev/) 1.1.18, for smooth scrolling and the scroll speed that swings the frames. Both are copied into `vendor/`.
- **Considered but not used:** Matter.js. A full physics engine was too much for a spin and a swing, and harder to explain and change.

## Files

```text
index.html  site.css  site.js   the home page
letters.js                      shapes of the cut-out and stitched letters
assets/  fonts/  vendor/        images, fonts and libraries
process/                        process images with captions
in-class-.../                   the five in-class assignments, each with its own README
```

Assignment 1, Spatial Resonator, has its own repository: https://altindagsimal.github.io/premise-remix/

## AI use note

I used **Google Antigravity** for the earlier versions of my site and to prepare the first content and Figma images. I used **Claude** for the code, the drawings and the first draft of the documentation of this version.

What I rejected or corrected:

1. The first new version looked too much like my old Figma midterm. I asked for the same feeling, not a copy, and had it redesigned from my own Pinterest board.
2. I didn’t like how my projects were displayed, so they became framed posters on a wall.
3. The first cartoon of me looked old and a bit scary. I rejected it and had a cuter one drawn from my photos.
4. The film-strip menu looked too mechanical, so it was rebuilt as cut-out negatives made from my own photos.

## Credits

- **Photographs, posters and life story:** Şimal Altındağ.
- **Course framework and in-class assets:** Interactive Media Applications lab., Mert Seven, PhD.
- **Libraries:** GSAP (standard GSAP licence) and Lenis (MIT).
- **Fonts:** Special Elite (Apache 2.0). Abril Fatface, Dela Gothic One, Alfa Slab One and Chonburi (SIL Open Font License). Stitched lettering is based on the Hershey fonts.
