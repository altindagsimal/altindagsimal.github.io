/* =========================================================================
   OFFLINE FALLBACK SHIM FOR p5.js & GSAP
   -------------------------------------------------------------------------
   On GitHub Pages (and any online browser), real p5.js 1.9.4 and GSAP 3.12.5
   load from cdnjs. If the page is opened completely offline without internet,
   this shim provides compatible p5 instance-mode and gsap.to / fromTo APIs
   so the interactive ribbon canvas and envelope/film animations never break.
   ========================================================================= */
(function () {
  if (!window.gsap) {
    window.gsap = {
      to(target, vars) {
        const els = typeof target === 'string'
          ? Array.from(document.querySelectorAll(target))
          : (target instanceof Element ? [target] : Array.from(target || []));
        const dur = (vars && vars.duration != null ? vars.duration : 0.45) * 1000;
        els.forEach((el) => {
          if (!el || !el.style) return;
          el.style.transition = `all ${Math.round(dur)}ms cubic-bezier(0.22, 1, 0.36, 1)`;
          if (vars.opacity != null) el.style.opacity = vars.opacity;
          const transforms = [];
          if (vars.x != null) transforms.push(`translateX(${ typeof vars.x === 'number' ? vars.x + 'px' : vars.x })`);
          if (vars.y != null) transforms.push(`translateY(${ typeof vars.y === 'number' ? vars.y + 'px' : vars.y })`);
          if (vars.scale != null) transforms.push(`scale(${vars.scale})`);
          if (vars.rotation != null) transforms.push(`rotate(${vars.rotation}deg)`);
          if (vars.rotateX != null) transforms.push(`rotateX(${vars.rotateX}deg)`);
          if (transforms.length) el.style.transform = transforms.join(' ');
        });
        if (vars && typeof vars.onComplete === 'function') {
          setTimeout(vars.onComplete, dur);
        }
      },
      fromTo(target, fromVars, toVars) {
        this.to(target, Object.assign({}, fromVars, { duration: 0 }));
        requestAnimationFrame(() => this.to(target, toVars));
      },
    };
  }

  if (!window.p5) {
    window.p5 = function (sketchFn, containerEl) {
      const host = typeof containerEl === 'string'
        ? document.getElementById(containerEl)
        : containerEl || document.body;
      const canvas = document.createElement('canvas');
      let ctx = canvas.getContext('2d');
      let fillStyle = '#ffffff';
      let strokeStyle = '#000000';
      let useFill = true;
      let useStroke = true;
      let pts = [];

      const p = {
        width: 800,
        height: 500,
        frameCount: 0,
        mouseX: 400,
        mouseY: 250,
        createCanvas(w, h) {
          this.width = w;
          this.height = h;
          canvas.width = w;
          canvas.height = h;
          if (host) host.appendChild(canvas);
          return { parent(el) {
            const target = typeof el === 'string' ? document.getElementById(el) : el;
            if (target && canvas.parentNode !== target) target.appendChild(canvas);
          }};
        },
        resizeCanvas(w, h) {
          this.width = w;
          this.height = h;
          canvas.width = w;
          canvas.height = h;
        },
        clear() {
          ctx.clearRect(0, 0, this.width, this.height);
        },
        background(c) {
          ctx.fillStyle = c;
          ctx.fillRect(0, 0, this.width, this.height);
        },
        fill(c) { useFill = true; fillStyle = c; },
        noFill() { useFill = false; },
        stroke(c) { useStroke = true; strokeStyle = c; },
        noStroke() { useStroke = false; },
        strokeWeight(w) { ctx.lineWidth = w; },
        beginShape() { pts = []; },
        vertex(x, y) { pts.push([x, y]); },
        endShape(closeMode) {
          if (!pts.length) return;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          if (closeMode) ctx.closePath();
          if (useFill) { ctx.fillStyle = fillStyle; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeStyle; ctx.stroke(); }
        },
        circle(x, y, d) {
          ctx.beginPath();
          ctx.arc(x, y, d / 2, 0, Math.PI * 2);
          if (useFill) { ctx.fillStyle = fillStyle; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeStyle; ctx.stroke(); }
        },
        CLOSE: true,
      };

      window.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        p.mouseX = e.clientX - r.left;
        p.mouseY = e.clientY - r.top;
      });
      window.addEventListener('resize', () => {
        if (typeof p.windowResized === 'function') p.windowResized();
      });

      sketchFn(p);
      if (typeof p.setup === 'function') p.setup();
      function loop() {
        p.frameCount++;
        if (typeof p.draw === 'function') p.draw();
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    };
  }
})();
