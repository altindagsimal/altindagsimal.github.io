/* =========================================================================
   OFFLINE FALLBACK SHIM FOR p5.js & GSAP
   -------------------------------------------------------------------------
   Online (GitHub Pages), real p5.js 1.9.4 and GSAP 3.12.5 load from cdnjs.
   If opened offline, this lightweight shim implements the exact p5 & gsap
   methods used by the Colorful Analog Camera Viewfinder & Polaroid studio.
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
          const t = [];
          if (vars.x != null) t.push(`translateX(${typeof vars.x === 'number' ? vars.x + 'px' : vars.x})`);
          if (vars.y != null) t.push(`translateY(${typeof vars.y === 'number' ? vars.y + 'px' : vars.y})`);
          if (vars.scale != null) t.push(`scale(${vars.scale})`);
          if (vars.rotation != null) t.push(`rotate(${vars.rotation}deg)`);
          if (t.length) el.style.transform = t.join(' ');
        });
        if (vars && typeof vars.onComplete === 'function') setTimeout(vars.onComplete, dur);
      },
      fromTo(target, fromVars, toVars) {
        this.to(target, Object.assign({}, fromVars, { duration: 0 }));
        requestAnimationFrame(() => this.to(target, toVars));
      },
    };
  }

  if (!window.p5) {
    window.p5 = function (sketchFn, containerEl) {
      const host = typeof containerEl === 'string' ? document.getElementById(containerEl) : containerEl || document.body;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      let useFill = true, useStroke = true;
      let fillCol = '#fff', strokeCol = '#000';
      let pts = [];
      let fontSize = 14;
      let fontBold = true;

      const p = {
        canvas,
        width: 760,
        height: 360,
        frameCount: 0,
        mouseX: 380,
        mouseY: 180,
        CLOSE: true,
        CENTER: 'center',
        LEFT: 'left',
        RIGHT: 'right',
        BOLD: 'bold',
        NORMAL: 'normal',
        createCanvas(w, h) {
          this.width = w; this.height = h;
          canvas.width = w; canvas.height = h;
          if (host) host.appendChild(canvas);
          return {
            elt: canvas,
            parent(el) {
              const target = typeof el === 'string' ? document.getElementById(el) : el;
              if (target && canvas.parentNode !== target) target.appendChild(canvas);
            },
          };
        },
        resizeCanvas(w, h) {
          this.width = w; this.height = h;
          canvas.width = w; canvas.height = h;
        },
        clear() { ctx.clearRect(0, 0, this.width, this.height); },
        background(c) { ctx.fillStyle = c; ctx.fillRect(0, 0, this.width, this.height); },
        push() { ctx.save(); },
        pop() { ctx.restore(); },
        translate(x, y) { ctx.translate(x, y); },
        rotate(a) { ctx.rotate(a); },
        scale(x, y) { ctx.scale(x, y == null ? x : y); },
        fill(c) { useFill = true; fillCol = c; ctx.fillStyle = c; },
        noFill() { useFill = false; },
        stroke(c) { useStroke = true; strokeCol = c; ctx.strokeStyle = c; },
        noStroke() { useStroke = false; },
        strokeWeight(w) { ctx.lineWidth = w; },
        rect(x, y, w, h, r = 0) {
          ctx.beginPath();
          if (r > 0 && ctx.roundRect) ctx.roundRect(x, y, w, h, r);
          else ctx.rect(x, y, w, h);
          if (useFill) { ctx.fillStyle = fillCol; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        circle(x, y, d) {
          ctx.beginPath(); ctx.arc(x, y, Math.max(0, d / 2), 0, Math.PI * 2);
          if (useFill) { ctx.fillStyle = fillCol; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        ellipse(x, y, w, h) {
          ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, w / 2), Math.max(0, h / 2), 0, 0, Math.PI * 2);
          if (useFill) { ctx.fillStyle = fillCol; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        triangle(x1, y1, x2, y2, x3, y3) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
          if (useFill) { ctx.fillStyle = fillCol; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        line(x1, y1, x2, y2) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        beginShape() { pts = []; },
        vertex(x, y) { pts.push([x, y]); },
        endShape(closeMode) {
          if (!pts.length) return;
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          if (closeMode) ctx.closePath();
          if (useFill) { ctx.fillStyle = fillCol; ctx.fill(); }
          if (useStroke) { ctx.strokeStyle = strokeCol; ctx.stroke(); }
        },
        textSize(s) { fontSize = s; },
        textStyle(st) { fontBold = st === 'bold'; },
        textAlign(al) { ctx.textAlign = al; ctx.textBaseline = 'middle'; },
        text(str, x, y) {
          ctx.font = `${fontBold ? '800' : '500'} ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
          if (useFill) { ctx.fillStyle = fillCol; ctx.fillText(String(str), x, y); }
        },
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
