/* ============================================================
   AYARLAR: hocan "bunu değiştir" derse ilk bakılacak yer burası.
   ============================================================ */
const DESIGN = {
  stitchSeconds: 1.6,   // nakışın işlenme süresi
  gumSeconds: 1.6,      // sakız kaç saniyede patlasın
  gumMaxScale: 3.8,     // patlamadan önceki en büyük boyu
  frameSway: 0.05,      // kaydırınca çerçeveler ne kadar sallansın (0 = sabit)
  frameSwayMax: 7,      // en fazla kaç derece
  scrollSpin: 90,       // kaydırınca plak kaç derece dönsün
  buddyLag: 0.45,       // farenin yanındaki Şimal ne kadar geriden gelsin (saniye)
  buddySleep: 6,        // fare kaç saniye durursa uyusun
  cheerSeconds: 1.4,    // harfe basınca Şimal kaç saniye sevinsin
  happyLetters: 20,     // mesaj kaç harf olunca mektubun yanındaki Şimal sevinsin
};

(() => {
/* ============ İÇERİK ============ */
const IMG = 'assets/img/', PH = 'assets/photos/', FR = 'assets/freelance/', LAB = 'https://altindagsimal.github.io/';
const PHOTOS = [
  [IMG + 'g-cat-leaves.webp', 'My cat Porti in the leaves'],
  [IMG + 'f-snow.webp', 'Snow day'],
  [IMG + 'g-house.webp', 'The wooden house'],
  [PH + 'photo-04-analog-lightleak.jpg', 'Sunglasses and a light leak'],
  [IMG + 'f-smile.webp', 'A big smile'],
  [IMG + 'g-family-table.webp', 'A long table in the garden'],
  [IMG + 'g-girl-camera.webp', 'In the mirror'],
  [IMG + 'g-garden-mower.webp', 'The garden in 35mm'],
  [IMG + 'f-pizza.webp', 'Pizza night'],
  [PH + 'photo-01-street-portrait.jpg', 'Street portrait'],
  [PH + 'photo-05-mirror-film.jpg', 'Mirror study'],
  [PH + 'photo-02-canon-graffiti.jpg', 'Behind the lens'],
  [PH + 'photo-03-flower-market.jpg', 'Street florist'],
  [IMG + 'f-night.webp', 'Cheek to cheek'],
  [IMG + 'g-cat-sleep.webp', 'Porti, afternoon nap'],
];
// [görsel, yazı, paspartu deseni, masaüstü yükseklik (vw), mobil yükseklik (vw)]
const WALL = {
  club: [
    [IMG + 'p-8mart.webp', '8 March: Inspiring Stories of Women', 'dotsPink', 15.5, 36],
    [IMG + 'p-yoga.webp', 'Group Yoga Event', 'stripeRed', 10.5, 28],
    [IMG + 'p-kent-konseyi.webp', 'Kent Konseyi Kadın Meclisi', 'checkBlue', 16, 36],
    [IMG + 'p-eyes.webp', 'Eye triptych', 'dotsRed', 14, 44],
    [IMG + 'p-cinsiyetsiz.webp', 'Gender-Neutral Seats Workshop', 'stripeYellow', 15.5, 40],
  ],
  free: [
    [FR + '01-baglum-campaign.jpg', 'Bağlum Öğretmenleri, campaign', 'stripeGreen', 16, 28],
    [FR + '06-muzeler-haftasi.jpg', 'Museums Week, Düzce', 'dotsGreen', 21, 34],
    [FR + '02-baglum-logo.jpg', 'Bağlum Öğretmenleri, logo', 'dotsYellow', 11, 26],
    [FR + '05-bilisim-haftasi.jpg', 'Informatics Week, Düzce', 'stripeRed', 21, 34],
    [FR + '08-istiklal-marsi.jpg', '12 March, İstiklal Marşı', 'stripeBlue', 19, 34],
    [FR + '03-ugr-breakbulk-post.jpg', 'UGR, BreakBulk Middle East 2026', 'plaid', 15, 28],
    [FR + '07-enerji-tasarrufu.jpg', 'Energy Saving Week, Düzce', 'dotsPink', 19, 34],
    [FR + '09-afet-riskleri.jpg', 'Disaster Risk Reduction Day, Düzce', 'checkBlue', 19, 34],
    [FR + '04-ugr-breakbulk-banner.jpg', 'UGR, BreakBulk banner', 'stripeYellow', 9, 21],
  ],
};
const NAILS = [
  ['agency', 'Agency · Lantern Field', 'Premise 01 · Agency', 'The slower you move the lantern, the closer the lights come. Holding back becomes the way to play.', 'stripeRed'],
  ['reciprocity', 'Reciprocity · Counter (Barista)', 'Premise 02 · Reciprocity', 'The barista remembers your last three orders and treats you as a stranger, a familiar face or a regular.', 'dotsBlue'],
  ['feedback', 'Feedback · The Thermal Loop', 'Premise 03 · Feedback', 'Hidden heat momentum becomes visible as waves, so you can let go before it overshoots.', 'waves'],
  ['temporality', 'Temporality · Steep, The Memory of Tea', 'Premise 04 · Temporality', 'How long you hold deepens the tea, and your last five cups stay on the shelf.', 'checkBlue'],
  ['asset-based', 'Asset Based · Kayıp Film Makarası', 'Premise 04 · Temporality × Premise 05 · Possibility', 'An open-air cinema in 3D. Listen patiently or rush the shot, and one of three short films plays at the end.', 'dotsYellow'],
];

/* ============ DESENLER: paspartular, tırnaklar ve harfler aynı desenleri kullanır ============ */
const R = '#d7263d', P = '#f79dbc', Y = '#f7c948', B = '#2743b8', G = '#0f6b4c', C = '#fff8ec', W = '#5e0f22', L = '#a9c43a';
const bg = (w, h, f, s) => [w, h, `<rect width="${w}" height="${h}" fill="${f}"/>${s}`];
const bars = (a, b, w = 20) => bg(w, w, a, `<rect width="${w / 2}" height="${w}" fill="${b}"/>`);
const dots = (a, b) => bg(26, 26, a, `<circle cx="6.500" cy="6.500" r="4.600" fill="${b}"/><circle cx="19.500" cy="19.500" r="4.600" fill="${b}"/>`);
const PATTERNS = {
  stripeRed: bars(C, R), stripeGreen: bars(C, G), stripeYellow: bars(C, '#e8a51c'), stripeBlue: bars(C, B),
  dotsPink: dots(P, R), dotsRed: dots(C, R), dotsGreen: dots(G, C), dotsYellow: dots(Y, B), dotsBlue: dots('#c9def2', B),
  checkBlue: bg(28, 28, C, `<rect width="14" height="14" fill="${B}"/><rect x="14" y="14" width="14" height="14" fill="${B}"/>`),
  plaid: bg(36, 36, L, `<rect width="12" height="36" fill="${W}" opacity=".75"/><rect width="36" height="12" fill="${W}" opacity=".75"/><rect x="22" width="3" height="36" fill="${C}"/><rect y="22" width="36" height="3" fill="${C}"/>`),
  waves: bg(40, 24, G, `<path d="M-10 12q10-14 20 0t20 0 20 0" fill="none" stroke="${P}" stroke-width="7"/>`),
};
const cssPattern = n => { const [w, h, s] = PATTERNS[n]; return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${s}</svg>`)}")`; };

const FACE = Object.fromEntries([['smile', 'assets/me/c-smile.webp'], ['wow', 'assets/me/c-wow.webp'], ['wink', 'assets/me/c-wink.webp'], ['kiss', 'assets/me/c-kiss.webp'], ['gum', 'assets/me/c-gum.webp'], ['love', 'assets/me/c-love.webp'], ['sleep', 'assets/me/c-sleep.webp'], ['camera', 'assets/me/c-camera.webp']].map(([n, s]) => { const i = new Image(); i.src = s; return [n, i]; }));

/* ============ YARDIMCILAR ============ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 800px)').matches;
gsap.registerPlugin(ScrollTrigger, Draggable);
let lenis = null;
if (!calm) { lenis = new Lenis({ lerp: .11 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); window.lenis = lenis; }
function goTo(hash) { const el = $(hash); if (!el) return; lenis ? lenis.scrollTo(el, { duration: 1.3, force: true }) : el.scrollIntoView(); history.replaceState(null, '', hash); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); goTo(a.getAttribute('href')); } });

/* ============ KARŞILIKLILIK (Reciprocity) ============
   Ziyaretçinin yaptıklarını sayar. Mektubun üstündeki cümle buna göre değişir. */
const did = { letters: 0, pops: 0, posters: 0, photos: 0 };
function remember(what) {
  did[what]++;
  const say = [[did.letters, 'changed my letters'], [did.pops, 'popped my gum'], [did.posters, 'looked at my posters'], [did.photos, 'went through my photos']]
    .filter(x => x[0]).map(([n, t]) => t + (n > 1 ? ` ${n} times` : ''));
  const list = say.length > 1 ? say.slice(0, -1).join(', ') + ' and ' + say.at(-1) : say[0];
  $('#recap').textContent = `You ${list}. Now you know me a little. Tell me about you.`;
}

/* ============ BÜYÜK GÖRSEL ============ */
const box = $('#box'); let set = [], at = 0;
function show(i) { at = (i + set.length) % set.length; $('#boxImg').src = set[at][0]; $('#boxImg').alt = $('#boxCap').textContent = set[at][1]; }
function openBox(list, i) { set = list; show(i); box.showModal(); lenis && lenis.stop(); if (!calm) gsap.fromTo('#boxImg', { scale: .85, rotation: -3 }, { scale: 1, rotation: 0, duration: .45, ease: 'back.out(1.5)' }); }
box.addEventListener('close', () => lenis && lenis.start());
box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
$('.close').onclick = () => box.close(); $('.prev').onclick = () => show(at - 1); $('.next').onclick = () => show(at + 1);
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });

/* ============ KOLAJ HARFLER ============
   Her harf iki parça: altta makasla kesilmiş kâğıt, üstte harfin kendisi. */
const DEFS = `<pattern id="tex" width="512" height="512" patternUnits="userSpaceOnUse"><image href="assets/collage/paper.png" width="512" height="512"/></pattern><pattern id="newsp" width="640" height="460" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)"><image href="assets/collage/news.webp" width="640" height="460"/></pattern>`;
const chip = ([letter, sheet], fill, under) => `<g class="chip"><path d="${sheet}" fill="${under}"/><path class="ink" d="${letter}" fill="${fill}"/><path d="${sheet}" fill="url(#tex)"/></g>`;
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg>`);
$$('.cut').forEach(d => {
  const w = d.dataset.w, [W0, H0] = LETTERS[w + '_b'], sheets = [C, 'url(#newsp)', C, '#f3d9a4', C];
  d.innerHTML = `<svg viewBox="0 0 ${W0} ${H0}" aria-hidden="true">${LETTERS[w].map((p, i) => chip(p, d.dataset.c, sheets[i % 5])).join('')}</svg>`;
  if (!calm) gsap.from($$('.chip', d), { scale: .3, rotation: () => gsap.utils.random(-40, 40), y: 90, opacity: 0, transformOrigin: '50% 50%', stagger: .06, duration: .8, ease: 'back.out(1.8)', scrollTrigger: { trigger: d, start: 'top 85%' } });
});
function sew(svg, key, color, width, trigger) {
  const { b, s } = LETTERS[key]; svg.setAttribute('viewBox', b.map(Math.round).join(' '));
  svg.innerHTML = s.map(l => `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="${color}" stroke-width="${width}"/>`).join('');
  if (!calm) gsap.from($$('line', svg), { opacity: 0, duration: .01, stagger: DESIGN.stitchSeconds / s.length, delay: trigger ? 0 : .3, scrollTrigger: trigger && { trigger, start: 'top 82%' } });
}
sew($('#hi'), 'hi', Y, 4.6);
$$('[data-stitch]').forEach(s => sew(s, s.dataset.stitch, s.dataset.c, 2.700, s));

/* ============ HERO HARFLERİ (Agency): tıkla, deseni değişsin ============ */
(() => {
  const order = ['dotsPink', 'stripeRed', 'checkBlue', 'waves', 'plaid', 'dotsBlue', 'stripeGreen', 'dotsRed'];
  const start = [2, 0, 3, 1, 4];
  let calmDown; const cheer = () => { $('#lean').classList.add('on'); clearTimeout(calmDown); calmDown = setTimeout(() => $('#lean').classList.remove('on'), DESIGN.cheerSeconds * 1000); };
  const defs = order.map(n => { const [w, h, s] = PATTERNS[n]; return `<pattern id="p-${n}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="scale(2.300)">${s}</pattern>`; }).join('');
  const sheets = [P, Y, C, 'url(#newsp)', C];
  $('#name').insertAdjacentHTML('afterbegin', `<svg class="word" viewBox="0 0 1480 700" role="group" aria-label="Şimal"><defs>${defs}</defs>${LETTERS.name.map((p, i) => chip(p, `url(#p-${order[start[i]]})`, sheets[i])).join('')}</svg>`);
  $$('#name .chip').forEach((g, i) => {
    let k = start[i];
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Change the pattern of the letter ${'ŞİMAL'[i]}`);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    g.addEventListener('click', () => { cheer(); remember('letters'); k = (k + 1) % order.length; $('.ink', g).setAttribute('fill', `url(#p-${order[k]})`); if (!calm) gsap.fromTo(g, { scaleY: .8, rotation: gsap.utils.random(-8, 8) }, { scaleY: 1, rotation: 0, duration: .9, ease: 'elastic.out(1.1,.35)' }); });
    g.addEventListener('pointerenter', () => !calm && gsap.to(g, { rotation: i % 2 ? 4 : -4, y: -10, duration: .3 }));
    g.addEventListener('pointerleave', () => !calm && gsap.to(g, { rotation: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }));
  });
  if (!calm) { gsap.from('#name .chip', { y: -innerHeight, rotation: () => gsap.utils.random(-50, 50), stagger: .1, duration: 1.1, ease: 'bounce.out' }); gsap.from('.lead', { opacity: 0, y: 30, delay: 1.2, duration: .7 }); }

  // Harflerin arkasından yükselir
  if (!calm) gsap.from('#lean', { yPercent: 110, delay: 1.1, duration: 1.1, ease: 'back.out(1.3)' });
})();

/* ============ ÇİZGİLİ KUMAŞ ============ */
(() => {
  const cs = [R, P, Y, C, G, '#8cc7dc', '#ee7d2b', P, L, W, Y, R, C, B, P, '#ee7d2b', '#8cc7dc', G, Y, R], hs = [9, 4, 13, 3, 7, 11, 5, 9, 4, 6, 12, 4, 3, 8, 10, 4, 7, 5, 10, 8];
  $('#textile').innerHTML = cs.map((c, i) => `<i style="background:${c};height:${hs[i]}px"></i>`).join('');
  if (!calm) $$('#textile i').forEach((s, i) => gsap.from(s, { scaleX: 0, transformOrigin: i % 2 ? '100% 0' : '0 0', duration: 1, delay: .5 + i * .05, ease: 'power3.inOut' }));
})();

/* ============ AÇILIR KART + SAKIZ ============ */
(() => {
  const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 42 : 50; pts.push(`${(50 + Math.sin(a) * r).toFixed(1)}% ${(50 - Math.cos(a) * r).toFixed(1)}%`); }
  document.documentElement.style.setProperty('--burst', `polygon(${pts.join()})`);
  $('.door.l').style.background = cssPattern('dotsYellow'); $('.door.r').style.background = cssPattern('dotsYellow'); $$('.door').forEach(d => d.style.backgroundSize = '64px');
  if (!calm && !small) {
    gsap.set('.door', { visibility: 'visible' });
    const st = { trigger: '#card', start: 'top 62%', end: 'top 8%', scrub: .6 };
    gsap.fromTo('.door.l', { rotationY: 0 }, { rotationY: -168, ease: 'power1.inOut', scrollTrigger: st });
    gsap.fromTo('.door.r', { rotationY: 0 }, { rotationY: 168, ease: 'power1.inOut', scrollTrigger: { ...st } });
  }
  const gum = $('#gum'), b = $('#bubble'), tip = $('#gumTip'); let tw = null, pops = 0;
  function start(e) {
    if (e.type === 'keydown') { if (e.repeat || !['Enter', ' '].includes(e.key)) return; e.preventDefault(); }
    if (tw) tw.kill(); tip.textContent = 'Keep going'; gsap.set(b, { opacity: 1 });
    tw = gsap.fromTo(b, { scale: 1 }, { scale: DESIGN.gumMaxScale, duration: DESIGN.gumSeconds, ease: 'power1.in', onComplete: pop });
  }
  function stop() { if (!tw || !tw.isActive()) return; tw.kill(); tip.textContent = 'Too soon, hold longer'; tw = gsap.to(b, { scale: 1, duration: .45, ease: 'elastic.out(1,.5)', onComplete: () => gsap.set(b, { opacity: 0 }) }); }
  function pop() {
    pops++; remember('pops'); tw = null; tip.textContent = pops === 1 ? 'Pop!' : `Pop! That’s ${pops}`; gsap.set(b, { opacity: 0, scale: 1 });
    const Q = gum.offsetWidth * .28;
    for (let i = 0; i < 24; i++) { const s = document.createElement('i'); s.className = 'bit'; gum.append(s); const a = Math.random() * 6.28, r = Q * (.8 + Math.random()); gsap.fromTo(s, { x: Math.cos(a) * Q * .6, y: Math.sin(a) * Q * .6, scale: .4 + Math.random() * 1.6 }, { x: Math.cos(a) * r, y: Math.sin(a) * r + 90, scale: 0, duration: .7 + Math.random() * .5, ease: 'power2.out', onComplete: () => s.remove() }); }
    if (!calm) gsap.fromTo(gum, { rotation: -5 }, { rotation: 0, duration: .9, ease: 'elastic.out(1.2,.3)' });
  }
  gum.addEventListener('pointerdown', start); gum.addEventListener('keydown', start); gum.addEventListener('keyup', stop); gum.addEventListener('contextmenu', e => e.preventDefault());
  ['pointerup', 'pointercancel', 'blur'].forEach(n => addEventListener(n, stop));
})();

/* ============ ÇERÇEVE DUVARI ============
   Kural: sayfa ne kadar hızlı kayarsa çerçeveler çivide o kadar sallanır. */
Object.entries(WALL).forEach(([id, items]) => {
  $('#' + id).innerHTML = items.map(([src, cap, pat, h, mh], i) => `<button class="fr" data-i="${i}" style="--h:clamp(${h * 8}px,${h * .92}vw,${h * 17}px);--mh:${mh}" aria-label="Enlarge: ${cap}">
    <svg class="wire" viewBox="0 0 90 28" aria-hidden="true"><path d="M0 28L45 2l45 26" fill="none" stroke="#6b5a4a" stroke-width="2"/></svg>
    <span class="wood"><span class="mat"><img src="${src}" alt="${cap}"></span></span><span class="tag">${cap}</span></button>`).join('');
  $$('.fr', $('#' + id)).forEach((f, i) => {
    $('.mat', f).style.background = cssPattern(items[i][2]);
    f.onclick = () => { remember('posters'); openBox(items, i); };
    f.onpointerenter = () => !calm && gsap.fromTo(f, { rotation: 0 }, { keyframes: { rotation: [0, 5, -4, 2.5, -1.2, 0] }, duration: 1.8, ease: 'sine.inOut' });
  });
});
if (!calm) {
  const fr = $$('.fr').map((el, i) => ({ el, a: 0, v: 0, k: .75 + (i * 37 % 10) / 18 }));
  let on = false; ScrollTrigger.create({ trigger: '#projects', start: 'top bottom', end: 'bottom top', onToggle: s => on = s.isActive });
  gsap.ticker.add(() => { // basit sarkaç: hız iter, yay geri çeker
    if (!on) return; const push = lenis.velocity * DESIGN.frameSway;
    fr.forEach(f => { f.v += push * f.k * .2 - f.a * .035; f.v *= .95; f.a = gsap.utils.clamp(-DESIGN.frameSwayMax, DESIGN.frameSwayMax, f.a + f.v); if (Math.abs(f.a) + Math.abs(f.v) > .01) $('.wood', f.el).style.transform = `rotate(${f.a.toFixed(2)}deg)`; });
  });
}
$$('.fr .wood').forEach(w => w.style.transformOrigin = '50% -26px');

/* ============ PLAK (Agency) ============
   Kural: en üstteki fotoğraf, plağın toplam açısından hesaplanır. */
(() => {
  const disc = $('#disc'), N = PHOTOS.length, step = 360 / N; let cur = -1;
  disc.innerHTML = PHOTOS.map(([src, cap], i) => `<button class="ph" data-i="${i}" aria-label="Enlarge: ${cap}"><img src="${src}" alt="${cap}" draggable="false"></button>`).join('');
  const place = () => $$('.ph', disc).forEach((p, i) => p.style.transform = `rotate(${i * step}deg) translateY(${-disc.offsetWidth * .4}px)`);
  place(); addEventListener('resize', place);
  const angle = () => gsap.getProperty(disc, 'rotation');
  const read = () => { const i = ((Math.round(-angle() / step) % N) + N) % N; if (i !== cur) { cur = i; $('#cap').textContent = PHOTOS[i][1]; } };
  let vel = 0, last = 0;
  const dr = Draggable.create(disc, { type: 'rotation', allowContextMenu: true,
    onPress() { gsap.killTweensOf(disc); last = this.rotation; vel = 0; },
    onDrag() { vel = vel * .6 + (this.rotation - last) * .4; last = this.rotation; read(); },
    onDragEnd() { snap(angle() + vel * 14); },
    onClick(e) { const p = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.closest && x.closest('.ph')); if (p) openBox(PHOTOS, +p.closest('.ph').dataset.i); } })[0];
  let seen = 0;
  function snap(to, d = 1.1) { if (!seen++) remember('photos'); gsap.to(disc, { rotation: Math.round(to / step) * step, duration: calm ? 0 : d, ease: 'power3.out', overwrite: true, onUpdate: read, onComplete: () => { read(); dr.update(); } }); }
  $('#nextP').onclick = () => snap(Math.round(angle() / step) * step - step, .7); $('#prevP').onclick = () => snap(Math.round(angle() / step) * step + step, .7);
  $$('.ph', disc).forEach(p => p.addEventListener('keydown', e => { if (e.key === 'Enter') openBox(PHOTOS, +p.dataset.i); }));
  read();
  if (!calm) ScrollTrigger.create({ trigger: '#photos', start: 'top 85%', once: true, onEnter: () => { gsap.fromTo(disc, { rotation: DESIGN.scrollSpin * 2 }, { rotation: 0, duration: 2.4, ease: 'power3.out', onUpdate: read, onComplete: () => dr.update() }); } });
})();

/* ============ BEŞ TIRNAK ============ */
$('#nails').innerHTML = NAILS.map(([id, t, premise, line]) => `<a class="nail" href="${LAB}in-class-${id}/" target="_blank" rel="noopener"><span class="tip"><span class="pic"><img src="assets/cards/card-in-class-${id}.svg" alt=""></span></span><small>${premise}</small><strong>${t}</strong><p>${line}</p><em>Open project</em></a>`).join('');
$$('.nail .tip').forEach((t, i) => { t.style.background = cssPattern(NAILS[i][4]); t.style.backgroundSize = ['40px', '46px', '66px', '52px', '46px'][i]; });
if (!calm) gsap.from('.nail', { y: 160, opacity: 0, stagger: .1, duration: .9, ease: 'back.out(1.4)', clearProps: 'all', scrollTrigger: { trigger: '#nails', start: 'top 85%' } });

/* ============ MEKTUP ============
   Gönderince mektup zarfa girer, zarf uçar, mail uygulaması açılır. */
(() => {
  const mail = $('#mail'), form = $('#form'), sent = $('#sent');
  $('#msg').addEventListener('input', e => $('#writer').classList.toggle('on', e.target.value.length >= DESIGN.happyLetters));
  form.onsubmit = e => {
    e.preventDefault(); const f = new FormData(form);
    const open = () => {
      location.href = `mailto:altindagsimal@gmail.com?subject=${encodeURIComponent('Hello from ' + f.get('name'))}&body=${encodeURIComponent('Dear Şimal,\n\n' + f.get('msg') + '\n\n' + f.get('name') + '\n' + f.get('mail'))}`;
      sent.textContent = 'Your mail app is opening. Press send there and it’s on its way to me.';
    };
    $('#writer').classList.add('on');
    if (calm) return open();
    gsap.timeline()
      .to(form, { scaleY: .3, duration: .6, ease: 'power2.in' })
      .to('.flap', { scaleY: -1, transformOrigin: '50% 100%', duration: .35 })
      .to(mail, { rotation: -5, y: 14, duration: .25 }).to(mail, { x: innerWidth, y: -500, rotation: 22, duration: .9, ease: 'power2.in' })
      .add(open).set(mail, { x: 0, y: 90, rotation: 0, opacity: 0 }).set([form, '.flap'], { scaleY: 1 }).to(mail, { y: 0, opacity: 1, duration: .7, delay: .6 });
  };
})();

/* ============ FAREYLE GEZEN ŞİMAL (Reciprocity) ============
   Kural: farenin altındaki şeye bakar, listedeki ilk eşleşmenin yüz ifadesini takar. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const el = $('#buddy'), img = $('#buddyImg'), say = $('#buddySay');
  const FACES = [ // [neyin üstünde, yüz, söz]
    ['[aria-label*="Porti"]', 'love', 'Porti'],
    ['#gum', 'gum', ''],
    ['.ph, .disc, .turn, .shooter', 'camera', ''],
    ['#name .chip', 'wow', 'Click it'],
    ['.fr', 'wink', 'I made this'],
    ['.nail, .patch', 'wow', 'Open it'],
    ['.mail, .writer', 'kiss', ''],
    ['footer', 'kiss', 'Bye'],
    ['a, button', 'wink', ''],
  ];
  ['smile', ...new Set(FACES.map(f => f[1])), 'sleep'].forEach(n => { FACE[n].decode && FACE[n].decode().catch(() => {}); });
  let now = 'smile', idle, x = 0, y = 0;
  const X = gsap.quickTo(el, 'x', { duration: calm ? 0 : DESIGN.buddyLag, ease: 'power3' }), Y = gsap.quickTo(el, 'y', { duration: calm ? 0 : DESIGN.buddyLag, ease: 'power3' }), T = gsap.quickTo(img, 'rotation', { duration: .5, ease: 'power2' });
  function wear(name, text = '') {
    say.textContent = text; if (name === now) return; now = name; img.src = FACE[name].src;
    if (!calm) gsap.fromTo(img, { scale: .7 }, { scale: 1, duration: .5, ease: 'back.out(2.5)' });
  }
  function look() { const u = document.elementFromPoint(x, y), f = u && FACES.find(f => u.closest(f[0])); f ? wear(f[1], f[2]) : wear('smile'); }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const dx = e.clientX - x; x = e.clientX; y = e.clientY;
    if (!el.classList.contains('in')) { gsap.set(el, { x: x + 20, y: y + 18 }); el.classList.add('in'); }
    const flip = x > innerWidth - 230, up = y > innerHeight - 130; el.classList.toggle('flip', flip);
    X(flip ? x - 112 : x + 20); Y(up ? y - 118 : y + 18); if (!calm) T(gsap.utils.clamp(-22, 22, dx * .9));
    look(); clearTimeout(idle); idle = setTimeout(() => { T(0); wear('sleep'); }, DESIGN.buddySleep * 1000);
  });
  addEventListener('scroll', () => now !== 'sleep' && look(), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => el.classList.remove('in'));
})();

/* ============ MENÜDE BULUNDUĞUN BÖLÜM ============ */
$$('.film a').forEach(a => ScrollTrigger.create({ trigger: a.getAttribute('href'), start: 'top 45%', end: 'bottom 45%', toggleClass: { targets: a, className: 'on' } }));
addEventListener('load', () => { ScrollTrigger.refresh(); if (location.hash && $(location.hash)) goTo(location.hash); });
})();
