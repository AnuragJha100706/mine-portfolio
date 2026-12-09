// =============================================================================
// GSAP + SCROLLTRIGGER STRATIGRAPHY, SIDE-SHAFT MLG CLUTCH, MINECART,
// OPTIFINE TORCHLIGHT, PICKAXE CURSOR & ADVANCEMENT TOASTS
// =============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getChickenJockeySvg,
  getCrackOverlaySvg,
  getCreeperSvg,
  getMinecartChestSvg,
  getPickaxePalette,
  getPickaxeSvg,
  getPixelIcon,
  getRailTrackSvg,
  getShaftBlockSvg,
  getShaftWaterBlockSvg,
  getSideShaftSteveSvg,
  getZombieSvg,
} from '../assets/pixelIcons.js';

gsap.registerPlugin(ScrollTrigger);

const PICKAXE_TIERS = ['wood', 'stone', 'iron', 'diamond', 'netherite'];
const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact'];

const HELD_BLOCK_COLORS = {
  grass: { top: '#5D9E3F', body: '#866043' },
  dirt: { top: '#9E7351', body: '#866043' },
  stone: { top: '#9A9A9A', body: '#7D7D7D' },
  deepslate: { top: '#50505E', body: '#3B3B45' },
  obsidian: { top: '#6E2B9E', body: '#181024' },
  bedrock: { top: '#5E5E68', body: '#1A1A1D' },
};

function getTierForProgress(clampedProgress) {
  const idx =
    clampedProgress < 0.18
      ? 0
      : clampedProgress < 0.4
        ? 1
        : clampedProgress < 0.65
          ? 2
          : clampedProgress < 0.86
            ? 3
            : 4;
  return PICKAXE_TIERS[idx];
}

function getLiveScrollProgress() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

// =============================================================================
// SIDE-SHAFT STEVE CONTROLLER + MLG WATER BUCKET CLUTCH (Desktop >= 900px)
// =============================================================================
export function initSideShaftSteve({ audio, particles }) {
  const sideShaftEl = document.getElementById('side-shaft');
  const sideShaftBlocksEl = document.getElementById('side-shaft-blocks');
  const sideShaftSteveEl = document.getElementById('side-shaft-steve');
  const sideShaftWaterEl = document.getElementById('side-shaft-water');

  if (!sideShaftEl || !sideShaftBlocksEl || !sideShaftSteveEl) {
    return {
      rebuild: () => {},
      onCreativeToggle: () => {},
      notifyDownwardJump: () => {},
      stop: () => {},
    };
  }

  const desktopQuery = window.matchMedia('(min-width: 900px)');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover)');

  const BLOCK_SIZE = 36;
  const STEVE_HEIGHT = 48;
  const TOP_AIR = 56;
  const MLG_VELOCITY_THRESHOLD = 1800;

  let slots = [];
  let startTop = TOP_AIR;
  let standingIdx = 0;
  let lastProgress = -1;
  let lastSoundTime = 0;
  let idleTimer = null;
  let scoopTimer = null;
  let isMlgArmed = false;
  let shaftScrollTrigger = null;
  const stevePos = { y: 0 };

  let pickHeadRects = [];
  let pickHandleRect = null;
  let heldBlockBody = null;
  let heldBlockTop = null;
  let currentHeldTier = '';
  let currentHeldLayer = '';

  function isCreative() {
    return document.body.classList.contains('creative-mode');
  }

  function isEnabled() {
    return (desktopQuery.matches || window.innerWidth >= 900) && !isCreative();
  }

  function isMlgAllowed() {
    return (
      isEnabled() &&
      !reducedMotionQuery.matches &&
      finePointerQuery.matches
    );
  }

  function getLayerForSlot(index, total) {
    if (index === 0) return 'grass';
    if (index === total - 1) return 'bedrock';
    const ratio = index / Math.max(1, total - 1);
    if (ratio < 0.25) return 'dirt';
    if (ratio < 0.56) return 'stone';
    if (ratio < 0.80) return 'deepslate';
    return 'obsidian';
  }

  function applySteveTransform(yVal) {
    stevePos.y = yVal;
    sideShaftSteveEl.style.transform = `translate3d(0, ${yVal}px, 0)`;
  }

  function setHeldTier(tier) {
    if (tier === currentHeldTier) return;
    currentHeldTier = tier;
    const pal = getPickaxePalette(tier);
    pickHeadRects.forEach((r) => r.setAttribute('fill', pal.H));
    if (pickHandleRect) pickHandleRect.setAttribute('fill', pal.S);
  }

  function setHeldBlockLayer(layer) {
    if (layer === currentHeldLayer) return;
    currentHeldLayer = layer;
    const colors = HELD_BLOCK_COLORS[layer] || HELD_BLOCK_COLORS.stone;
    if (heldBlockTop) heldBlockTop.setAttribute('fill', colors.top);
    if (heldBlockBody) heldBlockBody.setAttribute('fill', colors.body);
  }

  function setSteveStance(stance) {
    sideShaftSteveEl.classList.remove('is-idle', 'is-mining', 'is-placing', 'is-falling');
    sideShaftSteveEl.classList.add(stance);
  }

  function clearWaterClutch() {
    if (scoopTimer) {
      clearTimeout(scoopTimer);
      scoopTimer = null;
    }
    isMlgArmed = false;
    if (sideShaftWaterEl) {
      sideShaftWaterEl.hidden = true;
      sideShaftWaterEl.classList.remove('is-splashing');
    }
  }

  function performWaterClutchLanding() {
    isMlgArmed = false;
    const targetY = startTop + standingIdx * BLOCK_SIZE - STEVE_HEIGHT;

    gsap.to(stevePos, {
      y: targetY,
      duration: 0.14,
      ease: 'power2.out',
      overwrite: true,
      onUpdate: () => {
        sideShaftSteveEl.style.transform = `translate3d(0, ${stevePos.y}px, 0)`;
      },
    });

    if (sideShaftWaterEl) {
      const waterTop = startTop + standingIdx * BLOCK_SIZE - 20;
      sideShaftWaterEl.style.top = `${waterTop}px`;
      sideShaftWaterEl.hidden = false;
      sideShaftWaterEl.classList.remove('is-splashing');
      void sideShaftWaterEl.offsetWidth;
      sideShaftWaterEl.classList.add('is-splashing');
    }

    const shaftRect = sideShaftEl.getBoundingClientRect();
    const splashX = shaftRect.left + shaftRect.width / 2;
    const splashY = shaftRect.top + startTop + standingIdx * BLOCK_SIZE;
    particles.burstAt(splashX, splashY, {
      theme: 'water',
      spread: 14,
      desktopCount: 9,
    });
    audio.play('waterSplash');

    if (scoopTimer) clearTimeout(scoopTimer);
    scoopTimer = setTimeout(() => {
      if (sideShaftWaterEl) {
        sideShaftWaterEl.hidden = true;
        sideShaftWaterEl.classList.remove('is-splashing');
      }
      setSteveStance('is-idle');
      scoopTimer = null;
    }, 400);
  }

  function settleToIdle() {
    if (!slots.length) return;
    if (isMlgArmed && isMlgAllowed()) {
      performWaterClutchLanding();
      return;
    }

    setSteveStance('is-idle');
    const targetY = startTop + standingIdx * BLOCK_SIZE - STEVE_HEIGHT;
    if (reducedMotionQuery.matches) {
      applySteveTransform(targetY);
      return;
    }
    gsap.to(stevePos, {
      y: targetY,
      duration: 0.18,
      ease: 'power1.out',
      overwrite: true,
      onUpdate: () => {
        sideShaftSteveEl.style.transform = `translate3d(0, ${stevePos.y}px, 0)`;
      },
    });
  }

  function renderSteveSprite() {
    sideShaftSteveEl.innerHTML = getSideShaftSteveSvg();
    pickHeadRects = Array.from(sideShaftSteveEl.querySelectorAll('.shaft-pick-head'));
    pickHandleRect = sideShaftSteveEl.querySelector('.shaft-pick-handle');
    heldBlockBody = sideShaftSteveEl.querySelector('.shaft-held-block-body');
    heldBlockTop = sideShaftSteveEl.querySelector('.shaft-held-block-top');
    currentHeldTier = '';
    currentHeldLayer = '';
    setHeldTier(getTierForProgress(getLiveScrollProgress()));

    if (sideShaftWaterEl && !sideShaftWaterEl.firstElementChild) {
      sideShaftWaterEl.innerHTML = getShaftWaterBlockSvg();
    }
  }

  function syncSilent(progress) {
    if (!slots.length) return;
    const clamped = Math.min(1, Math.max(0, progress));
    const floatIdx = clamped * (slots.length - 1);
    standingIdx = Math.min(slots.length - 1, Math.max(0, Math.ceil(floatIdx - 0.15)));
    lastProgress = clamped;

    slots.forEach((slot, idx) => {
      const mined = idx < standingIdx;
      slot.mined = mined;
      slot.el.classList.toggle('is-mined', mined);
      slot.el.classList.remove('is-cracking', 'is-placing');
    });

    setHeldTier(getTierForProgress(clamped));
    setHeldBlockLayer(slots[standingIdx].layer);
    setSteveStance('is-idle');
    applySteveTransform(startTop + standingIdx * BLOCK_SIZE - STEVE_HEIGHT);
  }

  function buildShaftBlocks() {
    clearWaterClutch();
    if (!isEnabled()) {
      sideShaftBlocksEl.innerHTML = '';
      sideShaftSteveEl.innerHTML = '';
      slots = [];
      lastProgress = -1;
      return;
    }

    const measuredHeight = sideShaftEl.clientHeight;
    const shaftHeight = measuredHeight > 120 ? measuredHeight : Math.max(360, window.innerHeight - 84);
    const count = Math.max(8, Math.floor((shaftHeight - TOP_AIR) / BLOCK_SIZE));
    startTop = Math.max(TOP_AIR, shaftHeight - count * BLOCK_SIZE);

    const crackSvg = getCrackOverlaySvg(6);
    sideShaftBlocksEl.innerHTML = '';
    slots = [];

    for (let i = 0; i < count; i++) {
      const layer = getLayerForSlot(i, count);
      const top = startTop + i * BLOCK_SIZE;
      const el = document.createElement('div');
      el.className = 'shaft-block';
      el.style.top = `${top}px`;
      el.innerHTML = `${getShaftBlockSvg(layer)}<span class="shaft-block__crack">${crackSvg}</span>`;
      sideShaftBlocksEl.appendChild(el);
      slots.push({ el, layer, top, mined: false });
    }

    renderSteveSprite();
    syncSilent(getLiveScrollProgress());
  }

  function emitShaftParticle(slot) {
    if (!slot) return;
    const rect = slot.el.getBoundingClientRect();
    particles.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, {
      theme: slot.layer,
      spread: 12,
      desktopCount: 7,
    });
  }

  function syncOnScroll(progress, velocity = 0) {
    if (!isEnabled()) return;
    if (!slots.length) {
      buildShaftBlocks();
    }
    if (!slots.length) return;

    const clamped = Math.min(1, Math.max(0, progress));
    if (lastProgress < 0) {
      syncSilent(clamped);
      return;
    }

    const delta = clamped - lastProgress;
    if (Math.abs(delta) < 0.0005) return;

    const direction = delta > 0 ? 1 : -1;
    lastProgress = clamped;

    gsap.killTweensOf(stevePos);
    setHeldTier(getTierForProgress(clamped));

    if (scoopTimer) {
      clearTimeout(scoopTimer);
      scoopTimer = null;
      if (sideShaftWaterEl) {
        sideShaftWaterEl.hidden = true;
        sideShaftWaterEl.classList.remove('is-splashing');
      }
    }

    if (direction === 1 && velocity > MLG_VELOCITY_THRESHOLD && isMlgAllowed() && standingIdx < slots.length - 1) {
      isMlgArmed = true;
    } else if (direction === -1) {
      isMlgArmed = false;
    }

    const floatIdx = clamped * (slots.length - 1);
    const nextStandingIdx = Math.min(
      slots.length - 1,
      Math.max(0, Math.ceil(floatIdx - 0.15))
    );

    const continuousY = startTop + floatIdx * BLOCK_SIZE - STEVE_HEIGHT;
    applySteveTransform(continuousY);

    const now = performance.now();

    if (direction === 1) {
      setSteveStance(isMlgArmed ? 'is-falling' : 'is-mining');

      if (nextStandingIdx > standingIdx) {
        let lastMinedSlot = null;
        for (let i = standingIdx; i < nextStandingIdx; i++) {
          const slot = slots[i];
          if (slot && !slot.mined) {
            slot.mined = true;
            slot.el.classList.remove('is-placing');
            slot.el.classList.add('is-cracking');
            setTimeout(() => {
              if (slot.mined) {
                slot.el.classList.remove('is-cracking');
                slot.el.classList.add('is-mined');
              }
            }, 55);
            lastMinedSlot = slot;
          }
        }

        if (lastMinedSlot && !isMlgArmed) {
          emitShaftParticle(lastMinedSlot);
          if (now - lastSoundTime > 85) {
            audio.play('blockCrack');
            lastSoundTime = now;
          }
        }
      }
    } else {
      const layerBelow = slots[nextStandingIdx]?.layer || 'stone';
      setHeldBlockLayer(layerBelow);
      setSteveStance('is-placing');

      if (nextStandingIdx < standingIdx) {
        let placedAny = false;
        for (let i = standingIdx - 1; i >= nextStandingIdx; i--) {
          const slot = slots[i];
          if (slot && slot.mined) {
            slot.mined = false;
            slot.el.classList.remove('is-mined', 'is-cracking', 'is-placing');
            void slot.el.offsetWidth;
            slot.el.classList.add('is-placing');
            placedAny = true;
          }
        }

        if (placedAny && now - lastSoundTime > 90) {
          audio.play('blockPlace');
          lastSoundTime = now;
        }
      }
    }

    standingIdx = nextStandingIdx;

    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(settleToIdle, isMlgArmed ? 210 : 250);
  }

  function stop() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
    clearWaterClutch();
    gsap.killTweensOf(stevePos);
    setSteveStance('is-idle');
  }

  buildShaftBlocks();

  shaftScrollTrigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      syncOnScroll(getLiveScrollProgress(), self.getVelocity());
    },
  });

  window.addEventListener(
    'scroll',
    () => {
      syncOnScroll(getLiveScrollProgress(), 0);
    },
    { passive: true }
  );

  desktopQuery.addEventListener('change', buildShaftBlocks);
  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches) clearWaterClutch();
    buildShaftBlocks();
  });
  window.addEventListener('resize', buildShaftBlocks, { passive: true });

  return {
    rebuild: buildShaftBlocks,
    stop,
    notifyDownwardJump() {
      if (!isMlgAllowed()) return;
      isMlgArmed = true;
      setSteveStance('is-falling');
    },
    onCreativeToggle(creativeActive) {
      if (creativeActive) {
        stop();
      } else {
        buildShaftBlocks();
        shaftScrollTrigger?.refresh();
      }
    },
  };
}

// =============================================================================
// MAIN SCROLL ANIMATIONS, MINECART DIVIDER, OPTIFINE TORCHLIGHT & TOASTS
// =============================================================================
export function initScrollAnimations({ audio, particles }) {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const desktopQuery = window.matchMedia('(min-width: 900px)');

  const xpFill = document.getElementById('xp-fill');
  const xpLevelEl = document.getElementById('xp-level');
  const xpTrack = document.getElementById('xp-track');
  const hotbarSlots = Array.from(document.querySelectorAll('.hotbar-slot'));

  const toastEl = document.getElementById('advancement-toast');
  const toastIconEl = document.getElementById('advancement-toast-icon');
  const toastTitleEl = document.getElementById('advancement-toast-title');

  const cursorEl = document.getElementById('pickaxe-cursor');
  const crackOverlay = document.getElementById('about-crack-overlay');
  const crackGrid = document.getElementById('about-crack-grid');
  const aboutStage = document.getElementById('about-reveal-stage');

  let toastTimer = null;
  let prevLevel = 0;
  let currentTier = '';
  let aboutShattered = false;
  let aboutAdvancementShown = false;
  let lastCrackStage = -1;
  let crackScrollTrigger = null;

  function isCreative() {
    return document.body.classList.contains('creative-mode');
  }

  function setActiveHotbarSlot(sectionId) {
    hotbarSlots.forEach((slot) => {
      slot.classList.toggle('is-active', slot.getAttribute('data-section') === sectionId);
    });
  }

  function showAdvancement(title, iconName = 'diamondPickaxe') {
    if (!toastEl || isCreative() || reducedMotionQuery.matches) return;

    if (toastIconEl) toastIconEl.innerHTML = getPixelIcon(iconName);
    if (toastTitleEl) toastTitleEl.textContent = title;

    toastEl.hidden = false;
    toastEl.classList.remove('is-visible');
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    audio.play('advancement');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.hidden = true;
    }, 3900);
  }

  function setPickaxeTier(tier) {
    if (!cursorEl || tier === currentTier) return;
    currentTier = tier;
    cursorEl.innerHTML = getPickaxeSvg(tier);
  }

  function syncCursorState() {
    const enabled =
      finePointerQuery.matches && !reducedMotionQuery.matches && !isCreative();
    document.body.classList.toggle('has-pickaxe-cursor', enabled);
    if (enabled && !currentTier) {
      setPickaxeTier('wood');
    }
  }

  if (cursorEl) {
    setPickaxeTier('wood');
    syncCursorState();

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || !document.body.classList.contains('has-pickaxe-cursor')) {
          return;
        }
        cursorEl.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 28}px, 0)`;
      },
      { passive: true }
    );

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || !document.body.classList.contains('has-pickaxe-cursor')) {
        return;
      }
      cursorEl.classList.remove('is-swinging');
      void cursorEl.offsetWidth;
      cursorEl.classList.add('is-swinging');
    });

    finePointerQuery.addEventListener('change', syncCursorState);
    reducedMotionQuery.addEventListener('change', syncCursorState);
  }

  function renderCrackStage(stage) {
    if (!crackGrid || stage === lastCrackStage) return;
    lastCrackStage = stage;
    const svg = getCrackOverlaySvg(stage);
    crackGrid.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const cell = document.createElement('div');
      cell.className = 'crack-overlay__cell';
      cell.innerHTML = svg;
      crackGrid.appendChild(cell);
    }
  }

  function shatterAboutOverlay() {
    if (aboutShattered) return;
    aboutShattered = true;
    if (crackOverlay) {
      crackOverlay.hidden = true;
    }
    if (!isCreative() && !reducedMotionQuery.matches && aboutStage) {
      particles.burstOnElement(aboutStage, { theme: 'stone', desktopCount: 22 });
      audio.play('blockBreak');
    }
    if (!aboutAdvancementShown) {
      aboutAdvancementShown = true;
      showAdvancement('Getting an Upgrade!', 'ironPickaxe');
    }
  }

  function initHeroPickaxeSwing() {
    const steveArm = document.querySelector('.steve-pickaxe-arm');
    const steveStage = document.getElementById('steve-avatar');
    if (!steveArm || reducedMotionQuery.matches) return;

    ScrollTrigger.create({
      trigger: '#home',
      start: 'bottom 85%',
      onEnter: () => {
        if (isCreative() || reducedMotionQuery.matches) return;
        steveArm.classList.remove('is-swinging');
        void steveArm.offsetWidth;
        steveArm.classList.add('is-swinging');
        if (steveStage) {
          particles.burstOnElement(steveStage, { theme: 'dirt', desktopCount: 10 });
        }
        audio.play('blockCrack');
      },
    });
  }

  function initAboutCrackReveal() {
    if (!crackOverlay || !aboutStage) return;

    if (reducedMotionQuery.matches || isCreative()) {
      crackOverlay.hidden = true;
      aboutShattered = true;
      return;
    }

    const aboutRect = aboutStage.getBoundingClientRect();
    if (aboutRect.top <= window.innerHeight * 0.35) {
      crackOverlay.hidden = true;
      aboutShattered = true;
      return;
    }

    renderCrackStage(1);

    crackScrollTrigger = ScrollTrigger.create({
      trigger: '#about-reveal-stage',
      start: 'top 90%',
      end: 'top 28%',
      scrub: true,
      onUpdate: (self) => {
        if (aboutShattered || isCreative() || reducedMotionQuery.matches) {
          crackOverlay.hidden = true;
          return;
        }
        const p = self.progress;
        if (p <= 0.02) {
          crackOverlay.hidden = true;
          return;
        }
        if (p >= 0.85) {
          shatterAboutOverlay();
          return;
        }
        crackOverlay.hidden = false;
        const stage = Math.min(9, Math.max(1, Math.ceil((p / 0.85) * 9)));
        if (stage !== lastCrackStage) {
          renderCrackStage(stage);
          if (stage % 3 === 1) {
            audio.play('blockCrack');
          }
        }
      },
      onLeave: () => {
        shatterAboutOverlay();
      },
    });
  }

  // ---------------------------------------------------------------------------
  // Interactive Minecart Track Divider (#skills -> #projects boundary)
  // ---------------------------------------------------------------------------
  function initMinecartDivider() {
    const dividerEl = document.getElementById('minecart-divider');
    const trackEl = document.getElementById('minecart-track');
    const spriteEl = document.getElementById('minecart-sprite');
    const vehicleEl = document.getElementById('minecart-vehicle');

    if (!dividerEl || !trackEl || !spriteEl || !vehicleEl) {
      return { syncState: () => {} };
    }

    trackEl.innerHTML = getRailTrackSvg();
    spriteEl.innerHTML = getMinecartChestSvg();

    let cartX = 24;
    let targetScrollX = 24;
    let scrollProgress = 0;
    let isDragging = false;
    let isCoasting = false;
    let userInteracted = false;
    let prevScrollTargetX = null;
    let vx = 0;
    let lastPushDir = 1;
    let activePointerId = null;
    let downClientX = 0;
    let downCartX = 0;
    let hasMoved = false;
    let samples = [];
    let coastRafId = null;
    let lastFrameTime = 0;
    let rollRattleTimer = null;
    let cartScrollTrigger = null;

    function isInteractiveDisabled() {
      return isCreative();
    }

    function isAutoScrollDisabled() {
      return isCreative() || reducedMotionQuery.matches;
    }

    function getBounds() {
      const cartW = vehicleEl.offsetWidth || 68;
      const trackW = dividerEl.clientWidth || window.innerWidth;
      return {
        minX: 8,
        maxX: Math.max(8, trackW - cartW - 8),
      };
    }

    function clampX(val) {
      const { minX, maxX } = getBounds();
      return Math.min(maxX, Math.max(minX, val));
    }

    function setCartX(nextX) {
      cartX = clampX(nextX);
      gsap.set(vehicleEl, { x: cartX });
    }

    function pulseRattle() {
      if (isAutoScrollDisabled()) return;
      vehicleEl.classList.add('is-rolling');
      if (rollRattleTimer) clearTimeout(rollRattleTimer);
      rollRattleTimer = setTimeout(() => {
        if (!isCoasting && !hasMoved) {
          vehicleEl.classList.remove('is-rolling');
        }
      }, 160);
    }

    function emitSparks() {
      const rect = vehicleEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      particles.burstAt(rect.left + rect.width * 0.5, rect.bottom - 3, {
        theme: 'spark',
        spread: 18,
        desktopCount: 4,
        mobileCount: 3,
        minSize: 3,
        maxSize: 5,
      });
    }

    function stopCoast() {
      isCoasting = false;
      vx = 0;
      if (coastRafId) {
        cancelAnimationFrame(coastRafId);
        coastRafId = null;
      }
      if (!isDragging) {
        vehicleEl.classList.remove('is-rolling');
      }
    }

    function stepCoast(now) {
      if (!isCoasting || isDragging || isInteractiveDisabled()) {
        stopCoast();
        return;
      }

      const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const { minX, maxX } = getBounds();
      const nextX = cartX + vx * dt;
      vx *= Math.pow(0.04, dt);

      if (nextX <= minX) {
        setCartX(minX);
        stopCoast();
        return;
      }
      if (nextX >= maxX) {
        setCartX(maxX);
        stopCoast();
        return;
      }

      setCartX(nextX);
      if (Math.abs(vx) < 28) {
        stopCoast();
        return;
      }

      coastRafId = requestAnimationFrame(stepCoast);
    }

    function startCoast(initialVxPxPerSec) {
      stopCoast();
      vx = initialVxPxPerSec;
      if (Math.abs(vx) > 20) {
        lastPushDir = vx > 0 ? 1 : -1;
      }
      isCoasting = true;
      userInteracted = true;
      prevScrollTargetX = null;
      lastFrameTime = performance.now();
      if (!reducedMotionQuery.matches) {
        vehicleEl.classList.add('is-rolling');
      }
      coastRafId = requestAnimationFrame(stepCoast);
    }

    function triggerClickPush() {
      if (isInteractiveDisabled()) return;
      const { minX, maxX } = getBounds();
      if (cartX >= maxX - 24) {
        lastPushDir = -1;
      } else if (cartX <= minX + 24) {
        lastPushDir = 1;
      }
      audio.play('minecartRoll');
      emitSparks();
      startCoast(lastPushDir * 760);
    }

    vehicleEl.addEventListener('pointerdown', (e) => {
      if (isInteractiveDisabled() || e.button > 0) return;
      stopCoast();
      isDragging = true;
      userInteracted = true;
      prevScrollTargetX = null;
      activePointerId = e.pointerId;
      downClientX = e.clientX;
      downCartX = cartX;
      hasMoved = false;
      samples = [{ x: e.clientX, t: performance.now() }];
      vehicleEl.classList.add('is-dragging');
      vehicleEl.classList.remove('is-rolling');
      try {
        vehicleEl.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    vehicleEl.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      const dx = e.clientX - downClientX;
      if (!hasMoved && Math.abs(dx) > 5) {
        hasMoved = true;
        if (!reducedMotionQuery.matches) {
          vehicleEl.classList.add('is-rolling');
        }
      }
      if (hasMoved) {
        setCartX(downCartX + dx);
      }
      const now = performance.now();
      samples.push({ x: e.clientX, t: now });
      while (samples.length > 2 && now - samples[0].t > 90) {
        samples.shift();
      }
    });

    function finishPointer(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      isDragging = false;
      vehicleEl.classList.remove('is-dragging');
      try {
        if (vehicleEl.hasPointerCapture(e.pointerId)) {
          vehicleEl.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}

      if (e.type === 'pointercancel') {
        vehicleEl.classList.remove('is-rolling');
        return;
      }

      if (!hasMoved) {
        triggerClickPush();
        return;
      }

      hasMoved = false;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dtSec = first && last ? Math.max(0.016, (last.t - first.t) / 1000) : 0.05;
      const rawVx = first && last ? (last.x - first.x) / dtSec : 0;
      const releaseVx = Math.max(-1800, Math.min(1800, rawVx));

      if (Math.abs(releaseVx) > 120) {
        if (Math.abs(releaseVx) > 260) {
          audio.play('minecartRoll');
          emitSparks();
        }
        startCoast(releaseVx);
      } else {
        vehicleEl.classList.remove('is-rolling');
        userInteracted = true;
        prevScrollTargetX = null;
      }
    }

    vehicleEl.addEventListener('pointerup', finishPointer);
    vehicleEl.addEventListener('pointercancel', finishPointer);

    vehicleEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerClickPush();
      }
    });

    cartScrollTrigger = ScrollTrigger.create({
      trigger: '#minecart-divider',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        if (isAutoScrollDisabled()) return;
        scrollProgress = self.progress;
        const { minX, maxX } = getBounds();
        targetScrollX = minX + (maxX - minX) * scrollProgress;

        if (isDragging || isCoasting) {
          prevScrollTargetX = targetScrollX;
          return;
        }

        if (userInteracted) {
          if (prevScrollTargetX === null) {
            prevScrollTargetX = targetScrollX;
            return;
          }
          const delta = targetScrollX - prevScrollTargetX;
          prevScrollTargetX = targetScrollX;
          if (Math.abs(delta) > 0.25) {
            setCartX(cartX + delta);
            pulseRattle();
          }
          return;
        }

        prevScrollTargetX = targetScrollX;
        setCartX(targetScrollX);
        pulseRattle();
      },
      onRefresh(self) {
        if (isAutoScrollDisabled()) return;
        scrollProgress = self.progress;
        const { minX, maxX } = getBounds();
        targetScrollX = minX + (maxX - minX) * scrollProgress;
        prevScrollTargetX = targetScrollX;
        if (!isDragging && !isCoasting && !userInteracted) {
          setCartX(targetScrollX);
        } else {
          setCartX(cartX);
        }
      },
    });

    function syncState() {
      if (isInteractiveDisabled()) {
        stopCoast();
        isDragging = false;
        userInteracted = false;
        prevScrollTargetX = null;
        vehicleEl.classList.remove('is-dragging', 'is-rolling');
        cartScrollTrigger?.disable();
        return;
      }

      if (reducedMotionQuery.matches) {
        vehicleEl.classList.remove('is-rolling');
        cartScrollTrigger?.disable();
        if (!userInteracted) {
          setCartX(160);
        } else {
          setCartX(cartX);
        }
        return;
      }

      cartScrollTrigger?.enable();
      setCartX(cartX);
    }

    window.addEventListener(
      'resize',
      () => {
        if (!isInteractiveDisabled()) {
          setCartX(cartX);
        }
      },
      { passive: true }
    );

    syncState();
    return { syncState };
  }

  // ---------------------------------------------------------------------------
  // Hero Grass-Line Mobs: Chicken Jockey & Night-Mode Zombie
  // ---------------------------------------------------------------------------
  function initHeroMobs() {
    const homeEl = document.getElementById('home');
    const laneEl = document.getElementById('hero-mobs-lane');
    const jockeyBtn = document.getElementById('chicken-jockey');
    const jockeyFlip = document.getElementById('chicken-jockey-flip');
    const jockeySprite = document.getElementById('chicken-jockey-sprite');
    const zombieEl = document.getElementById('night-zombie');
    const zombieFlip = document.getElementById('night-zombie-flip');
    const zombieSprite = document.getElementById('night-zombie-sprite');

    if (!homeEl || !laneEl || !jockeyBtn || !jockeyFlip || !jockeySprite || !zombieEl || !zombieFlip || !zombieSprite) {
      return {
        syncAll: () => {},
        syncNight: () => {},
      };
    }

    jockeySprite.innerHTML = getChickenJockeySvg();
    zombieSprite.innerHTML = getZombieSvg();

    function checkHomeInViewport() {
      const r = homeEl.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    }

    let isHomeVisible = checkHomeInViewport();

    let jockeyTimer = null;
    let jockeyTimerStart = 0;
    let jockeyRemainingMs = 900;
    let jockeyTween = null;
    let jockeyBoostTimer = null;
    let isSprinting = false;
    let lastJockeyDir = 1;
    let hasStartedFirstSprint = false;

    let zombieStepTimer = null;
    let zombieTween = null;
    let zombieBurnTimer = null;
    let zombieDir = 1;
    let zombiePos = 0;

    function isShown() {
      return !isCreative();
    }

    function shouldAnimateLoops() {
      return !isCreative() && !reducedMotionQuery.matches;
    }

    function isNightActive() {
      return document.body.classList.contains('night-mode');
    }

    function applyFacing(flipEl, vx) {
      flipEl.classList.toggle('is-flipped', vx < 0);
    }

    function positionStaticJockey() {
      const laneW = laneEl.clientWidth || window.innerWidth;
      applyFacing(jockeyFlip, 1);
      jockeyBtn.classList.remove('is-boosted');
      jockeyBtn.hidden = false;
      gsap.set(jockeyBtn, { x: Math.max(24, Math.round(laneW * 0.14)) });
    }

    function scheduleJockeySprint(delayMs) {
      if (jockeyTimer) {
        clearTimeout(jockeyTimer);
        jockeyTimer = null;
      }
      jockeyRemainingMs = delayMs;
      if (!shouldAnimateLoops() || !isHomeVisible || isSprinting) return;
      jockeyTimerStart = performance.now();
      jockeyTimer = setTimeout(() => {
        jockeyTimer = null;
        startJockeySprint();
      }, jockeyRemainingMs);
    }

    function pauseJockey() {
      if (jockeyTimer) {
        const elapsed = performance.now() - jockeyTimerStart;
        jockeyRemainingMs = Math.max(350, jockeyRemainingMs - elapsed);
        clearTimeout(jockeyTimer);
        jockeyTimer = null;
      }
      jockeyTween?.pause();
    }

    function resumeJockey() {
      if (!shouldAnimateLoops() || !isHomeVisible) return;
      if (isSprinting && jockeyTween) {
        jockeyTween.resume();
      } else if (!isSprinting && !jockeyTimer) {
        scheduleJockeySprint(jockeyRemainingMs);
      }
    }

    function startJockeySprint() {
      if (!shouldAnimateLoops() || !isHomeVisible || isSprinting) return;

      const laneW = laneEl.clientWidth || window.innerWidth;
      const firstRun = !hasStartedFirstSprint;
      hasStartedFirstSprint = true;

      lastJockeyDir = firstRun ? 1 : Math.random() < 0.5 ? 1 : -1;
      const startX = firstRun
        ? Math.max(24, Math.round(laneW * 0.1))
        : lastJockeyDir === 1
          ? -64
          : laneW + 16;
      const endX = lastJockeyDir === 1 ? laneW + 16 : -64;
      const vx = endX - startX;

      applyFacing(jockeyFlip, vx);
      jockeyBtn.classList.remove('is-boosted');
      jockeyBtn.hidden = false;
      isSprinting = true;
      gsap.set(jockeyBtn, { x: startX });

      const distance = Math.abs(endX - startX);
      const duration = Math.max(2.2, Math.min(5.6, distance / 250));
      jockeyTween = gsap.to(jockeyBtn, {
        x: endX,
        duration,
        ease: 'none',
        onComplete: () => {
          jockeyTween = null;
          isSprinting = false;
          jockeyBtn.classList.remove('is-boosted');
          if (jockeyBoostTimer) {
            clearTimeout(jockeyBoostTimer);
            jockeyBoostTimer = null;
          }
          scheduleJockeySprint(12000 + Math.random() * 6000);
        },
      });
    }

    jockeyBtn.addEventListener('click', () => {
      if (!isShown()) return;
      audio.play('chickenCluck');
      if (isSprinting && jockeyTween) {
        jockeyBtn.classList.add('is-boosted');
        jockeyTween.timeScale(2.1);
        if (jockeyBoostTimer) clearTimeout(jockeyBoostTimer);
        jockeyBoostTimer = setTimeout(() => {
          jockeyBoostTimer = null;
          jockeyBtn.classList.remove('is-boosted');
          jockeyTween?.timeScale(1);
        }, 1050);
      }
    });

    function stopZombieMotion() {
      if (zombieStepTimer) {
        clearTimeout(zombieStepTimer);
        zombieStepTimer = null;
      }
      if (zombieTween) {
        zombieTween.kill();
        zombieTween = null;
      }
      zombieEl.classList.remove('is-walking');
    }

    function getZombiePatrolBounds() {
      const laneW = laneEl.clientWidth || window.innerWidth;
      const spriteW = zombieEl.offsetWidth || 52;
      const minX = Math.round(laneW * 0.38);
      const maxX = Math.max(minX + 80, Math.round(laneW * 0.8) - spriteW);
      return { minX, maxX };
    }

    function nextZombieStep() {
      if (!shouldAnimateLoops() || !isNightActive() || zombieEl.hidden || !isHomeVisible) return;
      if (zombieEl.classList.contains('is-burning')) return;

      const { minX, maxX } = getZombiePatrolBounds();

      if (zombiePos >= maxX - 6) zombieDir = -1;
      else if (zombiePos <= minX + 6) zombieDir = 1;

      const destX = zombieDir === 1 ? maxX : minX;
      const vx = destX - zombiePos;
      const distance = Math.abs(vx);
      const duration = Math.max(1.2, distance / 46);

      applyFacing(zombieFlip, vx);
      zombieEl.classList.add('is-walking');

      zombieTween = gsap.to(zombieEl, {
        x: destX,
        duration,
        ease: 'none',
        onUpdate: () => {
          const cur = Number(gsap.getProperty(zombieEl, 'x'));
          if (!Number.isNaN(cur)) zombiePos = cur;
        },
        onComplete: () => {
          zombieTween = null;
          zombiePos = destX;
          zombieEl.classList.remove('is-walking');
          zombieDir *= -1;
          zombieStepTimer = setTimeout(() => {
            zombieStepTimer = null;
            nextZombieStep();
          }, 900 + Math.random() * 500);
        },
      });
    }

    function spawnZombie() {
      if (!isShown() || !isNightActive()) return;
      if (zombieBurnTimer) {
        clearTimeout(zombieBurnTimer);
        zombieBurnTimer = null;
      }

      const alreadySpawned = !zombieEl.hidden && !zombieEl.classList.contains('is-burning');
      zombieEl.classList.remove('is-burning');
      zombieEl.hidden = false;

      if (!alreadySpawned) {
        const { maxX } = getZombiePatrolBounds();
        zombieDir = -1;
        zombiePos = maxX;
        applyFacing(zombieFlip, zombieDir);
        gsap.set(zombieEl, { x: zombiePos });
      }

      if (shouldAnimateLoops() && isHomeVisible && !zombieTween && !zombieStepTimer) {
        nextZombieStep();
      } else if (!shouldAnimateLoops()) {
        stopZombieMotion();
      }
    }

    function burnAndDespawnZombie(withParticles = true) {
      stopZombieMotion();
      if (zombieEl.hidden) {
        zombieEl.classList.remove('is-burning');
        return;
      }

      if (withParticles && shouldAnimateLoops() && isHomeVisible) {
        particles.burstOnElement(zombieEl, { theme: 'fire', desktopCount: 20 });
        zombieEl.classList.add('is-burning');
        if (zombieBurnTimer) clearTimeout(zombieBurnTimer);
        zombieBurnTimer = setTimeout(() => {
          zombieEl.hidden = true;
          zombieEl.classList.remove('is-burning');
          zombieBurnTimer = null;
        }, 430);
      } else {
        zombieEl.classList.remove('is-burning');
        zombieEl.hidden = true;
      }
    }

    function syncNight(explicitNight) {
      if (!isShown()) {
        burnAndDespawnZombie(false);
        return;
      }
      const night = typeof explicitNight === 'boolean' ? explicitNight : isNightActive();
      if (night) {
        spawnZombie();
      } else {
        burnAndDespawnZombie(true);
      }
    }

    function syncAll() {
      if (!isShown()) {
        if (jockeyTimer) {
          clearTimeout(jockeyTimer);
          jockeyTimer = null;
        }
        if (jockeyBoostTimer) {
          clearTimeout(jockeyBoostTimer);
          jockeyBoostTimer = null;
        }
        if (jockeyTween) {
          jockeyTween.kill();
          jockeyTween = null;
        }
        isSprinting = false;
        hasStartedFirstSprint = false;
        jockeyRemainingMs = 900;
        jockeyBtn.hidden = true;
        jockeyBtn.classList.remove('is-boosted');
        burnAndDespawnZombie(false);
        return;
      }

      if (!shouldAnimateLoops()) {
        if (jockeyTimer) {
          clearTimeout(jockeyTimer);
          jockeyTimer = null;
        }
        if (jockeyBoostTimer) {
          clearTimeout(jockeyBoostTimer);
          jockeyBoostTimer = null;
        }
        if (jockeyTween) {
          jockeyTween.kill();
          jockeyTween = null;
        }
        isSprinting = false;
        positionStaticJockey();
        stopZombieMotion();
        syncNight(isNightActive());
        return;
      }

      if (!hasStartedFirstSprint && !isSprinting) {
        positionStaticJockey();
      }
      resumeJockey();
      syncNight(isNightActive());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isHomeVisible = entry.isIntersecting;
        laneEl.classList.toggle('is-anim-paused', !isHomeVisible);
        if (!isHomeVisible) {
          pauseJockey();
          stopZombieMotion();
        } else if (shouldAnimateLoops()) {
          resumeJockey();
          if (isNightActive() && !zombieEl.hidden && !zombieEl.classList.contains('is-burning')) {
            nextZombieStep();
          }
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(homeEl);

    syncAll();
    return { syncAll, syncNight };
  }

  // ---------------------------------------------------------------------------
  // Peeking Creeper Easter Egg (#projects bottom-right corner)
  // ---------------------------------------------------------------------------
  function initCreeperEasterEgg() {
    const creeperBtn = document.getElementById('creeper-easter-egg');
    const creeperSprite = document.getElementById('creeper-easter-egg-sprite');

    if (!creeperBtn || !creeperSprite) {
      return { syncState: () => {} };
    }

    creeperSprite.innerHTML = getCreeperSvg();

    let isPrimed = false;
    let isCooldown = false;
    let primeTimer = null;
    let respawnTimer = null;

    function triggerCreeper() {
      if (isPrimed || isCooldown || isCreative()) return;
      isPrimed = true;
      audio.play('creeperHiss');
      creeperBtn.classList.add('is-primed');

      primeTimer = setTimeout(() => {
        primeTimer = null;
        creeperBtn.classList.remove('is-primed');
        if (!isCreative() && !reducedMotionQuery.matches) {
          particles.burstOnElement(creeperBtn, { theme: 'creeper', desktopCount: 22 });
        }
        creeperBtn.classList.add('is-hidden');
        isPrimed = false;
        isCooldown = true;

        respawnTimer = setTimeout(() => {
          respawnTimer = null;
          isCooldown = false;
          creeperBtn.classList.remove('is-hidden');
        }, 6000);
      }, 550);
    }

    creeperBtn.addEventListener('mouseenter', () => {
      if (finePointerQuery.matches) {
        triggerCreeper();
      }
    });

    creeperBtn.addEventListener('click', () => {
      triggerCreeper();
    });

    function syncState() {
      if (isCreative()) {
        if (primeTimer) {
          clearTimeout(primeTimer);
          primeTimer = null;
        }
        if (respawnTimer) {
          clearTimeout(respawnTimer);
          respawnTimer = null;
        }
        isPrimed = false;
        isCooldown = false;
        creeperBtn.classList.remove('is-primed', 'is-hidden');
      }
    }

    syncState();
    return { syncState };
  }

  // ---------------------------------------------------------------------------
  // OptiFine Dynamic Torchlight (Desktop Only: Night Mode or #projects/#contact)
  // ---------------------------------------------------------------------------
  function initOptifineTorchlight() {
    const overlayEl = document.getElementById('torchlight-overlay');
    if (!overlayEl) return { sync: () => {} };

    let inDeepCave = false;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let rafId = null;

    function isEligible() {
      return (
        desktopQuery.matches &&
        finePointerQuery.matches &&
        !reducedMotionQuery.matches &&
        !isCreative()
      );
    }

    function shouldGlow() {
      const isNight = document.body.classList.contains('night-mode');
      return isEligible() && (isNight || inDeepCave);
    }

    function paint() {
      overlayEl.style.background = `radial-gradient(circle 260px at ${Math.round(curX)}px ${Math.round(curY)}px, rgba(255, 174, 52, 0.14) 0%, rgba(255, 174, 52, 0.05) 45%, transparent 100%)`;
    }

    function tick() {
      if (!shouldGlow()) {
        rafId = null;
        return;
      }
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.15;
      curY += dy * 0.15;
      paint();

      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        rafId = requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        paint();
        rafId = null;
      }
    }

    function ensureTicking() {
      if (!rafId && shouldGlow()) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function syncTorchlight() {
      const active = shouldGlow();
      overlayEl.classList.toggle('is-active', active);
      if (active) {
        paint();
        ensureTicking();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || !shouldGlow()) return;
        targetX = e.clientX;
        targetY = e.clientY;
        ensureTicking();
      },
      { passive: true }
    );

    ScrollTrigger.create({
      trigger: '#projects',
      start: 'top 62%',
      endTrigger: '#contact',
      end: 'bottom bottom',
      onEnter: () => {
        inDeepCave = true;
        syncTorchlight();
      },
      onLeave: () => {
        inDeepCave = false;
        syncTorchlight();
      },
      onEnterBack: () => {
        inDeepCave = true;
        syncTorchlight();
      },
      onLeaveBack: () => {
        inDeepCave = false;
        syncTorchlight();
      },
    });

    desktopQuery.addEventListener('change', syncTorchlight);
    finePointerQuery.addEventListener('change', syncTorchlight);
    reducedMotionQuery.addEventListener('change', syncTorchlight);
    syncTorchlight();

    return { sync: syncTorchlight };
  }

  function updateProgressMetrics(progressRatio) {
    const clamped = Math.min(1, Math.max(0, progressRatio));
    const pct = Math.round(clamped * 100);

    if (xpFill) xpFill.style.width = `${pct}%`;
    if (xpTrack) xpTrack.setAttribute('aria-valuenow', String(pct));

    const level = Math.min(5, Math.floor(clamped * 5.25));
    if (xpLevelEl) {
      xpLevelEl.textContent = String(level);
    }

    if (level > prevLevel && !isCreative()) {
      audio.play('xpChime');
    }
    prevLevel = level;

    setPickaxeTier(getTierForProgress(clamped));
  }

  function initGlobalScrollProgress() {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: () => {
        updateProgressMetrics(getLiveScrollProgress());
      },
    });

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 52%',
        onEnter: () => setActiveHotbarSlot(id),
        onEnterBack: () => setActiveHotbarSlot(id),
      });
    });

    updateProgressMetrics(getLiveScrollProgress());
  }

  function initOffscreenAnimationPause() {
    const animatedTargets = document.querySelectorAll(
      '.sky-backdrop, .cave-torches, .portal-vortex, .portal-particles, .minecart-divider, .furnace-smelt-widget'
    );
    if (!animatedTargets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-anim-paused', !entry.isIntersecting);
        });
      },
      { threshold: 0.01 }
    );

    animatedTargets.forEach((el) => observer.observe(el));
  }

  initHeroPickaxeSwing();
  initAboutCrackReveal();
  const minecartCtrl = initMinecartDivider();
  const heroMobsCtrl = initHeroMobs();
  const creeperCtrl = initCreeperEasterEgg();
  const torchlightCtrl = initOptifineTorchlight();
  initGlobalScrollProgress();
  initOffscreenAnimationPause();

  reducedMotionQuery.addEventListener('change', () => {
    minecartCtrl.syncState();
    heroMobsCtrl.syncAll();
    creeperCtrl.syncState();
  });

  return {
    showAdvancement,
    refresh() {
      ScrollTrigger.refresh();
    },
    onDayNightChange(isNight) {
      torchlightCtrl.sync();
      heroMobsCtrl.syncNight(isNight);
    },
    onCreativeToggle(creativeActive) {
      syncCursorState();
      torchlightCtrl.sync();
      minecartCtrl.syncState();
      heroMobsCtrl.syncAll();
      creeperCtrl.syncState();
      if (creativeActive) {
        particles.clear();
        if (crackOverlay) crackOverlay.hidden = true;
        if (toastEl) toastEl.hidden = true;
      } else {
        ScrollTrigger.refresh();
      }
    },
    triggerEasterEggEffects(blockEl) {
      if (!isCreative() && !reducedMotionQuery.matches) {
        document.body.classList.remove('is-shaking');
        void document.body.offsetWidth;
        document.body.classList.add('is-shaking');
        setTimeout(() => document.body.classList.remove('is-shaking'), 300);
        particles.burstOnElement(blockEl, { theme: 'deepslate', desktopCount: 24 });
      }
      audio.play('blockBreak');
      if (typeof navigator.vibrate === 'function') {
        navigator.vibrate(15);
      }
      showAdvancement('Deep Slate Secret!', 'diamond');
    },
  };
}
