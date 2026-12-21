# Project Note: Touch Anything, I’ll React

## 1. Promise

My site promises that getting to know me feels like going through a handmade scrapbook with me sitting next to you. The first screen says it: “Touch anything you like here. I’ll react.” Visitors discover it by clicking a letter of my name. Its pattern changes and my cartoon cheers. The promise continues until the last section, where the site tells them what they touched.

## 2. Premises and Theory

I combined **Agency** and **Reciprocity**. Because of Agency, visitors can change my letters, pop my gum, spin my record and open my posters in any order. Because of Reciprocity, my cartoon looks at what they point at and changes her face, and the sentence above the letter is built from their actions. Without the first premise, the second has nothing to answer.

From Shneiderman (1983) I took the idea of acting directly on visible objects and seeing the result at once. So there are no menus for these actions: visitors hold the gum itself, and it shrinks if they let go early. The limit is that people must notice what can be touched, so I added small hints. Dubberly, Pangaro and Haque (2009) separate systems that only react from systems that learn. This made me count visitors’ actions in `did` and answer with them. The limit is clear: my site remembers one visit, but it does not really converse.

## 3. Libraries and Decisions

I started from the Motion & Time cluster of the Atlas. **GSAP** moves the letters, record and envelope, and **Lenis** smooths scrolling and gives the speed that swings my frames. I considered Matter.js for a falling photo pile, but full physics was too much for a spin and a swing. I would defend the frames: my posters look like they belong to someone.

## 4. What Testing Taught Me

I tried every version myself and kept changing what felt wrong. The biggest surprise was my own cartoon: I expected her to feel friendly, but she looked old and scary. I had her redrawn with a round face and big eyes.

---

## References

- Dubberly, H., Pangaro, P., & Haque, U. (2009). *What is interaction? Are there different types?* Interactions, 16(1), 69–75. https://www.dubberly.com/articles/what-is-interaction.html
- Shneiderman, B. (1983). *Direct Manipulation: A Step Beyond Programming Languages.* IEEE Computer, 16(8), 57–69. https://doi.org/10.1109/MC.1983.1654471
- Seven, M. (2026). *NMED 3203 Interactive Media Applications Lab & Interaction Atlas.* https://mertseven.com/ima/lab/bibliography.html
