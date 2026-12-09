// =============================================================================
// PROJECT CHESTS, FEATURED ENDER CHEST, LOOT MODAL / BOTTOM SHEET & EASTER EGG
// =============================================================================

import { portfolioData } from '../data/portfolioData.js';
import { getChestSvg, getCrackedDeepslateSvg } from '../assets/pixelIcons.js';

export function initChests(callbacks = {}) {
  const {
    onSound = () => {},
    onChestOpen = () => {},
    onEasterEggTrigger = () => {},
  } = callbacks;

  const featuredSlot = document.getElementById('featured-project-slot');
  const gridSlot = document.getElementById('projects-grid');
  const creativeList = document.getElementById('creative-projects-list');

  const modalEl = document.getElementById('project-modal');
  const modalDialog = document.getElementById('loot-modal-dialog');
  const closeBtn = document.getElementById('btn-close-modal');
  const modalChestIcon = document.getElementById('modal-chest-icon');
  const modalBadge = document.getElementById('modal-project-badge');
  const modalTitle = document.getElementById('modal-project-title');
  const modalSubtitle = document.getElementById('modal-project-subtitle');
  const modalSummary = document.getElementById('modal-project-summary');
  const modalHighlights = document.getElementById('modal-project-highlights');
  const modalStack = document.getElementById('modal-project-stack');
  const modalActions = document.getElementById('modal-project-actions');

  const eggBlockBtn = document.getElementById('easter-egg-block');
  const eggSprite = document.getElementById('easter-egg-sprite');
  const eggReveal = document.getElementById('easter-egg-reveal');
  const eggTitle = document.getElementById('easter-egg-title');
  const eggFact = document.getElementById('easter-egg-fact');
  const eggResumeLink = document.getElementById('easter-egg-resume-link');

  let lastTriggerEl = null;

  function openProjectModal(project, triggerEl) {
    if (!modalEl) return;
    lastTriggerEl = triggerEl || null;

    if (triggerEl) {
      triggerEl.classList.add('is-chest-open');
    }

    onSound('chestCreak');
    onChestOpen(triggerEl, project);

    modalChestIcon.innerHTML = getChestSvg(project.chestType);
    modalBadge.textContent = project.badge;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    project.techStack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'stack-pill';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalActions.innerHTML = '';

    if (project.demoUrl) {
      const demoLink = document.createElement('a');
      demoLink.href = project.demoUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.className = 'pixel-btn pixel-btn--primary';
      demoLink.textContent = 'Live Demo';
      modalActions.appendChild(demoLink);
    } else {
      const demoPending = document.createElement('button');
      demoPending.type = 'button';
      demoPending.className = 'pixel-btn pixel-btn--disabled';
      demoPending.setAttribute('aria-disabled', 'true');
      demoPending.title = 'Live demo URL can be added in src/data/portfolioData.js';
      demoPending.textContent = 'Live Demo: Local Build';
      modalActions.appendChild(demoPending);
    }

    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'pixel-btn pixel-btn--primary';
    repoLink.textContent = 'GitHub Repo';
    modalActions.appendChild(repoLink);

    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalDialog) {
      modalDialog.style.transform = '';
    }
    closeBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (modalDialog) {
      modalDialog.style.transform = '';
    }
    if (lastTriggerEl) {
      lastTriggerEl.classList.remove('is-chest-open');
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function renderFeaturedAndGrid() {
    const featured =
      portfolioData.projects.find((p) => p.featured) || portfolioData.projects[0];
    const gridProjects = portfolioData.projects.filter((p) => p.id !== featured.id);

    if (featuredSlot && featured) {
      const card = document.createElement('article');
      card.className = 'ender-banner-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open featured project ${featured.title}`);

      const stackHtml = featured.techStack
        .map((t) => `<span class="stack-pill">${t}</span>`)
        .join('');

      card.innerHTML = `
        <div class="ender-banner-card__chest">${getChestSvg('ender')}</div>
        <div class="ender-banner-card__body">
          <span class="ender-banner-card__eyebrow">FEATURED ENDER CHEST • ${featured.badge}</span>
          <h3 class="ender-banner-card__title">${featured.title}</h3>
          <p class="ender-banner-card__subtitle">${featured.subtitle}</p>
          <p class="ender-banner-card__summary">${featured.summary}</p>
          <div class="stack-pills">${stackHtml}</div>
        </div>
        <div class="ender-banner-card__cta">
          <span class="pixel-btn pixel-btn--primary">Open Ender Chest</span>
        </div>
      `;

      const handleOpen = () => openProjectModal(featured, card);
      card.addEventListener('click', handleOpen);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      });

      featuredSlot.innerHTML = '';
      featuredSlot.appendChild(card);
    }

    if (gridSlot) {
      gridSlot.innerHTML = '';
      gridProjects.forEach((project) => {
        const pedestal = document.createElement('button');
        pedestal.type = 'button';
        pedestal.className = 'chest-pedestal';
        pedestal.setAttribute('aria-label', `Open ${project.title} project chest`);

        const pills = project.techStack
          .slice(0, 3)
          .map((t) => `<span class="stack-pill">${t}</span>`)
          .join('');

        pedestal.innerHTML = `
          <span class="chest-pedestal__chest">${getChestSvg(project.chestType)}</span>
          <div class="wooden-sign">
            <span class="wooden-sign__badge">${project.badge}</span>
            <h3 class="wooden-sign__title">${project.title}</h3>
            <p class="wooden-sign__sub">${project.subtitle}</p>
          </div>
          <div class="stack-pills" style="justify-content:center;margin-bottom:10px;">${pills}</div>
          <span class="chest-pedestal__cta">[ Click to Open Chest ]</span>
        `;

        pedestal.addEventListener('click', () => openProjectModal(project, pedestal));
        gridSlot.appendChild(pedestal);
      });
    }

    // Creative Mode expanded readable project list
    if (creativeList) {
      creativeList.innerHTML = '';
      portfolioData.projects.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'creative-project-card';
        const highlights = project.highlights.map((h) => `<li>${h}</li>`).join('');
        const stack = project.techStack.join(' • ');
        card.innerHTML = `
          <div>
            <span class="milestone-item__badge">${project.badge}</span>
            <h3>${project.title} — ${project.subtitle}</h3>
          </div>
          <p style="margin:0;font-size:0.86rem;color:#475569;"><strong>Tech Stack:</strong> ${stack}</p>
          <ul>${highlights}</ul>
          <div class="creative-project-card__links">
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="pixel-btn pixel-btn--sm pixel-btn--primary">GitHub Repo</a>
            ${
              project.demoUrl
                ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="pixel-btn pixel-btn--sm">Live Demo</a>`
                : ''
            }
          </div>
        `;
        creativeList.appendChild(card);
      });
    }
  }

  function bindModalEvents() {
    if (!modalEl) return;

    closeBtn?.addEventListener('click', closeProjectModal);
    modalEl.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeProjectModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalEl.hidden) {
        closeProjectModal();
      }
    });

    // Mobile swipe-down to dismiss bottom sheet
    if (modalDialog) {
      let startY = 0;
      let deltaY = 0;
      let isDragging = false;

      modalDialog.addEventListener(
        'touchstart',
        (e) => {
          if (window.innerWidth > 768) return;
          if (modalDialog.scrollTop > 4) return;
          startY = e.touches[0].clientY;
          deltaY = 0;
          isDragging = true;
        },
        { passive: true }
      );

      modalDialog.addEventListener(
        'touchmove',
        (e) => {
          if (!isDragging) return;
          const currentY = e.touches[0].clientY;
          deltaY = Math.max(0, currentY - startY);
          if (deltaY > 0) {
            modalDialog.style.transform = `translateY(${deltaY}px)`;
          }
        },
        { passive: true }
      );

      modalDialog.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        if (deltaY > 95) {
          closeProjectModal();
        } else {
          modalDialog.style.transform = '';
        }
      });
    }
  }

  function initEasterEggBlock() {
    if (!eggBlockBtn || !eggSprite || !eggReveal) return;
    eggSprite.innerHTML = getCrackedDeepslateSvg();
    eggTitle.textContent = portfolioData.easterEgg.title;
    eggFact.textContent = portfolioData.easterEgg.funFact;
    eggResumeLink.href = portfolioData.easterEgg.resumeUrl;
    eggResumeLink.textContent = portfolioData.easterEgg.ctaLabel;

    let unlocked = false;
    eggBlockBtn.addEventListener('click', () => {
      unlocked = !unlocked;
      eggReveal.hidden = !unlocked;
      eggBlockBtn.setAttribute('aria-expanded', String(unlocked));
      if (unlocked) {
        onEasterEggTrigger(eggBlockBtn);
      }
    });
  }

  renderFeaturedAndGrid();
  bindModalEvents();
  initEasterEggBlock();
}
