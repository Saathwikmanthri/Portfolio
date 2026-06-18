/**
 * SAKURA BLOSSOMS — Falling Petals Background Effect
 */

(function () {

  const CONFIG = {
    petalCount : 120,      // Number of floating petals
    windForce  : 0.05,     // Baseline horizontal wind speed
    fallSpeed  : 0.8,      // Gravity multiplier
    bgColor    : '#0f070c',// Deep plum night sky
  };

  function rnd(a, b) { return a + Math.random() * (b - a); }

  class Petal {
    constructor(W, H) {
      this.W = W;
      this.H = H;
      this.reset(true);
    }

    reset(initY = false) {
      this.x = Math.random() * this.W;
      this.y = initY ? Math.random() * this.H : -20;
      this.r = rnd(6, 15); // radius / size
      this.sX = rnd(-0.5, 0.5); // horizontal drift
      this.sY = rnd(1, 2.5) * CONFIG.fallSpeed; // fall speed
      this.swingSpeed = rnd(0.01, 0.03);
      this.swingStep = Math.random() * Math.PI * 2;
      this.swingRange = rnd(0.5, 2);
      
      // 3D rotation parameters
      this.rotX = Math.random() * Math.PI;
      this.rotY = Math.random() * Math.PI;
      this.rotZ = Math.random() * Math.PI;
      this.vRotX = rnd(0.01, 0.04);
      this.vRotY = rnd(0.01, 0.03);
      
      // Color variations of sakura pink
      const colors = [
        'rgba(255, 183, 197, ', // Pale Pink
        'rgba(255, 145, 164, ', // Sakura Rose
        'rgba(255, 204, 213, ', // Soft Blush
        'rgba(216, 27, 96, ',   // Deep Crimson Tint
      ];
      this.baseCol = colors[Math.floor(Math.random() * colors.length)];
      this.op = rnd(0.4, 0.85);
    }

    update(mouseX, mouseY) {
      this.y += this.sY;
      this.swingStep += this.swingSpeed;
      this.x += this.sX + Math.sin(this.swingStep) * this.swingRange;

      // 3D Rotations
      this.rotX += this.vRotX;
      this.rotY += this.vRotY;

      // Mouse Wind repulsion
      if (mouseX !== null && mouseY !== null) {
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.hypot(dx, dy);
        
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x += (dx / dist) * force * 5;
          this.y += (dy / dist) * force * 2;
        }
      }

      // Recycle petals that fall off screen
      if (this.y > this.H + 20 || this.x < -20 || this.x > this.W + 20) {
        this.reset(false);
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotZ);
      ctx.scale(Math.sin(this.rotX), Math.cos(this.rotY)); // Simple 3D projection warp

      ctx.fillStyle = this.baseCol + this.op + ')';
      ctx.beginPath();
      
      // Drawing a beautiful sakura petal path shape
      // Starting from bottom point
      ctx.moveTo(0, this.r);
      // Left curve
      ctx.bezierCurveTo(-this.r * 1.5, this.r * 0.5, -this.r * 1.2, -this.r * 0.8, 0, -this.r * 0.7);
      // Notch at the top of the petal (typical of sakura blossoms)
      ctx.lineTo(0, -this.r * 0.55);
      ctx.lineTo(0, -this.r * 0.7);
      // Right curve
      ctx.bezierCurveTo(this.r * 1.2, -this.r * 0.8, this.r * 1.5, this.r * 0.5, 0, this.r);
      
      ctx.closePath();
      ctx.fill();

      // Soft white/pink outline for depth
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      ctx.restore();
    }
  }

  window.initSakura = function (canvasId) {
    canvasId = canvasId || 'milkyway'; // use the same canvas id from HTML
    const canvas = document.getElementById(canvasId);
    if (!canvas) return console.warn('Sakura: canvas #' + canvasId + ' not found');
    const ctx = canvas.getContext('2d');

    let W, H, dpr;
    let petals = [], bgStars = [];
    let mouseX = null, mouseY = null;

    function resize() {
      dpr = window.devicePixelRatio || 1;
      W   = canvas.clientWidth;
      H   = canvas.clientHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      
      // Initialize petals
      petals = [];
      for (let i = 0; i < CONFIG.petalCount; i++) {
        petals.push(new Petal(W, H));
      }

      // Cozy glowing fireflies/background embers
      bgStars = Array.from({ length: 80 }, () => ({
        x: Math.random() * W, 
        y: Math.random() * H,
        r: rnd(1, 3), 
        a: rnd(0.2, 0.6),
        t: Math.random() * Math.PI * 2, 
        ts: 0.005 + Math.random() * 0.01,
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);

      // Render gold/blush sakura pollen (soft pink/red drifting particles)
      for (const s of bgStars) {
        const b = 0.2 + 0.8 * Math.abs(Math.sin(s.t));
        ctx.beginPath(); 
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(178, 30, 41, ${b * s.a * 0.4})`; 
        ctx.fill();
        s.t += s.ts;
      }

      // Render falling petals
      petals.forEach(p => {
        p.update(mouseX, mouseY);
        p.draw(ctx);
      });

      // Mouse subtle aura
      if (mouseX !== null) {
        const mg = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 120);
        mg.addColorStop(0, 'rgba(255, 183, 197, 0.08)');
        mg.addColorStop(1, 'rgba(216, 27, 96, 0)');
        ctx.beginPath(); 
        ctx.arc(mouseX, mouseY, 120, 0, Math.PI * 2); 
        ctx.fillStyle = mg; 
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    canvas.addEventListener('mousemove', e => { 
      const r = canvas.getBoundingClientRect(); 
      mouseX = e.clientX - r.left; 
      mouseY = e.clientY - r.top; 
    });
    canvas.addEventListener('mouseleave', () => { 
      mouseX = null; 
      mouseY = null; 
    });
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
  };

  document.addEventListener('DOMContentLoaded', () => initSakura('milkyway'));

})();
