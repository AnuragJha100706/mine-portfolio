# Minecraft-Themed Developer Portfolio

An interactive, single-page developer portfolio for **Anurag Kumar** built with **Vite**, **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and **GSAP (ScrollTrigger)** using self-contained inline `crispEdges` pixel SVGs and synthesized Web Audio 8-bit sound effects.

## Highlights

- **Vertical Excavation Stratigraphy:** Smooth scroll-scrubbed transition from Sky & Surface (`#home`) through Dirt & Cobblestone (`#about`), Iron & Gold Caves (`#skills`), Diamond & Deepslate (`#projects`), to Portal & Bedrock (`#contact`).
- **Interactive HUD & Controls:** Sticky 5-slot Hotbar (`1–5` shortcuts), scroll-linked XP bar, Day/Night toggle (plus OptiFine dynamic torchlight & Night-Mode Zombie), Web Audio SFX toggle (muted by default), Creative Mode high-contrast recruiter view, Side-Shaft Steve with MLG Water Bucket Clutch, and a hidden `/` command bar.
- **Self-Contained Assets:** All icons, blocks, mobs, pickaxes, chests, furnace, and torches use inline SVG pixel grids (`shape-rendering="crispEdges"`).
- **Netlify Forms Ready:** The Book & Quill `#contact-form` includes `name="contact"`, `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, and a local `mailto:` fallback.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
