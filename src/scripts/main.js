// =============================================================================
// MAIN ENTRYPOINT (Phase 1 + Phase 2: Full Interactive Experience)
// =============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData.js';
import {
  getBlockyHillSvg,
  getEndermanSvg,
  getFurnaceSvg,
  getOakTreeSvg,
  getPixelCloudSvg,
  getPixelIcon,
  getSmeltingArrowSvg,
  getSteveCharacterSvg,
  getStratumSeamSvg,
  getTorchSvg,
} from '../assets/pixelIcons.js';
import { createAudioEngine } from './audio.js';
import { createParticleEngine } from './particles.js';
import { initScrollAnimations, initSideShaftSteve } from './scrollAnimations.js';
import { initThemeControls } from './theme.js';
import { initInventory } from './inventory.js';
import { initChests } from './chests.js';

let worldLoaderDone = false;
let onWorldLoaderComplete = () => {};

function initWorldLoader(onComplete = () => {}) {
  const loaderEl = document.getElementById('mc-world-loader');
  const canvas = document.getElementById('mc-chunk-canvas');
  const statusEl = document.getElementById('mc-loader-status');
  const percentEl = document.getElementById('mc-loader-percent');

  if (!loaderEl || !canvas || !statusEl || !percentEl) {
    onComplete();
    return;
  }

  const ctx = canvas.getContext('2d');
  const GRID = 9;
  const CELL = 10;
  const DURATION_MS = 1100;

  function getBiomeColor(r, c, ring) {
    if (ring === 0) return '#FFFFFF';
    const hash = Math.abs(Math.sin((r + 1) * 12.9898 + (c + 1) * 78.233) * 43758.5453) % 1;
    if (ring === 1) {
      if (hash < 0.56) return '#5D9B3A';
      if (hash < 0.84) return '#3A6E28';
      return '#DBD3A0';
    }
    if (ring === 2) {
      if (hash < 0.38) return '#5D9B3A';
      if (hash < 0.64) return '#3A6E28';
      if (hash < 0.84) return '#3B6FD8';
      return '#DBD3A0';
    }
    if (ring === 3) {
      if (hash < 0.28) return '#3B6FD8';
      if (hash < 0.54) return '#3A6E28';
      if (hash < 0.76) return '#5D9B3A';
      if (hash < 0.88) return '#DBD3A0';
      return '#7D7D7D';
    }
    if (hash < 0.34) return '#7D7D7D';
    if (hash < 0.6) return '#3A6E28';
    if (hash < 0.82) return '#3B6FD8';
    return '#5D9B3A';
  }

  const chunks = [];
  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const ring = Math.max(Math.abs(r - 4), Math.abs(c - 4));
      const jitter = ((r * 7 + c * 13) % 11) / 11;
      const threshold = ring === 0 ? 0 : Math.min(0.95, (ring / 4) * 0.8 + jitter * 0.14);
      chunks.push({
        r,
        c,
        color: getBiomeColor(r, c, ring),
        threshold,
      });
    }
  }

  function drawGrid(progress) {
    if (!ctx) return;
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      if (progress >= chunk.threshold) {
        ctx.fillStyle = chunk.color;
        ctx.fillRect(chunk.c * CELL, chunk.r * CELL, CELL, CELL);
      }
    }
  }

  function updateLabels(pct) {
    percentEl.textContent = `${pct}%`;
    if (pct < 45) {
      statusEl.textContent = 'Building terrain...';
    } else if (pct < 85) {
      statusEl.textContent = 'Generating chunks...';
    } else {
      statusEl.textContent = 'Preparing spawn area...';
    }
  }

  let rafId = null;
  let finished = false;
  const startTime = performance.now();

  function finish() {
    if (finished) return;
    finished = true;

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    loaderEl.removeEventListener('pointerdown', handleSkip);
    loaderEl.removeEventListener('click', handleSkip);
    window.removeEventListener('keydown', handleSkip);

    drawGrid(1);
    updateLabels(100);

    loaderEl.classList.add('is-loaded');
    onComplete();

    setTimeout(() => {
      loaderEl.remove();
    }, 320);
  }

  function handleSkip() {
    finish();
  }

  loaderEl.addEventListener('pointerdown', handleSkip);
  loaderEl.addEventListener('click', handleSkip);
  window.addEventListener('keydown', handleSkip);

  function step(now) {
    if (finished) return;
    const progress = Math.min(1, (now - startTime) / DURATION_MS);
    const pct = Math.min(100, Math.round(progress * 100));
    drawGrid(progress);
    updateLabels(pct);

    if (progress >= 1) {
      finish();
      return;
    }
    rafId = requestAnimationFrame(step);
  }

  drawGrid(0);
  updateLabels(0);
  rafId = requestAnimationFrame(step);
}

function startWorldLoaderImmediately() {
  initWorldLoader(() => {
    worldLoaderDone = true;
    onWorldLoaderComplete();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startWorldLoaderImmediately, { once: true });
} else {
  startWorldLoaderImmediately();
}

function populateHeroAndAbout(onSound) {
  // Splash text cycling (subtle click cycle + initial pick)
  const splashEl = document.getElementById('hero-splash');
  if (splashEl && portfolioData.splashTexts.length > 0) {
    let splashIndex = 0;
    splashEl.textContent = portfolioData.splashTexts[splashIndex];
    const plate = document.querySelector('.hero-title-plate');
    plate?.addEventListener('click', () => {
      splashIndex = (splashIndex + 1) % portfolioData.splashTexts.length;
      splashEl.textContent = portfolioData.splashTexts[splashIndex];
      onSound('uiClick');
    });
  }

  // Hero Clouds, Hill Silhouette, Oak Tree, Steve & Cave Torches
  document.querySelectorAll('[data-pixel-cloud]').forEach((cloudEl) => {
    cloudEl.innerHTML = getPixelCloudSvg();
  });

  const heroHill = document.getElementById('hero-hill');
  if (heroHill) {
    heroHill.innerHTML = getBlockyHillSvg();
  }

  const oakTreeStage = document.getElementById('oak-tree-stage');
  if (oakTreeStage) {
    oakTreeStage.innerHTML = getOakTreeSvg();
  }

  const steveStage = document.getElementById('steve-avatar');
  if (steveStage) {
    steveStage.innerHTML = getSteveCharacterSvg();
  }
  document.querySelectorAll('[data-torch]').forEach((el) => {
    el.innerHTML = getTorchSvg();
  });

  // Jagged Stratum Transitions
  const seamPalettes = {
    'grass-dirt': ['#427A2A', '#6D4E35', '#704E36'],
    'dirt-stone': ['#5B5856', '#67676B', '#6E6E6E'],
    'stone-deepslate': ['#57575E', '#4C4C55', '#43434E'],
    'deepslate-bedrock': ['#25252D', '#2D2D36', '#1E1E24'],
  };
  document.querySelectorAll('[data-seam]').forEach((el) => {
    const key = el.getAttribute('data-seam');
    const [topC, midC, botC] = seamPalettes[key] || seamPalettes['dirt-stone'];
    el.innerHTML = getStratumSeamSvg(topC, midC, botC, key);
  });

  // About header icons
  const aboutBookIcon = document.getElementById('about-book-icon');
  const aboutCompassIcon = document.getElementById('about-compass-icon');
  const aboutCertIcon = document.getElementById('about-cert-icon');
  if (aboutBookIcon) aboutBookIcon.innerHTML = getPixelIcon('book');
  if (aboutCompassIcon) aboutCompassIcon.innerHTML = getPixelIcon('compass');
  if (aboutCertIcon) aboutCertIcon.innerHTML = getPixelIcon('enchantedBook');

  // Bio, Role Badges & Meta (No phone number per privacy preference)
  const summaryEl = document.getElementById('about-summary');
  const roleBadgesEl = document.getElementById('about-role-badges');
  const metaListEl = document.getElementById('about-meta-list');
  if (summaryEl) {
    summaryEl.innerHTML = portfolioData.profile.summaryHtml || portfolioData.profile.summary;
  }
  if (roleBadgesEl && portfolioData.profile.roleBadges) {
    roleBadgesEl.innerHTML = portfolioData.profile.roleBadges
      .map((badge) => `<span class="role-effect-badge">${badge}</span>`)
      .join('');
  }
  if (metaListEl) {
    const metaRows = [
      { label: 'Name', value: portfolioData.profile.name },
      { label: 'Role', value: portfolioData.profile.roleTitle },
      { label: 'Location', value: portfolioData.profile.location },
      { label: 'Email', value: portfolioData.profile.email },
    ];
    metaListEl.innerHTML = metaRows
      .map(
        (row) => `
        <div class="about-meta-row">
          <dt>${row.label}</dt>
          <dd>${row.value}</dd>
        </div>`
      )
      .join('');
  }

  // Character Preview Box (Balances left About card height)
  const charSteve = document.getElementById('about-char-steve');
  const rpgStatsList = document.getElementById('rpg-stats-list');
  if (charSteve) {
    charSteve.innerHTML = getSteveCharacterSvg();
  }
  if (rpgStatsList && portfolioData.profile.rpgStats) {
    rpgStatsList.innerHTML = portfolioData.profile.rpgStats
      .map(
        (stat) => `
        <div class="rpg-stat-row">
          <dt>${stat.label}</dt>
          <dd>${stat.label === 'Status' ? '<span class="rpg-status-dot" aria-hidden="true"></span>' : ''}${stat.value}</dd>
        </div>`
      )
      .join('');
  }

  // Education & Experience Timeline
  const milestoneListEl = document.getElementById('milestone-list');
  if (milestoneListEl) {
    milestoneListEl.innerHTML = portfolioData.milestones
      .map(
        (m) => `
        <li class="milestone-item">
          <div class="milestone-item__top">
            <span class="milestone-item__badge">${m.badge}</span>
            <span class="milestone-item__period">${m.period}</span>
          </div>
          <h4 class="milestone-item__title">${m.title}</h4>
          <p class="milestone-item__inst">${m.institution}</p>
          <p class="milestone-item__desc">${m.description}</p>
        </li>`
      )
      .join('');
  }

  // Featured Simulation Banner + Minecraft Advancement Certification Cards
  const eaBannerEl = document.getElementById('ea-simulation-banner');
  const sim = portfolioData.featuredSimulation;
  if (eaBannerEl && sim) {
    eaBannerEl.innerHTML = `
      <div class="advancement-icon-frame advancement-icon-frame--lg" aria-hidden="true">
        ${getPixelIcon(sim.icon)}
      </div>
      <div class="ea-advancement-banner__body">
        <div class="ea-advancement-banner__top">
          <span class="ea-advancement-banner__badge">${sim.badge}</span>
          <span class="ea-advancement-banner__sub">${sim.subtitle}</span>
        </div>
        <h4 class="ea-advancement-banner__title">${sim.title}</h4>
        <p class="ea-advancement-banner__desc">${sim.description}</p>
      </div>
    `;
  }

  const certGridEl = document.getElementById('cert-grid');
  if (certGridEl) {
    certGridEl.innerHTML = portfolioData.certifications
      .map(
        (c) => `
        <li class="cert-card">
          <div class="advancement-icon-frame" aria-hidden="true">
            ${getPixelIcon(c.icon)}
          </div>
          <div class="cert-card__content">
            <h4 class="cert-card__name">${c.name}</h4>
            <p class="cert-card__detail">${c.detail}</p>
          </div>
        </li>`
      )
      .join('');
  }
}

function populatePortalLinks(onSound) {
  const portalGrid = document.getElementById('portal-links-grid');
  const portalParticles = document.getElementById('portal-particles');
  const quillIcon = document.getElementById('contact-quill-icon');

  if (quillIcon) {
    quillIcon.innerHTML = getPixelIcon('quill');
  }

  if (portalParticles) {
    portalParticles.innerHTML = '';
    const speckColors = ['#C95BFF', '#E7B8FF', '#8B2CF5', '#55FFFF'];
    for (let i = 0; i < 14; i++) {
      const speck = document.createElement('span');
      speck.className = 'portal-particle';
      speck.style.left = `${6 + ((i * 7) % 88)}%`;
      speck.style.background = speckColors[i % speckColors.length];
      speck.style.setProperty('--dur', `${2.6 + (i % 5) * 0.55}s`);
      speck.style.setProperty('--delay', `${-(i * 0.45)}s`);
      speck.style.setProperty('--drift-x', `${((i % 3) - 1) * 18}px`);
      portalParticles.appendChild(speck);
    }
  }

  if (!portalGrid) return;
  portalGrid.innerHTML = '';

  portfolioData.socialLinks.forEach((link) => {
    const a = document.createElement('a');
    a.className = 'portal-link-btn';
    a.href = link.url;
    if (link.download) {
      a.download = link.download;
    } else if (link.url.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.innerHTML = `
      <span class="portal-link-btn__icon">${getPixelIcon(link.icon)}</span>
      <span class="portal-link-btn__meta">
        <strong>${link.label}</strong>
        <span>${link.handle}</span>
      </span>
    `;
    a.addEventListener('click', () => onSound('uiClick'));
    portalGrid.appendChild(a);
  });
}

function isTypingElement(el) {
  return Boolean(
    el &&
      (el.tagName === 'INPUT' ||
        el.tagName === 'TEXTAREA' ||
        el.tagName === 'SELECT' ||
        el.isContentEditable)
  );
}

function initHotbarAndShortcuts(onSound, onDownwardJump = () => {}) {
  document.querySelectorAll('[data-hud-icon]').forEach((el) => {
    const iconName = el.getAttribute('data-hud-icon');
    el.innerHTML = getPixelIcon(iconName);
  });

  const slots = Array.from(document.querySelectorAll('.hotbar-slot'));
  const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];

  function setActiveSlot(sectionId) {
    slots.forEach((slot) => {
      slot.classList.toggle('is-active', slot.getAttribute('data-section') === sectionId);
    });
  }

  function checkDownwardJump(targetId) {
    const targetEl = document.getElementById(targetId);
    if (targetEl && targetEl.getBoundingClientRect().top > 120) {
      onDownwardJump();
    }
  }

  function navigateToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return false;
    checkDownwardJump(sectionId);
    setActiveSlot(sectionId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
    return true;
  }

  slots.forEach((slot) => {
    slot.addEventListener('click', () => {
      const targetId = slot.getAttribute('data-section');
      checkDownwardJump(targetId);
      setActiveSlot(targetId);
      onSound('uiClick');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (isTypingElement(document.activeElement) || e.ctrlKey || e.metaKey || e.altKey) return;

    const num = Number(e.key);
    if (num >= 1 && num <= 5) {
      const targetId = sectionIds[num - 1];
      e.preventDefault();
      if (navigateToSection(targetId)) {
        onSound('uiClick');
      }
    }
  });

  return { navigateToSection };
}

function initContactForm({ audio, particles, scrollCtrl }) {
  const form = document.getElementById('contact-form');
  const signedState = document.getElementById('book-signed-state');
  const signedName = document.getElementById('signed-sender-name');
  const signedStatus = document.getElementById('signed-status-message');
  const signedMailto = document.getElementById('signed-mailto-fallback');
  const resetBtn = document.getElementById('btn-reset-book');

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');

  const submitBtn = document.getElementById('btn-sign-send');
  const furnaceWidget = document.getElementById('furnace-widget');
  const furnaceIcon = document.getElementById('furnace-icon');
  const arrowBg = document.getElementById('smelting-arrow-bg');
  const arrowFill = document.getElementById('smelting-arrow-fill');

  if (!form) return;

  if (furnaceIcon) furnaceIcon.innerHTML = getFurnaceSvg();
  if (arrowBg) arrowBg.innerHTML = getSmeltingArrowSvg(false);
  if (arrowFill) arrowFill.innerHTML = getSmeltingArrowSvg(true);

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function getFieldValidity() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const msg = messageInput.value.trim();
    return {
      nameOk: name.length >= 2,
      emailOk: EMAIL_REGEX.test(email),
      msgOk: msg.length >= 10,
    };
  }

  function updateFurnaceProgress() {
    if (!furnaceWidget || !arrowFill) return;
    const { nameOk, emailOk, msgOk } = getFieldValidity();
    const validCount = Number(nameOk) + Number(emailOk) + Number(msgOk);
    const pctMap = ['0%', '33%', '66%', '100%'];

    arrowFill.style.width = pctMap[validCount];
    furnaceWidget.classList.toggle('is-lit', validCount >= 1);
    furnaceWidget.classList.toggle('is-ready', validCount === 3);
    submitBtn?.classList.toggle('is-smelted-ready', validCount === 3);
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    input?.addEventListener('input', updateFurnaceProgress);
    input?.addEventListener('change', updateFurnaceProgress);
  });
  updateFurnaceProgress();

  function buildMailtoHref(name, email, message) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    return `mailto:${portfolioData.profile.email}?subject=${subject}&body=${body}`;
  }

  function validateForm() {
    const { nameOk, emailOk, msgOk } = getFieldValidity();
    errorName.textContent = nameOk ? '' : 'Please enter your name (at least 2 characters).';
    errorEmail.textContent = emailOk ? '' : 'Please enter a valid email address.';
    errorMessage.textContent = msgOk ? '' : 'Please enter a message (at least 10 characters).';
    return nameOk && emailOk && msgOk;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const mailtoHref = buildMailtoHref(name, email, message);

    if (submitBtn) submitBtn.disabled = true;

    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    let netlifySubmitted = false;

    if (!isLocalHost) {
      try {
        const formData = new FormData(form);
        formData.set('form-name', 'contact');
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString(),
        });
        if (res.ok) {
          netlifySubmitted = true;
        }
      } catch {
        netlifySubmitted = false;
      }
    }

    if (submitBtn) submitBtn.disabled = false;

    form.hidden = true;
    signedState.hidden = false;
    signedName.textContent = name;
    signedMailto.href = mailtoHref;

    signedStatus.textContent = netlifySubmitted
      ? 'Book signed, sealed & delivered via Netlify!'
      : 'Book signed & sealed! Use "Email App Fallback" below to send immediately from your local mail app (automatic POST activates when deployed on Netlify).';

    particles.burstOnElement(signedState, { theme: 'xp', desktopCount: 16 });
    scrollCtrl.showAdvancement('Book Signed & Sealed!', 'quill');
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    errorName.textContent = '';
    errorEmail.textContent = '';
    errorMessage.textContent = '';
    updateFurnaceProgress();
    signedState.hidden = true;
    form.hidden = false;
    audio.play('uiClick');
    nameInput.focus();
  });
}

function initEndermanEasterEgg({ audio, particles }) {
  const endermanBtn = document.getElementById('enderman-easter-egg');
  const spriteEl = document.getElementById('enderman-sprite');
  if (!endermanBtn || !spriteEl) return;

  spriteEl.innerHTML = getEndermanSvg();

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia('(hover: hover)');
  let lastTeleport = 0;

  function teleportEnderman() {
    if (document.body.classList.contains('creative-mode')) {
      return;
    }
    const now = performance.now();
    if (now - lastTeleport < 700) return;
    lastTeleport = now;

    if (!reducedMotionQuery.matches) {
      particles.burstOnElement(endermanBtn, {
        theme: 'ender',
        spread: 18,
        desktopCount: 14,
      });
    }
    audio.play('endermanTeleport');

    endermanBtn.classList.toggle('is-right');
    if (!reducedMotionQuery.matches) {
      endermanBtn.classList.remove('is-teleporting');
      void endermanBtn.offsetWidth;
      endermanBtn.classList.add('is-teleporting');
    }
  }

  endermanBtn.addEventListener('mouseenter', () => {
    if (hoverQuery.matches) {
      teleportEnderman();
    }
  });

  endermanBtn.addEventListener('click', () => {
    teleportEnderman();
  });
}

function initChatCommandBar({ audio, themeCtrl, hotbarCtrl }) {
  const chatBar = document.getElementById('mc-chat-bar');
  const chatLog = document.getElementById('mc-chat-log');
  const chatForm = document.getElementById('mc-chat-form');
  const chatInput = document.getElementById('mc-chat-input');
  if (!chatBar || !chatLog || !chatForm || !chatInput) return;

  const VALID_SECTIONS = new Set(['home', 'about', 'skills', 'projects', 'contact']);
  const HELP_LINES = [
    { text: '--- Available Commands ---', type: 'help' },
    { text: '/tp <home|about|skills|projects|contact>', type: 'info' },
    { text: '/gamemode <creative|survival>', type: 'info' },
    { text: '/time set <day|night>', type: 'info' },
    { text: '/resume  — Download Resume PDF', type: 'info' },
    { text: '/github  — Open GitHub profile', type: 'info' },
    { text: '/clear   — Clear chat log', type: 'info' },
  ];

  let fadeTimer = null;

  function resetFadeTimer() {
    chatLog.classList.remove('is-faded');
    if (fadeTimer) clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      if (chatLog.children.length > 0) {
        chatLog.classList.add('is-faded');
      }
    }, 6000);
  }

  function appendLog(text, type = 'info') {
    const line = document.createElement('p');
    line.className = `mc-chat-line mc-chat-line--${type}`;
    line.textContent = text;
    chatLog.appendChild(line);
    while (chatLog.children.length > 24) {
      chatLog.removeChild(chatLog.firstChild);
    }
    chatLog.scrollTop = chatLog.scrollHeight;
    resetFadeTimer();
  }

  function openChatBar() {
    chatBar.hidden = false;
    chatInput.value = '/';
    chatInput.focus();
    chatInput.setSelectionRange(1, 1);
    resetFadeTimer();
  }

  function closeChatBar() {
    chatBar.hidden = true;
    chatInput.value = '';
    chatInput.blur();
  }

  function runCommand(rawInput) {
    const normalized = rawInput.trim().replace(/\s+/g, ' ');
    if (!normalized) return;

    appendLog(normalized, 'cmd');
    const lower = normalized.toLowerCase();
    const parts = lower.split(' ');
    const cmd = parts[0];

    if (cmd === '/help') {
      HELP_LINES.forEach((entry) => appendLog(entry.text, entry.type));
      return;
    }

    if (cmd === '/clear') {
      chatLog.innerHTML = '';
      return;
    }

    if (cmd === '/tp' && parts[1]) {
      const target = parts[1].replace(/^#/, '');
      if (VALID_SECTIONS.has(target) && hotbarCtrl?.navigateToSection(target)) {
        appendLog(`Teleported to #${target}.`, 'success');
        return;
      }
    }

    if (cmd === '/gamemode' && (parts[1] === 'creative' || parts[1] === 'survival')) {
      const toCreative = parts[1] === 'creative';
      themeCtrl?.setCreativeMode(toCreative);
      appendLog(
        `Set own game mode to ${toCreative ? 'Creative Mode' : 'Survival Mode'}.`,
        'success'
      );
      return;
    }

    if (cmd === '/time' && parts[1] === 'set' && (parts[2] === 'day' || parts[2] === 'night')) {
      const toNight = parts[2] === 'night';
      themeCtrl?.setDayNight(toNight);
      appendLog(`Set the time to ${toNight ? 'Night (13000)' : 'Day (1000)'}.`, 'success');
      return;
    }

    if (cmd === '/resume') {
      const link = document.createElement('a');
      link.href = portfolioData.profile.resumeUrl;
      link.download = 'Anurag_Kumar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      appendLog('Downloading Anurag_Kumar_Resume.pdf...', 'success');
      return;
    }

    if (cmd === '/github') {
      const githubEntry = portfolioData.socialLinks.find((l) => l.id === 'github');
      const url = githubEntry?.url || 'https://github.com/AnuragJha100706';
      window.open(url, '_blank', 'noopener,noreferrer');
      appendLog(`Opening ${url}...`, 'success');
      return;
    }

    appendLog('Unknown command. Type /help for a list of commands.', 'error');
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chatBar.hidden) {
      e.preventDefault();
      closeChatBar();
      return;
    }

    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (isTypingElement(document.activeElement)) return;
      e.preventDefault();
      openChatBar();
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!chatBar.hidden && !chatBar.contains(e.target)) {
      closeChatBar();
    }
  });

  chatInput.addEventListener('input', resetFadeTimer);

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = chatInput.value;
    audio.play('uiClick');
    runCommand(raw);
    chatInput.value = '/';
    chatInput.focus();
  });
}

function initVisibilityTitle() {
  const originalTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? '⏸ Game Paused — Anurag Kumar' : originalTitle;
  });
}

function playHeroEntrance() {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.body.classList.contains('creative-mode')
  ) {
    return;
  }

  const heroItems = document.querySelectorAll(
    '#home .hero-avatar-frame, #home .hero-title-plate, #home .hero-subtitle, #home .hero-cta-row'
  );
  if (!heroItems.length) return;

  gsap.fromTo(
    heroItems,
    { y: 12, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.36,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
}

// Bootstrap Application (Phase 1 + Phase 2)
function bootstrapApp() {
  initVisibilityTitle();

  const audio = createAudioEngine();
  const particles = createParticleEngine();
  audio.bindToggleButton();

  const onSound = (name) => audio.play(name);

  let scrollCtrl = null;
  let sideShaftCtrl = null;

  // 1. Populate all DOM content first so ScrollTrigger measures accurate heights
  populateHeroAndAbout(onSound);
  populatePortalLinks(onSound);
  const hotbarCtrl = initHotbarAndShortcuts(onSound, () => sideShaftCtrl?.notifyDownwardJump());

  initInventory({
    onSound,
    onFilterChange: () => scrollCtrl?.refresh(),
  });

  initChests({
    onSound,
    onChestOpen: (triggerEl, project) => {
      if (triggerEl) {
        particles.burstOnElement(triggerEl, {
          theme: project.chestType === 'ender' ? 'ender' : 'xp',
          desktopCount: 14,
        });
      }
    },
    onEasterEggTrigger: (blockEl) => {
      scrollCtrl?.triggerEasterEggEffects(blockEl);
    },
  });

  // 2. Initialize GSAP ScrollTrigger & Side-Shaft Steve explicitly after DOM content is ready
  scrollCtrl = initScrollAnimations({ audio, particles });
  sideShaftCtrl = initSideShaftSteve({ audio, particles });

  const themeCtrl = initThemeControls({
    onSound,
    onDayNightChange: (isNight) => scrollCtrl.onDayNightChange(isNight),
    onCreativeChange: (active) => {
      scrollCtrl.onCreativeToggle(active);
      sideShaftCtrl.onCreativeToggle(active);
    },
  });

  initContactForm({ audio, particles, scrollCtrl });
  initEndermanEasterEgg({ audio, particles });
  initChatCommandBar({ audio, themeCtrl, hotbarCtrl });

  // Ensure ScrollTrigger reflects final layout and loaded fonts
  scrollCtrl.refresh();

  function runPostLoaderSetup() {
    ScrollTrigger.refresh();
    playHeroEntrance();
  }

  if (worldLoaderDone) {
    runPostLoaderSetup();
  } else {
    onWorldLoaderComplete = runPostLoaderSetup;
  }

  window.addEventListener('load', () => scrollCtrl.refresh(), { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp, { once: true });
} else {
  bootstrapApp();
}
