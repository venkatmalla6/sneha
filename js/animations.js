/* ═══════════════════════════════════════════════════════
   ANIMATIONS.JS — Canvas Effects, Loading, Particles, etc.
   ═══════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════
   1. LOADING SCREEN
   ════════════════════════════════════════════ */
function initLoadingScreen() {
  const canvas  = document.getElementById('loading-stars');
  const bar     = document.getElementById('loading-bar');
  const percent = document.getElementById('loading-percent');
  const enterBtn= document.getElementById('enter-btn');
  const screen  = document.getElementById('loading-screen');

  // Star canvas
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
      speed: Math.random() * 0.008 + 0.003,
    }));

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(s => {
        s.a += s.speed;
        const alpha = 0.3 + Math.abs(Math.sin(s.a)) * 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(drawStars);
    }
    drawStars();
  }

  // Loading bar
  let progress = 0;
  const speeds = [0.8, 1.5, 0.6, 2.0, 1.2, 0.5, 1.8];
  let speedIdx = 0;

  const interval = setInterval(() => {
    const speed = speeds[speedIdx % speeds.length];
    progress += speed * (1 - progress / 100) * 0.5 + speed * 0.3;
    speedIdx++;

    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (bar) bar.style.width = '100%';
      if (percent) percent.textContent = '100%';
      setTimeout(() => {
        if (enterBtn) {
          enterBtn.classList.remove('hidden');
          enterBtn.classList.add('float-anim');
        }
      }, 400);
      return;
    }

    const p = Math.min(Math.round(progress), 100);
    if (bar)     bar.style.width = p + '%';
    if (percent) percent.textContent = p + '%';
  }, 60);

  // Loading particles
  const particlesContainer = document.getElementById('loading-particles');
  if (particlesContainer) {
    const PARTICLE_COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4'];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'loading-particle';
      const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length];
      const orbit = 80 + Math.random() * 120;
      const dur   = 3 + Math.random() * 4;
      const delay = Math.random() * -5;
      p.style.cssText = `
        left: 50%; top: 50%;
        background: ${color};
        box-shadow: 0 0 6px ${color};
        --orbit-r: ${orbit}px;
        animation: particleOrbit ${dur}s ${delay}s linear infinite;
      `;
      particlesContainer.appendChild(p);
    }
  }

  // Enter button click → show balloon intro
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      enterBtn.disabled = true;
      
      // Launch balloon intro sequence immediately so it's under the loading screen as it fades
      if (typeof initBalloonIntro === 'function') {
        initBalloonIntro();
      }

      screen.style.animation = 'fadeOut 0.8s ease forwards';
      setTimeout(() => {
        screen.style.display = 'none';
      }, 800);
    });
  }
}

/* ════════════════════════════════════════════
   2. HERO CANVAS — Floating particles
   ════════════════════════════════════════════ */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const SHAPES = ['circle','heart','star'];
  const particles = Array.from({ length: 60 }, () => createHeroParticle(canvas));

  function createHeroParticle(cv) {
    return {
      x:    Math.random() * cv.width,
      y:    Math.random() * cv.height,
      size: Math.random() * 3 + 1,
      vx:   (Math.random() - 0.5) * 0.4,
      vy:   -(Math.random() * 0.5 + 0.2),
      alpha: Math.random() * 0.6 + 0.2,
      color: ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4'][Math.floor(Math.random()*4)],
      shape: SHAPES[Math.floor(Math.random()*3)],
      life: Math.random(),
      lifeSpeed: Math.random() * 0.005 + 0.002,
    };
  }

  function drawStar(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const x1 = x + size * Math.cos(angle);
      const y1 = y + size * Math.sin(angle);
      const angle2 = ((i + 0.5) * Math.PI * 2) / 5 - Math.PI / 2;
      const x2 = x + size * 0.4 * Math.cos(angle2);
      const y2 = y + size * 0.4 * Math.sin(angle2);
      if (i === 0) { ctx.moveTo(x1, y1); } else { ctx.lineTo(x1, y1); }
      ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(x, y, x - size, y, x - size, y + size * 0.3);
    ctx.bezierCurveTo(x - size, y + size * 0.65, x, y + size * 0.9, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.9, x + size, y + size * 0.65, x + size, y + size * 0.3);
    ctx.bezierCurveTo(x + size, y, x, y, x, y + size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life += p.lifeSpeed;
      p.alpha = Math.abs(Math.sin(p.life)) * 0.7 + 0.1;

      if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
        Object.assign(p, createHeroParticle(canvas));
        p.y = canvas.height + 10;
      }

      if (p.shape === 'star')   drawStar(ctx,  p.x, p.y, p.size, p.color, p.alpha);
      else if (p.shape === 'heart') drawHeart(ctx, p.x, p.y, p.size * 0.5, p.color, p.alpha);
      else {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });
    requestAnimationFrame(tick);
  }
  tick();
}

/* ════════════════════════════════════════════
   3. FIREWORKS CANVAS
   ════════════════════════════════════════════ */
function initFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const fireworks = [];
  const particles = [];
  const COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA','#34D399','#FB923C'];

  class Firework {
    constructor() {
      this.reset();
    }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = canvas.height;
      this.tx = Math.random() * canvas.width;
      this.ty = canvas.height * 0.1 + Math.random() * canvas.height * 0.4;
      const angle = Math.atan2(this.ty - this.y, this.tx - this.x);
      const speed = 8 + Math.random() * 5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.trail = [];
      this.done = false;
    }
    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 8) this.trail.shift();
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.15;
      if (this.y <= this.ty || this.vy >= 0) {
        this.explode();
        this.done = true;
      }
    }
    explode() {
      const count = 80 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = Math.random() * 5 + 2;
        particles.push(new Particle(this.x, this.y, this.color,
          Math.cos(angle) * speed, Math.sin(angle) * speed));
      }
    }
    draw() {
      for (let i = 0; i < this.trail.length; i++) {
        const alpha = (i + 1) / this.trail.length;
        ctx.beginPath();
        ctx.arc(this.trail[i].x, this.trail[i].y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha * 0.6;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  class Particle {
    constructor(x, y, color, vx, vy) {
      this.x = x; this.y = y;
      this.color = color;
      this.vx = vx; this.vy = vy;
      this.alpha = 1;
      this.size = Math.random() * 2.5 + 1;
      this.gravity = 0.08;
      this.friction = 0.97;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.alpha -= 0.013;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  let lastFirework = 0;
  let isActive = false;

  function tick(ts) {
    if (!isActive) return;
    ctx.fillStyle = 'rgba(2,8,20,0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (ts - lastFirework > 600) {
      fireworks.push(new Firework());
      lastFirework = ts;
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      fireworks[i].update();
      fireworks[i].draw();
      if (fireworks[i].done) fireworks.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(tick);
  }

  // Start when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !isActive) {
        isActive = true;
        requestAnimationFrame(tick);
      }
    });
  }, { threshold: 0.3 });
  observer.observe(document.getElementById('fireworks-section'));
}

/* ════════════════════════════════════════════
   4. CONSTELLATION CANVAS
   ════════════════════════════════════════════ */
function initConstellation() {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Background stars
  const bgStars = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.2,
    a: Math.random(),
    speed: Math.random() * 0.01 + 0.003,
  }));

  const connectedStars = [];
  const MAX_STARS = 20;

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (connectedStars.length < MAX_STARS) {
      connectedStars.push({ x, y, pulse: 0 });
      spawnSparkle(x, y);
    } else {
      connectedStars.splice(0, 1);
      connectedStars.push({ x, y, pulse: 0 });
    }
    const label = document.getElementById('constellation-label');
    if (label) {
      label.textContent = connectedStars.length >= 3
        ? `✨ ${connectedStars.length} stars connected — your constellation!`
        : 'Tap stars to connect them';
    }
  });

  function drawConstellation() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background stars
    bgStars.forEach(s => {
      s.a += s.speed;
      const alpha = 0.2 + Math.abs(Math.sin(s.a)) * 0.5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });

    // Connection lines
    if (connectedStars.length > 1) {
      ctx.beginPath();
      ctx.moveTo(connectedStars[0].x, connectedStars[0].y);
      connectedStars.forEach(s => ctx.lineTo(s.x, s.y));
      ctx.strokeStyle = 'rgba(196,181,253,0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Connected stars
    connectedStars.forEach(s => {
      s.pulse = (s.pulse || 0) + 0.05;
      const glow = Math.abs(Math.sin(s.pulse)) * 0.5 + 0.5;

      ctx.save();
      ctx.shadowBlur = 20 * glow;
      ctx.shadowColor = '#FF4F87';
      ctx.fillStyle = '#FF4F87';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 5, 0, Math.PI * 2);
      ctx.fill();

      // Outer ring
      ctx.strokeStyle = `rgba(255,79,135,${0.3 * glow})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 12 + 4 * glow, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    requestAnimationFrame(drawConstellation);
  }
  drawConstellation();
}

function spawnSparkle(x, y) {
  const section = document.getElementById('constellation-section');
  if (!section) return;
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-burst';
    el.style.cssText = `
      left:${x}px; top:${y}px;
      transform: translate(-50%,-50%) rotate(${Math.random()*360}deg) translateX(${Math.random()*40+10}px);
      animation-delay:${i * 0.05}s;
      background: ${ ['#FF4F87','#FFD700','#C4B5FD'][i % 3] };
    `;
    section.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
}

/* ════════════════════════════════════════════
   5. FINAL SECTION STARS
   ════════════════════════════════════════════ */
function initFinalStars() {
  const canvas = document.getElementById('final-stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random(),
    speed: Math.random() * 0.008 + 0.003,
  }));

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.speed;
      const alpha = 0.2 + Math.abs(Math.sin(s.a)) * 0.7;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
}

/* ════════════════════════════════════════════
   6. AMBIENT EFFECTS — Petals, Fireflies, Butterflies
   ════════════════════════════════════════════ */
function startAmbientEffects() {
  createCherryBlossoms();
  createFireflies();
  createButterflies();
}

function createCherryBlossoms() {
  const container = document.getElementById('cherry-blossom-container');
  if (!container) return;

  function spawnPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    const size = Math.random() * 8 + 6;
    petal.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: -20px;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${Math.random() * 8 + 8}s;
      animation-delay: ${Math.random() * 2}s;
      opacity: ${Math.random() * 0.5 + 0.3};
      transform: rotate(${Math.random() * 360}deg);
    `;
    container.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
  }

  for (let i = 0; i < 10; i++) setTimeout(spawnPetal, i * 500);
  setInterval(spawnPetal, 1200);
}

function createFireflies() {
  const container = document.getElementById('fireflies-container');
  if (!container) return;

  for (let i = 0; i < 15; i++) {
    const ff = document.createElement('div');
    ff.className = 'firefly';
    const dur = Math.random() * 3 + 2;
    ff.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 100}vh;
      animation: firefly ${dur}s ${Math.random() * -dur}s ease-in-out infinite;
      width: ${Math.random() * 3 + 3}px;
      height: ${Math.random() * 3 + 3}px;
    `;
    container.appendChild(ff);
  }
}

function createButterflies() {
  const container = document.getElementById('butterflies-container');
  if (!container) return;

  const BUTTERFLY_EMOJIS = ['🦋','🌸','✨','💫','⭐'];
  for (let i = 0; i < 6; i++) {
    const bf = document.createElement('div');
    bf.className = 'butterfly';
    const dur = Math.random() * 15 + 10;
    bf.textContent = BUTTERFLY_EMOJIS[i % BUTTERFLY_EMOJIS.length];
    bf.style.cssText = `
      left: ${Math.random() * 80}vw;
      top: ${Math.random() * 80}vh;
      font-size: ${Math.random() * 1 + 0.8}rem;
      animation-duration: ${dur}s;
      animation-delay: ${Math.random() * -dur}s;
    `;
    container.appendChild(bf);
  }
}

/* ════════════════════════════════════════════
   7. FLOATING HEARTS (final section)
   ════════════════════════════════════════════ */
function initFloatingHearts() {
  const container = document.getElementById('final-hearts');
  if (!container) return;

  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.innerHTML = '<i class="fas fa-heart"></i>';
    h.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: 0;
      animation-duration: ${Math.random() * 4 + 4}s;
      animation-delay: ${Math.random() * 2}s;
      font-size: ${Math.random() * 0.8 + 0.8}rem;
    `;
    container.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 300);
        const interval = setInterval(spawnHeart, 800);
        // store interval so we can observe this only once
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  obs.observe(document.getElementById('final-section'));
}

/* ════════════════════════════════════════════
   8. CURSOR EFFECTS
   ════════════════════════════════════════════ */
function initCursorEffects() {
  const heart = document.getElementById('cursor-heart');
  const trailContainer = document.getElementById('cursor-trail-container');
  if (!heart) return;

  let mouseX = 0, mouseY = 0;
  let heartX = 0, heartY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    spawnTrail(e.clientX, e.clientY, trailContainer);
  });

  function animateCursor() {
    heartX += (mouseX - heartX) * 0.12;
    heartY += (mouseY - heartY) * 0.12;
    heart.style.left = heartX + 'px';
    heart.style.top  = heartY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effects
  document.addEventListener('mouseover', (e) => {
    if (e.target.matches('button, a, [role="button"], .gallery-card, .balloon, .memory-jar, .gift-wrapper, .cake-scene, .envelope')) {
      heart.style.transform = 'translate(-50%,-50%) scale(1.5)';
    }
  });
  document.addEventListener('mouseout', () => {
    heart.style.transform = 'translate(-50%,-50%) scale(1)';
  });
}

const TRAIL_COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4'];
let trailIdx = 0;

function spawnTrail(x, y, container) {
  if (!container) return;
  const trail = document.createElement('div');
  trail.className = 'cursor-trail';
  trail.style.left = x + 'px';
  trail.style.top  = y + 'px';
  trail.style.background = TRAIL_COLORS[trailIdx % TRAIL_COLORS.length];
  trail.style.boxShadow  = `0 0 6px ${TRAIL_COLORS[trailIdx % TRAIL_COLORS.length]}`;
  trailIdx++;
  container.appendChild(trail);
  setTimeout(() => trail.style.opacity = '0', 50);
  setTimeout(() => trail.remove(), 600);
}

/* ════════════════════════════════════════════
   9. SCROLL PROGRESS BAR
   ════════════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (bar) bar.style.width = pct + '%';

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollTop > 400);
    }
  }, { passive: true });

  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ════════════════════════════════════════════
   EXPORTS
   ════════════════════════════════════════════ */
window.initLoadingScreen   = initLoadingScreen;
window.initHeroCanvas      = initHeroCanvas;
window.initFireworks       = initFireworks;
window.initConstellation   = initConstellation;
window.initFinalStars      = initFinalStars;
window.initFloatingHearts  = initFloatingHearts;
window.initCursorEffects   = initCursorEffects;
window.initScrollProgress  = initScrollProgress;
window.startAmbientEffects = startAmbientEffects;
