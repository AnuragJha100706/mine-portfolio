// =============================================================================
// INTERACTIVE SKILL INVENTORY: 9-Column Grid, Durability Tiers & Tooltips
// =============================================================================

import { portfolioData } from '../data/portfolioData.js';
import { getPixelIcon } from '../assets/pixelIcons.js';

const TREASURE_OR_SINGLE_MAX = new Set([
  'Mending',
  'Silk Touch',
  'Infinity',
  'Channeling',
  'Flame',
]);

const MAX_CAPSTONE_ENCHANTS = new Set([
  'Protection IV',
  'Sweeping Edge III',
  'Fortune III',
  'Depth Strider III',
]);

function getEnchantmentMeta(enchantment = '') {
  const isLevelFive = /\bV$/.test(enchantment);
  if (isLevelFive || TREASURE_OR_SINGLE_MAX.has(enchantment) || MAX_CAPSTONE_ENCHANTS.has(enchantment)) {
    return { tier: 'max', color: '#55FF55', pct: 100, glint: true };
  }
  if (/\bII$/.test(enchantment) || enchantment === 'Efficiency III') {
    return { tier: 'low', color: '#FFAA00', pct: 54, glint: false };
  }
  return { tier: 'mid', color: '#A8FF55', pct: 78, glint: false };
}

function formatCategoryText(skill) {
  if (skill.resumeGroup && skill.resumeGroup !== skill.category) {
    return `Category: ${skill.category} (${skill.resumeGroup})`;
  }
  return `Category: ${skill.category}`;
}

export function initInventory(callbacks = {}) {
  const { onSound = () => {}, onFilterChange = () => {} } = callbacks;

  const filterBar = document.getElementById('crafting-filter-bar');
  const gridEl = document.getElementById('inventory-grid');
  const countEl = document.getElementById('inventory-count');
  const tooltipEl = document.getElementById('inventory-tooltip');
  const tooltipName = document.getElementById('tooltip-name');
  const tooltipEnchant = document.getElementById('tooltip-enchant');
  const tooltipCategory = document.getElementById('tooltip-category');
  const tooltipSummary = document.getElementById('tooltip-summary');

  const mobileIcon = document.getElementById('mobile-skill-icon');
  const mobileName = document.getElementById('mobile-skill-name');
  const mobileEnchant = document.getElementById('mobile-skill-enchant');
  const mobileCategory = document.getElementById('mobile-skill-category');
  const mobileDesc = document.getElementById('mobile-skill-desc');

  if (!filterBar || !gridEl) return;

  let activeCategory = 'all';
  let selectedSkillName = portfolioData.skills[0]?.name || null;
  let lastColumnCount = 0;

  const desktopPointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  function getColumnCount() {
    if (window.innerWidth >= 900) return 9;
    if (window.innerWidth >= 560) return 6;
    return 4;
  }

  function renderSelectedInfo(skill) {
    if (!skill) return;
    selectedSkillName = skill.name;
    const meta = getEnchantmentMeta(skill.enchantment);
    mobileIcon.innerHTML = getPixelIcon(skill.icon);
    mobileName.textContent = skill.name;
    mobileEnchant.textContent = skill.enchantment;
    mobileEnchant.classList.toggle('is-max-tier', meta.glint);
    if (mobileCategory) {
      mobileCategory.textContent = formatCategoryText(skill);
    }
    mobileDesc.textContent = skill.summary;
  }

  function showTooltip(skill, clientX, clientY) {
    if (!tooltipEl || !desktopPointerQuery.matches) return;
    const meta = getEnchantmentMeta(skill.enchantment);
    tooltipName.textContent = skill.name;
    tooltipEnchant.textContent = skill.enchantment;
    tooltipEnchant.classList.toggle('is-max-tier', meta.glint);
    tooltipCategory.textContent = formatCategoryText(skill);
    tooltipSummary.textContent = skill.summary;
    tooltipEl.hidden = false;
    positionTooltip(clientX, clientY);
  }

  function positionTooltip(clientX, clientY) {
    if (!tooltipEl || tooltipEl.hidden) return;
    const offset = 16;
    const rect = tooltipEl.getBoundingClientRect();
    let x = clientX + offset;
    let y = clientY + offset;

    if (x + rect.width > window.innerWidth - 12) {
      x = Math.max(12, clientX - rect.width - offset);
    }
    if (y + rect.height > window.innerHeight - 12) {
      y = Math.max(12, clientY - rect.height - offset);
    }

    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function hideTooltip() {
    if (tooltipEl) {
      tooltipEl.hidden = true;
    }
  }

  function renderFilterTabs() {
    filterBar.innerHTML = '';
    portfolioData.skillCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-tab${activeCategory === cat.id ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(activeCategory === cat.id));
      btn.innerHTML = `
        <span class="filter-tab__icon">${getPixelIcon(cat.icon)}</span>
        <span>${cat.label}</span>
      `;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        onSound('uiClick');
        renderFilterTabs();
        renderSlots();
        onFilterChange();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderSlots() {
    const filtered =
      activeCategory === 'all'
        ? portfolioData.skills
        : portfolioData.skills.filter((s) => s.category === activeCategory);

    if (countEl) {
      countEl.textContent = `${filtered.length} / ${portfolioData.skills.length} Slots`;
    }

    gridEl.innerHTML = '';

    if (!filtered.some((s) => s.name === selectedSkillName) && filtered[0]) {
      renderSelectedInfo(filtered[0]);
    }

    filtered.forEach((skill) => {
      const meta = getEnchantmentMeta(skill.enchantment);
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = `inventory-slot${skill.name === selectedSkillName ? ' is-selected' : ''}${meta.glint ? ' has-enchant-glint' : ''}`;
      slotBtn.setAttribute('role', 'listitem');
      slotBtn.setAttribute('aria-label', `${skill.name}, ${skill.enchantment}`);
      slotBtn.innerHTML = `
        <span class="inventory-slot__icon">${getPixelIcon(skill.icon)}</span>
        <span class="inventory-slot__label">${skill.slotLabel || skill.name}</span>
        <span class="inventory-slot__durability" aria-hidden="true">
          <span class="inventory-slot__durability-fill" style="width:${meta.pct}%;background:${meta.color};"></span>
        </span>
      `;

      slotBtn.addEventListener('click', () => {
        onSound('uiClick');
        renderSelectedInfo(skill);
        gridEl.querySelectorAll('.inventory-slot').forEach((el) => el.classList.remove('is-selected'));
        slotBtn.classList.add('is-selected');
      });

      slotBtn.addEventListener('focus', () => {
        renderSelectedInfo(skill);
      });

      slotBtn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') {
          showTooltip(skill, e.clientX, e.clientY);
        }
      });

      slotBtn.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse') {
          positionTooltip(e.clientX, e.clientY);
        }
      });

      slotBtn.addEventListener('pointerleave', hideTooltip);

      gridEl.appendChild(slotBtn);
    });

    // Pad remaining cells on the final row to form a complete rectangular Minecraft grid
    lastColumnCount = getColumnCount();
    const totalCells = Math.max(
      lastColumnCount,
      Math.ceil(filtered.length / lastColumnCount) * lastColumnCount
    );
    const padCount = totalCells - filtered.length;

    for (let i = 0; i < padCount; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'inventory-slot inventory-slot--empty';
      emptyCell.setAttribute('aria-hidden', 'true');
      gridEl.appendChild(emptyCell);
    }
  }

  window.addEventListener(
    'resize',
    () => {
      const cols = getColumnCount();
      if (cols !== lastColumnCount) {
        renderSlots();
      }
    },
    { passive: true }
  );

  renderFilterTabs();
  renderSlots();
  if (portfolioData.skills[0]) {
    renderSelectedInfo(portfolioData.skills[0]);
  }
}
