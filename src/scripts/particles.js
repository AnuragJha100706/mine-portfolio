// =============================================================================
// CANVAS PIXEL PARTICLE BURSTS (Capped to 6–8 squares on mobile, zero idle CPU)
// =============================================================================

const PALETTES = {
  grass: ['#5D9E3F', '#7BD654', '#866043', '#5C3F2A'],
  dirt: ['#866043', '#5C3F2A', '#5D9E3F', '#9E7351'],
  stone: ['#7D7D7D', '#5A5A5A', '#9A9A9A', '#866043'],
  deepslate: ['#3B3B45', '#25252D', '#4AEDD9', '#6B6B7A'],
  obsidian: ['#181024', '#3B1E5C', '#8B2CF5', '#6E2B9E'],
  bedrock: ['#1A1A1D', '#3B3B42', '#5E5E68', '#0A0A0D'],
  water: ['#38BDF8', '#0EA5E9', '#BAE6FD', '#0284C7'],
  ender: ['#A84BFF', '#C95BFF', '#4AEDD9', '#251C36'],
  xp: ['#80FF20', '#FFFF55', '#B4FF70', '#48A812'],
  creeper: ['#4CAF50', '#2E7D32', '#9E9E9E', '#D4D4D8'],
  fire: ['#FF6A00', '#FFAE34', '#FFF380', '#EA580C'],
  spark: ['#FCEE4B', '#FFFFFF', '#FFAE34', '#D8D8E0'],
};

export function createParticleEngine() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) {
    return {
      burstAt: () => {},
      burstOnElement: () => {},
      clear: () => {},
    };
  }

  const ctx = canvas.getContext('2d');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const particles = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function shouldSuppress() {
    return reducedMotionQuery.matches || document.body.classList.contains('creative-mode');
  }

  function isMobileViewport() {
    return window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches;
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    ctx.globalAlpha = 1;

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function burstAt(x, y, options = {}) {
    if (shouldSuppress()) return;

    const { theme = 'stone', spread = 16, minSize, maxSize } = options;
    const palette = PALETTES[theme] || PALETTES.stone;

    // Strictly cap at 6–8 pixel squares on mobile for smooth FPS
    const mobile = isMobileViewport();
    const count = mobile
      ? Math.min(8, options.mobileCount || 7)
      : options.desktopCount || 18;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (mobile ? 1.8 : 2.2) + Math.random() * (mobile ? 3.2 : 4.6);
      const size =
        typeof minSize === 'number' && typeof maxSize === 'number'
          ? minSize + Math.floor(Math.random() * Math.max(1, maxSize - minSize + 1))
          : mobile
            ? 6 + Math.floor(Math.random() * 3)
            : 6 + Math.floor(Math.random() * 6);

      particles.push({
        x: x + (Math.random() - 0.5) * spread,
        y: y + (Math.random() - 0.5) * spread,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (2 + Math.random() * 2.5),
        gravity: 0.24,
        size,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.025 + Math.random() * 0.02,
      });
    }

    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function burstOnElement(el, options = {}) {
    if (!el || shouldSuppress()) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    burstAt(cx, cy, {
      spread: Math.min(rect.width * 0.65, 160),
      ...options,
    });
  }

  function clear() {
    particles.length = 0;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  return {
    burstAt,
    burstOnElement,
    clear,
  };
}
