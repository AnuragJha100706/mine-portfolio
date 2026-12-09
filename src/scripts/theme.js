// =============================================================================
// THEME & DISPLAY CONTROLS: Day/Night Sky, Sound Stub & Creative Mode
// =============================================================================

import { getPixelIcon } from '../assets/pixelIcons.js';

export function initThemeControls(callbacks = {}) {
  const {
    onSound = () => {},
    onCreativeChange = () => {},
    onDayNightChange = () => {},
  } = callbacks;

  const body = document.body;
  const dayNightBtn = document.getElementById('btn-day-night');
  const dayNightIcon = document.getElementById('icon-day-night');
  const dayNightLabel = document.getElementById('label-day-night');

  const soundBtn = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('icon-sound');
  const soundLabel = document.getElementById('label-sound');

  const creativeBtn = document.getElementById('btn-creative');
  const creativeIcon = document.getElementById('icon-creative');
  const creativeLabel = document.getElementById('label-creative');
  const creativeBanner = document.getElementById('creative-banner');
  const exitCreativeBtn = document.getElementById('btn-exit-creative');
  const creativeProjectsList = document.getElementById('creative-projects-list');

  let isNight = false;
  let isCreative = false;

  function renderDayNight() {
    body.classList.toggle('night-mode', isNight);
    body.classList.toggle('day-mode', !isNight);
    dayNightBtn.setAttribute('aria-pressed', String(isNight));
    dayNightIcon.innerHTML = getPixelIcon(isNight ? 'moon' : 'sun');
    dayNightLabel.textContent = isNight ? 'Night' : 'Day';
    onDayNightChange(isNight);
  }

  function renderCreative() {
    body.classList.toggle('creative-mode', isCreative);
    creativeBtn.setAttribute('aria-pressed', String(isCreative));
    creativeIcon.innerHTML = getPixelIcon('creativeStar');
    creativeLabel.textContent = isCreative ? 'Survival' : 'Creative';
    if (creativeBanner) {
      creativeBanner.hidden = !isCreative;
    }
    if (creativeProjectsList) {
      creativeProjectsList.hidden = !isCreative;
    }
    onCreativeChange(isCreative);
  }

  if (dayNightBtn) {
    dayNightBtn.addEventListener('click', () => {
      isNight = !isNight;
      renderDayNight();
      onSound('uiClick');
    });
  }

  if (creativeBtn) {
    creativeBtn.addEventListener('click', () => {
      isCreative = !isCreative;
      renderCreative();
      onSound('uiClick');
    });
  }

  if (exitCreativeBtn) {
    exitCreativeBtn.addEventListener('click', () => {
      isCreative = false;
      renderCreative();
      onSound('uiClick');
    });
  }

  renderDayNight();
  renderCreative();

  return {
    isCreativeMode: () => isCreative,
    isNightMode: () => isNight,
    setCreativeMode(active) {
      isCreative = Boolean(active);
      renderCreative();
    },
    setDayNight(night) {
      isNight = Boolean(night);
      renderDayNight();
    },
  };
}
