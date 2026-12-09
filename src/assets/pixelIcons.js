// =============================================================================
// PIXEL ART & INLINE SVG GENERATOR
// 100% self-contained crisp-edge SVGs (zero external image URLs).
// =============================================================================

function svgWrap(viewBox, body, className = 'pixel-svg', extraAttrs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" shape-rendering="crispEdges" class="${className}" aria-hidden="true" ${extraAttrs}>${body}</svg>`;
}

/**
 * Helper to draw a 16x16 pixel sprite from compact ASCII art rows + palette map.
 */
function matrixToSvg(rows, palette, className = 'pixel-svg', size = 16) {
  let rects = '';
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !palette[ch]) {
        x++;
        continue;
      }
      // Run-length horizontal merge to keep DOM light
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) {
        w++;
      }
      rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${palette[ch]}"/>`;
      x += w;
    }
  }
  return svgWrap(`0 0 ${size} ${size}`, rects, className);
}

// -----------------------------------------------------------------------------
// PICKAXE BUILDER (5 Tiers: Wood, Stone, Iron, Diamond, Netherite)
// -----------------------------------------------------------------------------
const PICKAXE_ROWS = [
  '.....OOOOOOO....',
  '....OLLLLHHHO...',
  '...OLLHDDDDLHO..',
  '..OLHD..OOKLHO..',
  '..OHD..OKSKDHO..',
  '..OO..OKSKO.DHO.',
  '.....OKSKO..DHO.',
  '....OKSKO....DO.',
  '...OKSKO.....OO.',
  '..OKSKO.........',
  '.OKSKO..........',
  '.OSKO...........',
  '.OOO............',
  '................',
  '................',
  '................',
];

const PICKAXE_PALETTES = {
  wood: { O: '#2E1B0B', L: '#BA884E', H: '#9C6F3E', D: '#6E4B26', S: '#7C542B', K: '#4F3216' },
  stone: { O: '#242428', L: '#B5B5BC', H: '#8E8E96', D: '#5E5E66', S: '#7C542B', K: '#4F3216' },
  iron: { O: '#282830', L: '#FFFFFF', H: '#D8D8E0', D: '#9A9AA6', S: '#7C542B', K: '#4F3216' },
  gold: { O: '#4D3200', L: '#FFF9B0', H: '#FCEE4B', D: '#C88D0A', S: '#7C542B', K: '#4F3216' },
  diamond: { O: '#0A3D3B', L: '#B8FFFF', H: '#4AEDD9', D: '#1E8A85', S: '#7C542B', K: '#4F3216' },
  netherite: { O: '#140F14', L: '#7D6A79', H: '#51444E', D: '#30272E', S: '#5A3E2A', K: '#362316' },
  enchanted: { O: '#250D47', L: '#F2CCFF', H: '#9F66FF', D: '#5421A3', S: '#7C542B', K: '#4F3216' },
};

export function getPickaxeSvg(tier = 'diamond', className = 'pixel-svg') {
  const palette = PICKAXE_PALETTES[tier] || PICKAXE_PALETTES.diamond;
  return matrixToSvg(PICKAXE_ROWS, palette, className);
}

export function getPickaxePalette(tier = 'diamond') {
  return PICKAXE_PALETTES[tier] || PICKAXE_PALETTES.diamond;
}

// -----------------------------------------------------------------------------
// INTERACTIVE CHEST SVG (Standard & Ender Chest with animated lid group)
// -----------------------------------------------------------------------------
export function getChestSvg(variant = 'wood') {
  const palettes = {
    wood: {
      trim: '#4A2C11',
      plank: '#A46F38',
      plankDark: '#865728',
      latch: '#D8D8D8',
      glow: '#FFAE34',
    },
    iron: {
      trim: '#4A4E58',
      plank: '#C4CAD0',
      plankDark: '#8E96A0',
      latch: '#FCEE4B',
      glow: '#7CE8FF',
    },
    gold: {
      trim: '#8A5600',
      plank: '#F7C927',
      plankDark: '#D19A08',
      latch: '#4AEDD9',
      glow: '#FFF380',
    },
    diamond: {
      trim: '#1E5257',
      plank: '#3BD3C9',
      plankDark: '#239D99',
      latch: '#FFFFFF',
      glow: '#92FFF5',
    },
    ender: {
      trim: '#0D1318',
      plank: '#1C2E33',
      plankDark: '#122024',
      latch: '#C97BFF',
      glow: '#A84BFF',
    },
  };

  const c = palettes[variant] || palettes.wood;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-svg chest-svg chest-svg--${variant}" aria-hidden="true">
    <!-- Inner glow revealed when lid opens -->
    <rect x="2" y="5" width="12" height="4" fill="${c.glow}" class="chest-inner-glow"/>
    <!-- Chest Base -->
    <rect x="1" y="7" width="14" height="8" fill="${c.trim}"/>
    <rect x="2" y="8" width="12" height="6" fill="${c.plank}"/>
    <rect x="2" y="10" width="12" height="1" fill="${c.plankDark}"/>
    <rect x="2" y="13" width="12" height="1" fill="${c.plankDark}"/>
    <!-- Animated Lid Group -->
    <g class="chest-lid">
      <rect x="1" y="2" width="14" height="5" fill="${c.trim}"/>
      <rect x="2" y="3" width="12" height="3" fill="${c.plank}"/>
      <rect x="2" y="3" width="12" height="1" fill="${c.plankDark}" opacity="0.45"/>
      <!-- Latch -->
      <rect x="7" y="5" width="2" height="3" fill="${c.latch}"/>
      <rect x="7" y="5" width="2" height="1" fill="#FFFFFF" opacity="0.5"/>
    </g>
  </svg>`;
}

// -----------------------------------------------------------------------------
// STEVE-INSPIRED PIXEL DEVELOPER CHARACTER (with articulated pickaxe arm)
// -----------------------------------------------------------------------------
export function getSteveCharacterSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 32" shape-rendering="crispEdges" class="pixel-svg steve-svg" aria-hidden="true">
    <!-- Head -->
    <rect x="7" y="2" width="8" height="8" fill="#C98E6B"/>
    <!-- Hair -->
    <rect x="7" y="2" width="8" height="2" fill="#3B2516"/>
    <rect x="7" y="4" width="1" height="2" fill="#3B2516"/>
    <rect x="14" y="4" width="1" height="2" fill="#3B2516"/>
    <!-- Eyes -->
    <rect x="8" y="6" width="1" height="1" fill="#FFFFFF"/>
    <rect x="9" y="6" width="1" height="1" fill="#3F48CC"/>
    <rect x="12" y="6" width="1" height="1" fill="#3F48CC"/>
    <rect x="13" y="6" width="1" height="1" fill="#FFFFFF"/>
    <!-- Mouth / Smile -->
    <rect x="10" y="8" width="2" height="1" fill="#7C4B33"/>
    <!-- Torso (Cyan Shirt) -->
    <rect x="7" y="10" width="8" height="10" fill="#18A3B7"/>
    <rect x="10" y="10" width="2" height="2" fill="#0F7C8C"/>
    <!-- Left Arm -->
    <rect x="4" y="10" width="3" height="4" fill="#18A3B7"/>
    <rect x="4" y="14" width="3" height="6" fill="#C98E6B"/>
    <!-- Legs (Blue Jeans & Boots) -->
    <rect x="7" y="20" width="4" height="9" fill="#3343A3"/>
    <rect x="11" y="20" width="4" height="9" fill="#2A378A"/>
    <rect x="7" y="29" width="4" height="2" fill="#5A5A5A"/>
    <rect x="11" y="29" width="4" height="2" fill="#464646"/>
    <!-- Right Arm + Pickaxe Group (swings on scroll) -->
    <g class="steve-pickaxe-arm">
      <rect x="15" y="10" width="3" height="4" fill="#18A3B7"/>
      <rect x="15" y="14" width="3" height="5" fill="#C98E6B"/>
      <!-- Held Diamond Pickaxe -->
      <rect x="17" y="11" width="1" height="7" fill="#684522" transform="rotate(28 17 17)"/>
      <rect x="15" y="9" width="6" height="2" fill="#4AEDD9"/>
      <rect x="14" y="10" width="1" height="2" fill="#239D99"/>
      <rect x="21" y="10" width="1" height="2" fill="#239D99"/>
    </g>
  </svg>`;
}

// -----------------------------------------------------------------------------
// TORCH, CRACKED DEEPSLATE, & 9-STAGE BLOCK BREAK OVERLAY
// -----------------------------------------------------------------------------
export function getTorchSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-svg torch-svg" aria-hidden="true">
    <g class="torch-flame">
      <rect x="7" y="1" width="2" height="2" fill="#FFF380"/>
      <rect x="6" y="3" width="4" height="2" fill="#FFAE34"/>
      <rect x="7" y="2" width="2" height="2" fill="#FFEC6E"/>
    </g>
    <rect x="7" y="5" width="2" height="9" fill="#7D5229"/>
    <rect x="7" y="6" width="1" height="8" fill="#9C6B38"/>
    <rect x="7" y="12" width="2" height="2" fill="#4F3216"/>
  </svg>`;
}

// -----------------------------------------------------------------------------
// HERO SCENERY: PIXEL OAK TREE, BLOCKY HILL SILHOUETTE & PIXEL CLOUD
// -----------------------------------------------------------------------------
export function getOakTreeSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 28" shape-rendering="crispEdges" class="pixel-svg oak-tree-svg" aria-hidden="true">
    <!-- Canopy Leaves -->
    <rect x="5" y="1" width="14" height="4" fill="#3B7A28"/>
    <rect x="3" y="4" width="18" height="6" fill="#4E9A36"/>
    <rect x="2" y="7" width="20" height="7" fill="#3F822A"/>
    <rect x="4" y="13" width="16" height="3" fill="#2E631D"/>
    <!-- Leaf Highlights & Depth Pixels -->
    <rect x="6" y="2" width="4" height="2" fill="#63B847"/>
    <rect x="13" y="3" width="3" height="2" fill="#63B847"/>
    <rect x="5" y="6" width="3" height="2" fill="#73C955"/>
    <rect x="14" y="8" width="4" height="2" fill="#63B847"/>
    <rect x="8" y="10" width="3" height="2" fill="#285719"/>
    <rect x="16" y="11" width="3" height="2" fill="#285719"/>
    <!-- Trunk -->
    <rect x="10" y="15" width="4" height="13" fill="#684522"/>
    <rect x="11" y="15" width="1" height="13" fill="#825830"/>
    <rect x="13" y="17" width="1" height="11" fill="#4D3117"/>
    <!-- Root Flair -->
    <rect x="9" y="26" width="1" height="2" fill="#593A1C"/>
    <rect x="14" y="26" width="1" height="2" fill="#4D3117"/>
  </svg>`;
}

export function getBlockyHillSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 36" shape-rendering="crispEdges" class="pixel-svg blocky-hill-svg" preserveAspectRatio="none" aria-hidden="true">
    <!-- Distant Stepped Hill Silhouette -->
    <rect x="16" y="24" width="64" height="12" fill="#477A32"/>
    <rect x="24" y="16" width="48" height="8" fill="#528E3A"/>
    <rect x="32" y="10" width="32" height="6" fill="#5D9E3F"/>
    <rect x="40" y="6" width="16" height="4" fill="#6DB64B"/>
    <!-- Dirt & Shading Steps on Hill -->
    <rect x="16" y="28" width="64" height="8" fill="#6D4D35" opacity="0.55"/>
    <rect x="24" y="22" width="48" height="3" fill="#3D6B2A"/>
    <rect x="32" y="14" width="32" height="2" fill="#487D32"/>
  </svg>`;
}

export function getPixelCloudSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 12" shape-rendering="crispEdges" class="pixel-svg pixel-cloud-svg" aria-hidden="true">
    <rect x="6" y="3" width="16" height="3" fill="#FFFFFF"/>
    <rect x="10" y="1" width="10" height="2" fill="#FFFFFF"/>
    <rect x="2" y="5" width="30" height="4" fill="#FFFFFF"/>
    <rect x="0" y="7" width="36" height="3" fill="#F1F5F9"/>
    <rect x="2" y="10" width="32" height="2" fill="#CBD5E1" opacity="0.85"/>
  </svg>`;
}

/**
 * Generates an infinitely repeating stepped pixel-art transition seam SVG
 * between two adjacent geological strata.
 */
export function getStratumSeamSvg(topColor, midColor, bottomColor, uid = 'seam') {
  const safeId = uid.replace(/[^a-zA-Z0-9_-]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="32" shape-rendering="crispEdges" class="stratum-seam-svg" aria-hidden="true">
    <defs>
      <pattern id="pat-${safeId}" width="128" height="32" patternUnits="userSpaceOnUse">
        <!-- Upper layer fill -->
        <rect width="128" height="32" fill="${topColor}"/>
        <!-- Stepped middle transition blocks (16px pixel columns) -->
        <rect x="0" y="16" width="16" height="16" fill="${midColor}"/>
        <rect x="16" y="8" width="16" height="24" fill="${midColor}"/>
        <rect x="32" y="16" width="16" height="16" fill="${midColor}"/>
        <rect x="48" y="8" width="16" height="24" fill="${midColor}"/>
        <rect x="64" y="16" width="16" height="16" fill="${midColor}"/>
        <rect x="80" y="8" width="16" height="24" fill="${midColor}"/>
        <rect x="96" y="24" width="16" height="8" fill="${midColor}"/>
        <rect x="112" y="16" width="16" height="16" fill="${midColor}"/>
        <!-- Lower layer jagged teeth -->
        <rect x="0" y="24" width="16" height="8" fill="${bottomColor}"/>
        <rect x="16" y="16" width="16" height="16" fill="${bottomColor}"/>
        <rect x="32" y="24" width="16" height="8" fill="${bottomColor}"/>
        <rect x="48" y="16" width="16" height="16" fill="${bottomColor}"/>
        <rect x="64" y="24" width="16" height="8" fill="${bottomColor}"/>
        <rect x="80" y="16" width="16" height="16" fill="${bottomColor}"/>
        <rect x="96" y="24" width="16" height="8" fill="${bottomColor}"/>
        <rect x="112" y="24" width="16" height="8" fill="${bottomColor}"/>
        <!-- Subtle scattered pixel teeth -->
        <rect x="16" y="8" width="8" height="8" fill="${topColor}"/>
        <rect x="56" y="8" width="8" height="8" fill="${topColor}"/>
        <rect x="88" y="8" width="8" height="8" fill="${topColor}"/>
      </pattern>
    </defs>
    <rect width="100%" height="32" fill="url(#pat-${safeId})"/>
  </svg>`;
}

// -----------------------------------------------------------------------------
// SIDE-SHAFT BLOCKS & ANIMATED STEVE SPRITE (Inline SVGs)
// -----------------------------------------------------------------------------
const SHAFT_BLOCK_DEFS = {
  grass: `
    <rect width="16" height="16" fill="#866043"/>
    <rect width="16" height="4" fill="#5D9E3F"/>
    <rect x="0" y="0" width="16" height="2" fill="#7BD654"/>
    <rect x="2" y="4" width="3" height="2" fill="#427A2A"/>
    <rect x="9" y="4" width="4" height="2" fill="#427A2A"/>
    <rect x="3" y="8" width="3" height="2" fill="#5C3F2A"/>
    <rect x="11" y="10" width="3" height="3" fill="#5C3F2A"/>
    <rect x="6" y="12" width="2" height="2" fill="#9E7351"/>
  `,
  dirt: `
    <rect width="16" height="16" fill="#866043"/>
    <rect x="1" y="2" width="4" height="2" fill="#5C3F2A"/>
    <rect x="10" y="3" width="3" height="3" fill="#5C3F2A"/>
    <rect x="4" y="7" width="4" height="2" fill="#9E7351"/>
    <rect x="11" y="10" width="4" height="3" fill="#5C3F2A"/>
    <rect x="2" y="12" width="5" height="2" fill="#6D4B33"/>
  `,
  stone: `
    <rect width="16" height="16" fill="#7D7D7D"/>
    <rect x="0" y="0" width="16" height="1" fill="#949494"/>
    <rect x="2" y="3" width="5" height="2" fill="#686868"/>
    <rect x="10" y="2" width="4" height="3" fill="#909090"/>
    <rect x="4" y="8" width="6" height="2" fill="#5A5A5A"/>
    <rect x="1" y="11" width="4" height="3" fill="#6C6C6C"/>
    <rect x="9" y="12" width="5" height="2" fill="#5A5A5A"/>
  `,
  deepslate: `
    <rect width="16" height="16" fill="#3B3B45"/>
    <rect x="0" y="0" width="16" height="1" fill="#50505E"/>
    <rect x="0" y="7" width="16" height="1" fill="#25252D"/>
    <rect x="7" y="1" width="1" height="6" fill="#25252D"/>
    <rect x="12" y="8" width="1" height="7" fill="#25252D"/>
    <rect x="2" y="3" width="3" height="2" fill="#4AEDD9" opacity="0.55"/>
    <rect x="10" y="10" width="2" height="2" fill="#4AEDD9" opacity="0.5"/>
    <rect x="0" y="15" width="16" height="1" fill="#1E1E24"/>
  `,
  obsidian: `
    <rect width="16" height="16" fill="#181024"/>
    <rect x="0" y="0" width="16" height="1" fill="#2D1D42"/>
    <rect x="2" y="2" width="3" height="3" fill="#3B1E5C"/>
    <rect x="10" y="4" width="3" height="2" fill="#6E2B9E"/>
    <rect x="5" y="8" width="4" height="3" fill="#0E0816"/>
    <rect x="11" y="10" width="3" height="3" fill="#8B2CF5" opacity="0.7"/>
    <rect x="2" y="12" width="3" height="2" fill="#5000FF" opacity="0.55"/>
  `,
  bedrock: `
    <rect width="16" height="16" fill="#1A1A1D"/>
    <rect x="0" y="0" width="16" height="1" fill="#4E4E56"/>
    <rect x="1" y="1" width="4" height="2" fill="#3B3B42"/>
    <rect x="7" y="1" width="3" height="3" fill="#5E5E68"/>
    <rect x="12" y="2" width="3" height="2" fill="#0B0B0E"/>
    <rect x="2" y="4" width="4" height="3" fill="#0D0D10"/>
    <rect x="7" y="5" width="5" height="2" fill="#2E2E34"/>
    <rect x="13" y="5" width="3" height="4" fill="#4A4A52"/>
    <rect x="0" y="8" width="4" height="3" fill="#54545E"/>
    <rect x="5" y="8" width="4" height="4" fill="#0B0B0E"/>
    <rect x="10" y="9" width="3" height="3" fill="#37373F"/>
    <rect x="1" y="12" width="5" height="3" fill="#2C2C32"/>
    <rect x="7" y="13" width="4" height="2" fill="#4F4F58"/>
    <rect x="12" y="12" width="4" height="3" fill="#0A0A0D"/>
    <rect x="0" y="15" width="16" height="1" fill="#070709"/>
  `,
};

export function getShaftBlockSvg(layer = 'stone') {
  const body = SHAFT_BLOCK_DEFS[layer] || SHAFT_BLOCK_DEFS.stone;
  return svgWrap('0 0 16 16', body, `pixel-svg shaft-block-svg shaft-block-svg--${layer}`);
}

export function getSideShaftSteveSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 32" shape-rendering="crispEdges" class="pixel-svg shaft-steve-svg" aria-hidden="true">
    <g class="shaft-steve__body">
      <!-- Head -->
      <rect x="6" y="2" width="9" height="8" fill="#C98E6B"/>
      <rect x="6" y="2" width="9" height="2" fill="#3B2516"/>
      <rect x="6" y="4" width="1" height="2" fill="#3B2516"/>
      <rect x="14" y="4" width="1" height="2" fill="#3B2516"/>
      <!-- Eyes -->
      <rect x="8" y="6" width="1" height="1" fill="#FFFFFF"/>
      <rect x="9" y="6" width="1" height="1" fill="#3F48CC"/>
      <rect x="12" y="6" width="1" height="1" fill="#3F48CC"/>
      <rect x="13" y="6" width="1" height="1" fill="#FFFFFF"/>
      <!-- Mouth -->
      <rect x="10" y="8" width="2" height="1" fill="#7C4B33"/>
      <!-- Torso -->
      <rect x="6" y="10" width="9" height="10" fill="#18A3B7"/>
      <rect x="9" y="10" width="3" height="2" fill="#0F7C8C"/>
      <!-- Back Arm -->
      <g class="shaft-steve__back-arm">
        <rect x="3" y="10" width="3" height="4" fill="#18A3B7"/>
        <rect x="3" y="14" width="3" height="5" fill="#C98E6B"/>
      </g>
      <!-- Legs -->
      <rect x="6" y="20" width="4" height="9" fill="#3343A3"/>
      <rect x="11" y="20" width="4" height="9" fill="#2A378A"/>
      <rect x="6" y="29" width="4" height="3" fill="#5A5A5A"/>
      <rect x="11" y="29" width="4" height="3" fill="#464646"/>
    </g>
    <!-- Articulated Right Arm + Held Tool/Block/Bucket -->
    <g class="shaft-steve__arm">
      <rect x="15" y="10" width="3" height="4" fill="#18A3B7"/>
      <rect x="15" y="14" width="3" height="5" fill="#C98E6B"/>
      <!-- Tiered Pickaxe (Shown on Scroll Down / Idle) -->
      <g class="shaft-steve__held-pickaxe">
        <rect class="shaft-pick-handle" x="17" y="10" width="1" height="8" fill="#684522" transform="rotate(32 17 17)"/>
        <rect class="shaft-pick-head" x="15" y="8" width="7" height="2" fill="#9C6F3E"/>
        <rect class="shaft-pick-head" x="14" y="9" width="1" height="2" fill="#9C6F3E"/>
        <rect class="shaft-pick-head" x="22" y="9" width="1" height="2" fill="#9C6F3E"/>
      </g>
      <!-- Mini Block (Shown on Scroll Up Block-Placing) -->
      <g class="shaft-steve__held-block">
        <rect class="shaft-held-block-body" x="16" y="14" width="6" height="6" fill="#7D7D7D"/>
        <rect class="shaft-held-block-top" x="16" y="14" width="6" height="2" fill="#9A9A9A"/>
        <rect x="16" y="14" width="6" height="6" fill="none" stroke="#111116" stroke-width="0.6"/>
      </g>
      <!-- Water Bucket (Shown during MLG Free-Fall Clutch) -->
      <g class="shaft-steve__held-bucket">
        <rect x="16" y="13" width="6" height="6" fill="#26262E"/>
        <rect x="17" y="14" width="4" height="1" fill="#38BDF8"/>
        <rect x="18" y="14" width="2" height="1" fill="#BAE6FD"/>
        <rect x="17" y="15" width="4" height="3" fill="#D8D8E0"/>
        <rect x="19" y="15" width="2" height="3" fill="#9E9EA8"/>
      </g>
    </g>
  </svg>`;
}

export function getShaftWaterBlockSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-svg shaft-water-svg" aria-hidden="true">
    <rect x="0" y="3" width="16" height="13" fill="#0EA5E9" opacity="0.88"/>
    <rect x="0" y="3" width="16" height="2" fill="#7DD3FC"/>
    <rect x="1" y="4" width="4" height="1" fill="#E0F2FE"/>
    <rect x="9" y="4" width="5" height="1" fill="#E0F2FE"/>
    <rect x="2" y="7" width="4" height="2" fill="#38BDF8"/>
    <rect x="10" y="9" width="4" height="2" fill="#0284C7"/>
    <rect x="4" y="12" width="5" height="2" fill="#38BDF8"/>
  </svg>`;
}

// -----------------------------------------------------------------------------
// MINECART TRACK DIVIDER & CHEST MINECART
// -----------------------------------------------------------------------------
export function getRailTrackSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="28" shape-rendering="crispEdges" class="rail-track-svg" aria-hidden="true">
    <defs>
      <pattern id="pat-rail-track" width="32" height="28" patternUnits="userSpaceOnUse">
        <!-- Gravel / Track Bed Strip -->
        <rect x="0" y="10" width="32" height="18" fill="rgba(22, 22, 28, 0.45)"/>
        <!-- Wooden Rail Ties -->
        <rect x="4" y="11" width="6" height="15" fill="#684522"/>
        <rect x="5" y="12" width="2" height="13" fill="#8A5D30"/>
        <rect x="20" y="11" width="6" height="15" fill="#684522"/>
        <rect x="21" y="12" width="2" height="13" fill="#8A5D30"/>
        <!-- Front & Back Iron Rails -->
        <rect x="0" y="13" width="32" height="3" fill="#52525B"/>
        <rect x="0" y="13" width="32" height="1" fill="#B8B8C4"/>
        <rect x="0" y="20" width="32" height="4" fill="#2A2A32"/>
        <rect x="0" y="20" width="32" height="2" fill="#D8D8E0"/>
        <rect x="0" y="21" width="32" height="1" fill="#FFFFFF" opacity="0.55"/>
        <!-- Rail Spikes -->
        <rect x="6" y="13" width="2" height="2" fill="#18181D"/>
        <rect x="22" y="13" width="2" height="2" fill="#18181D"/>
        <rect x="6" y="21" width="2" height="2" fill="#18181D"/>
        <rect x="22" y="21" width="2" height="2" fill="#18181D"/>
      </pattern>
    </defs>
    <rect width="100%" height="28" fill="url(#pat-rail-track)"/>
  </svg>`;
}

export function getMinecartChestSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" shape-rendering="crispEdges" class="pixel-svg minecart-svg" aria-hidden="true">
    <!-- Chest Inside Cart -->
    <rect x="7" y="1" width="18" height="11" fill="#4A2C11"/>
    <rect x="8" y="2" width="16" height="9" fill="#A46F38"/>
    <rect x="8" y="5" width="16" height="1" fill="#4A2C11"/>
    <rect x="15" y="4" width="2" height="3" fill="#E4E4E7"/>
    <rect x="15" y="4" width="2" height="1" fill="#FFFFFF"/>
    <!-- Iron Minecart Hull -->
    <rect x="2" y="9" width="28" height="10" fill="#23232A"/>
    <rect x="3" y="10" width="26" height="8" fill="#7D7D88"/>
    <rect x="3" y="10" width="26" height="2" fill="#C8C8D2"/>
    <rect x="4" y="12" width="24" height="5" fill="#5A5A64"/>
    <rect x="5" y="13" width="4" height="2" fill="#9E9EA8"/>
    <rect x="23" y="13" width="4" height="2" fill="#9E9EA8"/>
    <!-- Cart Wheels -->
    <rect x="5" y="19" width="5" height="4" fill="#18181D"/>
    <rect x="6" y="20" width="3" height="2" fill="#686874"/>
    <rect x="22" y="19" width="5" height="4" fill="#18181D"/>
    <rect x="23" y="20" width="3" height="2" fill="#686874"/>
  </svg>`;
}

// -----------------------------------------------------------------------------
// FURNACE & SMELTING ARROW (Book & Quill Form Progress)
// -----------------------------------------------------------------------------
export function getFurnaceSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-svg furnace-svg" aria-hidden="true">
    <rect width="16" height="16" fill="#2A2A30"/>
    <rect x="1" y="1" width="14" height="14" fill="#7D7D85"/>
    <rect x="1" y="1" width="14" height="1" fill="#A4A4AE"/>
    <rect x="2" y="3" width="12" height="3" fill="#1A1A20"/>
    <rect x="3" y="4" width="10" height="1" fill="#2E2E36"/>
    <rect x="2" y="7" width="12" height="2" fill="#5A5A62"/>
    <!-- Firebox Opening -->
    <rect x="3" y="9" width="10" height="5" fill="#18181D"/>
    <rect x="4" y="10" width="8" height="3" fill="#27272E"/>
    <!-- Animated Fire (Visible when .is-lit) -->
    <g class="furnace-fire">
      <rect x="4" y="11" width="8" height="3" fill="#EA580C"/>
      <rect x="5" y="10" width="6" height="3" fill="#FFAE34"/>
      <rect x="6" y="11" width="4" height="2" fill="#FFF380"/>
      <rect x="5" y="9" width="2" height="1" fill="#FFAE34"/>
      <rect x="9" y="9" width="2" height="1" fill="#FFF380"/>
    </g>
  </svg>`;
}

export function getSmeltingArrowSvg(isFill = false) {
  const fill = isFill ? '#FFFFFF' : '#52525B';
  const shade = isFill ? '#D4D4D8' : '#37373F';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" shape-rendering="crispEdges" class="pixel-svg smelting-arrow-svg" aria-hidden="true">
    <rect x="1" y="6" width="15" height="4" fill="${fill}"/>
    <rect x="1" y="9" width="15" height="1" fill="${shade}"/>
    <rect x="14" y="2" width="2" height="12" fill="${fill}"/>
    <rect x="16" y="3" width="2" height="10" fill="${fill}"/>
    <rect x="18" y="4" width="2" height="8" fill="${fill}"/>
    <rect x="20" y="6" width="2" height="4" fill="${fill}"/>
    <rect x="22" y="7" width="1" height="2" fill="${fill}"/>
  </svg>`;
}

// -----------------------------------------------------------------------------
// ENDERMAN "DON'T LOOK" SPRITE (#contact Easter Egg)
// -----------------------------------------------------------------------------
export function getEndermanSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 28" shape-rendering="crispEdges" class="pixel-svg enderman-svg" aria-hidden="true">
    <!-- Head -->
    <rect x="4" y="1" width="8" height="7" fill="#0B0B0F"/>
    <rect x="5" y="1" width="6" height="2" fill="#181822"/>
    <!-- Glowing Magenta Eyes -->
    <rect x="4" y="4" width="3" height="1" fill="#D946EF"/>
    <rect x="5" y="4" width="1" height="1" fill="#F8B4FF"/>
    <rect x="9" y="4" width="3" height="1" fill="#D946EF"/>
    <rect x="10" y="4" width="1" height="1" fill="#F8B4FF"/>
    <!-- Slender Torso -->
    <rect x="5" y="8" width="6" height="8" fill="#0D0D12"/>
    <rect x="6" y="9" width="4" height="6" fill="#171720"/>
    <!-- Long Thin Arms -->
    <rect x="2" y="8" width="2" height="13" fill="#0B0B0F"/>
    <rect x="12" y="8" width="2" height="13" fill="#0B0B0F"/>
    <rect x="2" y="10" width="1" height="8" fill="#1A1A24"/>
    <rect x="13" y="10" width="1" height="8" fill="#1A1A24"/>
    <!-- Long Thin Legs -->
    <rect x="5" y="16" width="2" height="12" fill="#0A0A0E"/>
    <rect x="9" y="16" width="2" height="12" fill="#0A0A0E"/>
    <rect x="6" y="17" width="1" height="9" fill="#16161F"/>
    <rect x="10" y="17" width="1" height="9" fill="#16161F"/>
  </svg>`;
}

export function getChickenJockeySvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 1 16 20" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges" class="pixel-svg chicken-jockey-svg" aria-hidden="true">
    <!-- Baby Zombie Rider (Facing Right) -->
    <rect x="5" y="1" width="7" height="6" fill="#4F8F39"/>
    <rect x="5" y="1" width="7" height="2" fill="#346324"/>
    <rect x="6" y="2" width="3" height="1" fill="#64AD4B"/>
    <rect x="9" y="3" width="2" height="1" fill="#12210E"/>
    <rect x="10" y="3" width="1" height="1" fill="#060B04"/>
    <rect x="9" y="5" width="2" height="1" fill="#356625"/>
    <!-- Baby Zombie Torso & Outstretched Arms -->
    <rect x="6" y="7" width="4" height="5" fill="#23909E"/>
    <rect x="6" y="7" width="1" height="5" fill="#196A75"/>
    <rect x="9" y="7" width="5" height="2" fill="#4F8F39"/>
    <rect x="9" y="7" width="2" height="2" fill="#23909E"/>
    <!-- Baby Zombie Legs Astride -->
    <rect x="6" y="12" width="2" height="3" fill="#35378A"/>
    <rect x="8" y="12" width="2" height="2" fill="#28296B"/>
    <!-- White Chicken Mount (Facing Right) -->
    <rect x="11" y="9" width="4" height="5" fill="#F8FAFC"/>
    <rect x="11" y="9" width="2" height="1" fill="#E2E8F0"/>
    <rect x="13" y="10" width="1" height="1" fill="#111827"/>
    <rect x="15" y="11" width="2" height="2" fill="#F59E0B"/>
    <rect x="14" y="13" width="2" height="2" fill="#DC2626"/>
    <!-- Chicken Body & Wing -->
    <rect x="3" y="13" width="10" height="5" fill="#FFFFFF"/>
    <rect x="1" y="12" width="2" height="3" fill="#E2E8F0"/>
    <rect x="5" y="14" width="5" height="3" fill="#CBD5E1"/>
    <rect x="6" y="14" width="3" height="2" fill="#E2E8F0"/>
    <rect x="3" y="17" width="10" height="1" fill="#B8C4D4"/>
    <!-- Chicken Legs & Feet -->
    <rect x="6" y="18" width="1" height="3" fill="#F59E0B"/>
    <rect x="10" y="18" width="1" height="3" fill="#F59E0B"/>
    <rect x="6" y="20" width="3" height="1" fill="#D97706"/>
    <rect x="10" y="20" width="3" height="1" fill="#F59E0B"/>
  </svg>`;
}

export function getCreeperSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 20" shape-rendering="crispEdges" class="pixel-svg creeper-svg" aria-hidden="true">
    <!-- Mottled Green Creeper Head -->
    <rect x="4" y="1" width="8" height="8" fill="#4CA844"/>
    <rect x="4" y="1" width="2" height="2" fill="#69C95A"/>
    <rect x="9" y="1" width="3" height="1" fill="#3C8A35"/>
    <rect x="11" y="2" width="1" height="3" fill="#2E7027"/>
    <rect x="4" y="5" width="2" height="3" fill="#3B8733"/>
    <rect x="10" y="6" width="2" height="2" fill="#69C95A"/>
    <!-- Iconic Dark Creeper Face -->
    <rect x="5" y="3" width="2" height="2" fill="#101A0F"/>
    <rect x="9" y="3" width="2" height="2" fill="#101A0F"/>
    <rect x="7" y="5" width="2" height="2" fill="#101A0F"/>
    <rect x="6" y="6" width="4" height="2" fill="#101A0F"/>
    <rect x="6" y="8" width="1" height="1" fill="#101A0F"/>
    <rect x="9" y="8" width="1" height="1" fill="#101A0F"/>
    <!-- Torso & Peeking Feet -->
    <rect x="5" y="9" width="6" height="8" fill="#41963A"/>
    <rect x="5" y="10" width="2" height="3" fill="#61BF53"/>
    <rect x="8" y="12" width="3" height="3" fill="#2E7027"/>
    <rect x="6" y="15" width="2" height="2" fill="#59B34C"/>
    <rect x="4" y="17" width="3" height="3" fill="#2E7027"/>
    <rect x="9" y="17" width="3" height="3" fill="#2E7027"/>
    <rect x="4" y="19" width="3" height="1" fill="#183D14"/>
    <rect x="9" y="19" width="3" height="1" fill="#183D14"/>
  </svg>`;
}

export function getZombieSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 1 18 27" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges" class="pixel-svg zombie-svg" aria-hidden="true">
    <!-- Zombie Head (Facing Right) -->
    <rect x="4" y="1" width="8" height="8" fill="#4F8C3F"/>
    <rect x="4" y="1" width="8" height="2" fill="#356629"/>
    <rect x="4" y="3" width="2" height="5" fill="#3C732F"/>
    <rect x="6" y="2" width="4" height="1" fill="#67AB54"/>
    <rect x="9" y="4" width="2" height="1" fill="#132210"/>
    <rect x="10" y="6" width="2" height="1" fill="#2F5924"/>
    <!-- Cyan Shirt Torso -->
    <rect x="5" y="9" width="6" height="9" fill="#1F8E9B"/>
    <rect x="5" y="9" width="2" height="9" fill="#166873"/>
    <rect x="7" y="11" width="2" height="3" fill="#29AAB8"/>
    <rect x="6" y="16" width="4" height="2" fill="#18737E"/>
    <!-- Back Outstretched Arm -->
    <rect x="10" y="11" width="6" height="2" fill="#36662B"/>
    <!-- Front Outstretched Arm -->
    <rect x="8" y="9" width="3" height="3" fill="#1B7D88"/>
    <rect x="11" y="9" width="6" height="3" fill="#4F8C3F"/>
    <rect x="11" y="9" width="6" height="1" fill="#67AB54"/>
    <rect x="11" y="11" width="6" height="1" fill="#396E2D"/>
    <!-- Indigo Trousers & Shoes -->
    <rect x="5" y="18" width="3" height="8" fill="#3B3B8F"/>
    <rect x="8" y="18" width="3" height="8" fill="#2A2A6B"/>
    <rect x="5" y="26" width="3" height="2" fill="#22222B"/>
    <rect x="8" y="26" width="3" height="2" fill="#1A1A22"/>
  </svg>`;
}

export function getCrackedDeepslateSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-svg deepslate-egg-svg" aria-hidden="true">
    <rect width="16" height="16" fill="#3B3B45"/>
    <rect x="0" y="0" width="16" height="1" fill="#4F4F5C"/>
    <rect x="0" y="15" width="16" height="1" fill="#25252D"/>
    <rect x="2" y="2" width="5" height="2" fill="#31313A"/>
    <rect x="9" y="5" width="5" height="3" fill="#484855"/>
    <rect x="2" y="10" width="6" height="3" fill="#2E2E37"/>
    <rect x="10" y="11" width="4" height="3" fill="#32323B"/>
    <!-- Subtle Diamond Ore Glimmers -->
    <rect x="3" y="4" width="2" height="1" fill="#4AEDD9"/>
    <rect x="12" y="9" width="2" height="1" fill="#4AEDD9"/>
    <!-- Fracture Lines -->
    <rect x="7" y="1" width="1" height="3" fill="#17171D"/>
    <rect x="8" y="4" width="1" height="3" fill="#17171D"/>
    <rect x="6" y="7" width="3" height="1" fill="#17171D"/>
    <rect x="5" y="8" width="1" height="3" fill="#17171D"/>
    <rect x="9" y="8" width="1" height="4" fill="#17171D"/>
    <rect x="4" y="11" width="1" height="3" fill="#17171D"/>
    <rect x="10" y="12" width="2" height="2" fill="#17171D"/>
  </svg>`;
}

/**
 * Generates an inline SVG crack mask for stages 1..9 (Destroy stage 0..9).
 */
export function getCrackOverlaySvg(stage) {
  const s = Math.max(0, Math.min(9, Math.round(stage)));
  if (s === 0) return '';
  // Progressive crack paths branching from center
  const fragments = [
    '<rect x="7" y="7" width="2" height="2" fill="#101014"/>',
    '<rect x="6" y="6" width="1" height="2" fill="#101014"/><rect x="9" y="8" width="2" height="1" fill="#101014"/>',
    '<rect x="5" y="4" width="1" height="3" fill="#101014"/><rect x="10" y="9" width="1" height="3" fill="#101014"/>',
    '<rect x="8" y="3" width="1" height="4" fill="#101014"/><rect x="3" y="8" width="3" height="1" fill="#101014"/>',
    '<rect x="4" y="2" width="2" height="2" fill="#101014"/><rect x="11" y="5" width="2" height="2" fill="#101014"/>',
    '<rect x="2" y="10" width="2" height="2" fill="#101014"/><rect x="9" y="12" width="2" height="2" fill="#101014"/>',
    '<rect x="1" y="3" width="2" height="3" fill="#101014"/><rect x="13" y="10" width="2" height="3" fill="#101014"/>',
    '<rect x="6" y="1" width="3" height="2" fill="#101014"/><rect x="5" y="13" width="3" height="2" fill="#101014"/><rect x="1" y="6" width="2" height="2" fill="#101014"/>',
    '<rect x="12" y="2" width="3" height="2" fill="#101014"/><rect x="13" y="6" width="2" height="3" fill="#101014"/><rect x="2" y="13" width="3" height="2" fill="#101014"/>',
  ];
  const active = fragments.slice(0, s).join('');
  return svgWrap('0 0 16 16', active, 'pixel-svg crack-stage-svg', 'preserveAspectRatio="none"');
}

// -----------------------------------------------------------------------------
// GENERAL ICON LIBRARY (HUD + Skills + Utility + Social)
// -----------------------------------------------------------------------------
const ICON_MATRICES = {
  compass: {
    palette: { O: '#1E1E24', H: '#ECECF2', M: '#A6A6B4', D: '#24242E', R: '#FF3B30', K: '#9E1410', W: '#FFFFFF' },
    rows: [
      '.....OOOOOO.....',
      '...OOHHHHHHOO...',
      '..OHHMMDDDDMHO..',
      '.OHMDDDDDDDDMHO.',
      '.OHMDDDWWDDDMHO.',
      'OHMDDDDWRWDDDMHO',
      'OHMDDDWRWRDDDMHO',
      'OHMDDDWWKRDDDMHO',
      'OHMDDDDKKDDDDMHO',
      'OHMDDDDDDDDDDMHO',
      '.OHMDDDDDDDDMHO.',
      '.OHMDDDDDDDDMHO.',
      '..OMMDDDDDDMMO..',
      '...OOMMMMMMOO...',
      '.....OOOOOO.....',
      '................',
    ],
  },
  book: {
    palette: { O: '#2E1608', L: '#A8693B', M: '#7C4823', D: '#542E14', P: '#FFF6D6', S: '#D4C49A' },
    rows: [
      '....OOOOOOOO....',
      '..OOLLLLLLLLO...',
      '.OLLPPPPPPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPSSSSPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPSSSSPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPSSSSPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.ODDPPPPPPPPO...',
      '.ODDDDDDDDDDO...',
      '..OOOOOOOOOO....',
      '................',
      '................',
    ],
  },
  enchantedBook: {
    palette: { O: '#260842', L: '#B56BFF', M: '#7A28C4', D: '#4B1282', P: '#F5E8FF', S: '#D4B8F0', R: '#FF3B6B', K: '#A8183B', G: '#FFE055' },
    rows: [
      '....OOOOOOOO....',
      '..OOLLLLLLLLO...',
      '.OLLPPPPPPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPGGPGPPPSO..',
      '.OMMPGGGGPPPSO..',
      '.OMMPGGPGPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPPPPPPPPSO..',
      '.OMMPPPPRPPPSO..',
      '.ODDPPPPRPPPO...',
      '.ODDDDDDRDDDO...',
      '..OOOOOORKOO....',
      '.......ORKO.....',
      '.......O.OO.....',
      '................',
    ],
  },
  quill: {
    palette: { O: '#261409', W: '#FFFFFF', L: '#CBD5E1', D: '#7D8B99', C: '#8E5228', S: '#5C3214', P: '#FFF4CE', I: '#1A1A22' },
    rows: [
      '..........OOOO..',
      '.........OWWLLO.',
      '........OWWLLDO.',
      '.......OWWLLDO..',
      '..OOOOOOWLLDO...',
      '.OCCPPPWWLDO....',
      '.OCPPPPIIDO.....',
      '.OCPPPPIWOO.....',
      '.OCPPPSSPO......',
      '.OCPPPPPPPO.....',
      '.OCPPPPPPPO.....',
      '.OSSPPPPPSO.....',
      '..OOOOOOOO......',
      '................',
      '................',
      '................',
    ],
  },
  craftingTable: {
    palette: { O: '#241508', L: '#CFA066', M: '#A8743E', D: '#6E4720', K: '#3E250E', I: '#B8BCC4' },
    rows: [
      '.OOOOOOOOOOOOOO.',
      '.OLLLLLLLLLLLLD.',
      '.OLMMKKMMKKMMMD.',
      '.OLMMKKMMKKMMMD.',
      '.OKKKKKKKKKKKKD.',
      '.OLMMKKMMKKMMMD.',
      '.OLMMKKMMKKMMMD.',
      '.ODDDDDDDDDDDDD.',
      '.OMMMKMMMMKMMMD.',
      '.OMMMKIIIKMIIID.',
      '.OMMMKMMMMKMMMD.',
      '.OMMMKMMMMKMMMD.',
      '.ODDDKDDDDKDDDD.',
      '.OOOOOOOOOOOOOO.',
      '................',
      '................',
    ],
  },
  enderPearl: {
    palette: { O: '#051C1A', D: '#0D4A43', M: '#1B8276', L: '#3AD4C0', W: '#B8FFF5' },
    rows: [
      '....OOOOOOOO....',
      '..OOMMMMMMMDO...',
      '.OMMLLLLLLMMDO..',
      '.OMLWWLLLLMMDO..',
      'OMMLWWLLLLMMMDO.',
      'OMLLLLMMMMMMMDO.',
      'OMLLLMMMMMMMDDO.',
      'OMLLMMMMMMMDDDO.',
      'OMMMMMMMMMDDDDO.',
      '.OMMMMMMDDDDDO..',
      '.OMDDDDDDDDDDO..',
      '..OODDDDDDDDO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
    ],
  },
  enderEye: {
    palette: { O: '#051C1A', D: '#0D4A43', M: '#239485', L: '#59E8D3', Y: '#B4FF3B', G: '#2E6E10', W: '#FFFFFF' },
    rows: [
      '....OOOOOOOO....',
      '..OOMMMMMMMDO...',
      '.OMLLLLLLLLMMO..',
      '.OMLLGGGGGGMMO..',
      'OMLLGGWYYGGMMDO.',
      'OMLLGGWYYGGMMDO.',
      'OMLLGGYYYYGMMDO.',
      'OMLLGGYYYYGMMDO.',
      'OMMMMGGGGGGMDDO.',
      '.OMMMMMMMMMDDO..',
      '.ODDDDDDDDDDDO..',
      '..OODDDDDDDDO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
    ],
  },
  sun: {
    palette: { Y: '#FFE047', O: '#FFA826', W: '#FFF7AE' },
    rows: [
      '................',
      '.......YY.......',
      '...Y...YY...Y...',
      '....Y.OOOO.Y....',
      '..Y..OOOOOO..Y..',
      '...OOOOOOOOOO...',
      '..OOYYYYYYYYOO..',
      '.YYOYYWWWWYYOYY.',
      '.YYOYYWWWWYYOYY.',
      '..OOYYYYYYYYOO..',
      '...OOOOOOOOOO...',
      '..Y..OOOOOO..Y..',
      '....Y.OOOO.Y....',
      '...Y...YY...Y...',
      '.......YY.......',
      '................',
    ],
  },
  moon: {
    palette: { W: '#E2E8F0', L: '#CBD5E1', D: '#94A3B8' },
    rows: [
      '................',
      '................',
      '...WWWWWWWWWW...',
      '..WWWWWWWWWWWW..',
      '..WWDDWWWWWWWW..',
      '..WWDDWWLLWWWW..',
      '..WWWWWWLLWWWW..',
      '..WWWWWWWWWWWW..',
      '..WWWLLWWWWDDW..',
      '..WWWLLWWWWDDW..',
      '..WWWWWWWWWWWW..',
      '..WWWWDDWWWWWW..',
      '...WWWWWWWWWW...',
      '................',
      '................',
      '................',
    ],
  },
  soundOn: {
    palette: { W: '#FFFFFF', G: '#80FF20', D: '#4B4B4B' },
    rows: [
      '................',
      '................',
      '......WW........',
      '.....WWW...G....',
      '..WWWWWW....G...',
      '..WWWWWW..G..G..',
      '..WWWWWW...G.G..',
      '..WWWWWW...G.G..',
      '..WWWWWW...G.G..',
      '..WWWWWW..G..G..',
      '..WWWWWW....G...',
      '.....WWW...G....',
      '......WW........',
      '................',
      '................',
      '................',
    ],
  },
  soundOff: {
    palette: { W: '#C6C6C6', R: '#FF5555' },
    rows: [
      '................',
      '................',
      '......WW........',
      '.....WWW........',
      '..WWWWWW..R...R.',
      '..WWWWWW...R.R..',
      '..WWWWWW....R...',
      '..WWWWWW...R.R..',
      '..WWWWWW..R...R.',
      '..WWWWWW........',
      '.....WWW........',
      '......WW........',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  creativeStar: {
    palette: { D: '#56C8FF', W: '#FFFFFF', B: '#2B87D3' },
    rows: [
      '................',
      '.......WW.......',
      '......WDDW......',
      '.....WDDDDW.....',
      '..WWWDDDDDDWWW..',
      '.WDDDDWWWWDDDDW.',
      '..BDDDDWWDDDDB..',
      '...BDDDDDDDDB...',
      '....BDDDDDDB....',
      '...BDDDDDDDDB...',
      '..BDDDDBBDDDDB..',
      '.WDDDB....BDDDW.',
      '..WWB......BWW..',
      '................',
      '................',
      '................',
    ],
  },
  diamond: {
    palette: { O: '#0B3F3D', D: '#1A8C87', L: '#4AEDD9', W: '#D8FFFF' },
    rows: [
      '....OOOOOOOO....',
      '..OOLLLLLLLLO...',
      '.OLWWLLLLLLLLDO.',
      'OLWWLLLLLLLLLLDO',
      'OLLWLLLLLLLLLDDO',
      'OLLLLLLLLLLDDDDO',
      '.OLLLLLLLLDDDDO.',
      '..OLLLLLLDDDDO..',
      '...OLLLLDDDDO...',
      '....OLLDDDDO....',
      '.....OLDDDO.....',
      '......ODDO......',
      '.......OO.......',
      '................',
      '................',
      '................',
    ],
  },
  emerald: {
    palette: { O: '#073A18', D: '#169C44', L: '#3EE86C', W: '#C4FFD6' },
    rows: [
      '....OOOOOOOO....',
      '...OLLLLLLLLDO..',
      '..OLWWLLLLLLDDO.',
      '..OLWLLLLLLLDDO.',
      '..OLLLLLLLLLDDO.',
      '..OLLLLLLLLLDDO.',
      '..OLLLLLLLLLDDO.',
      '..OLLLLLLDDDDDO.',
      '..OLLLLDDDDDDDO.',
      '...ODDDDDDDDDO..',
      '....OOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  ironIngot: {
    palette: { O: '#2B2B33', D: '#8C8C96', M: '#D2D2DA', W: '#FFFFFF' },
    rows: [
      '................',
      '................',
      '....OOOOOOOO....',
      '..OOWWWWWWWWO...',
      '.OWWWMMMMMMMDO..',
      '.OWMMMMMMMMMDDO.',
      '.OMMMMMMMMMDDDO.',
      '.OMMMMMMMMDDDDO.',
      '..ODDDDDDDDDDO..',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  goldIngot: {
    palette: { O: '#4D3000', D: '#C88A08', M: '#FCEE4B', W: '#FFF9B0' },
    rows: [
      '................',
      '................',
      '....OOOOOOOO....',
      '..OOWWWWWWWWO...',
      '.OWWWMMMMMMMDO..',
      '.OWMMMMMMMMMDDO.',
      '.OMMMMMMMMMDDDO.',
      '.OMMMMMMMMDDDDO.',
      '..ODDDDDDDDDDO..',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  redstone: {
    palette: { O: '#3B0000', D: '#9E0808', R: '#FF2A2A', W: '#FFA6A6' },
    rows: [
      '................',
      '.....OOOOOO.....',
      '...OORRRRRROO...',
      '..ORWWRRRRRRDO..',
      '.ORRWRRRRRRRDDO.',
      '.ORRRRRRRRRDDDO.',
      '.ORRRRRRRDDDDDO.',
      '..ORRRRRDDDDDO..',
      '...OODDDDDDOO...',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  redstoneTorch: {
    palette: { O: '#221409', W: '#FFF5B8', R: '#FF2A2A', D: '#9E0B0B', S: '#8E5A2B', K: '#593616' },
    rows: [
      '.....OOOOOO.....',
      '....ORRWWWRRO...',
      '....ORRRRRRDO...',
      '....ORRRRRDDO...',
      '.....OODDDOO....',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OSKO......',
      '......OOOO......',
      '................',
      '................',
    ],
  },
  anvil: {
    palette: { O: '#121216', L: '#9898A6', M: '#5A5A66', D: '#34343C' },
    rows: [
      '................',
      '.OOOOOOOOOOOOOO.',
      '.OLLLLLLLLLLLLO.',
      '.OMMMMMMMMMMMDO.',
      '..OOODDDDDDOOO..',
      '.....OMMMDO.....',
      '.....OMMMDO.....',
      '....OOMMMDOO....',
      '...OMMMMMMMDO...',
      '..ODDDDDDDDDDO..',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  diamondSword: {
    palette: { O: '#0A3D3B', D: '#1E8A85', L: '#4AEDD9', W: '#D8FFFF', H: '#7C542B', K: '#4F3216', G: '#26615E' },
    rows: [
      '............OOO.',
      '...........OWWLO',
      '..........OWWLDO',
      '.........OWWLDO.',
      '........OWWLDO..',
      '.......OWWLDO...',
      '..OOO.OWWLDO....',
      '..OGGOOWLDO.....',
      '...OGGGGGO......',
      '...OKHGGGO......',
      '..OKHO.OGO......',
      '.OKHO...........',
      '.OHO............',
      '.OO.............',
      '................',
      '................',
    ],
  },
  ironSword: {
    palette: { O: '#25252C', D: '#868692', L: '#C8C8D2', W: '#FFFFFF', H: '#7C542B', K: '#4F3216', G: '#585862' },
    rows: [
      '............OOO.',
      '...........OWWLO',
      '..........OWWLDO',
      '.........OWWLDO.',
      '........OWWLDO..',
      '.......OWWLDO...',
      '..OOO.OWWLDO....',
      '..OGGOOWLDO.....',
      '...OGGGGGO......',
      '...OKHGGGO......',
      '..OKHO.OGO......',
      '.OKHO...........',
      '.OHO............',
      '.OO.............',
      '................',
      '................',
    ],
  },
  potion: {
    palette: { O: '#1D1824', G: '#EBF6FF', S: '#A6C8E0', C: '#8C5B32', D: '#7C1FA8', P: '#C84BFF', L: '#F2B5FF' },
    rows: [
      '.....OOOOOO.....',
      '.....OCCCCO.....',
      '.....OGGGGO.....',
      '......OGSO......',
      '....OOGGSSO.....',
      '...OGPPPPPPDO...',
      '..OGPLLLPPPPDO..',
      '..OGPLPPPPPPDO..',
      '..OGPPPPPPPPDO..',
      '..OGPPPPDDDDDO..',
      '...ODDDDDDDDO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  slimeBall: {
    palette: { O: '#1B4712', D: '#429426', M: '#72D94E', W: '#D4FFC4' },
    rows: [
      '................',
      '....OOOOOOOO....',
      '..OOMMMMMMMMDO..',
      '.OMWWMMMMMMMDO..',
      '.OMWMMMMMMMMDDO.',
      '.OMMMMMMMMMMDDO.',
      '.OMMMMMMMMMDDDO.',
      '..OMMMMMDDDDDO..',
      '..ODDDDDDDDDDO..',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  map: {
    palette: { O: '#42311A', B: '#D4BC8B', L: '#F7ECD0', G: '#5D9E3F', W: '#4D88FF' },
    rows: [
      '.OOOOOOOOOOOOOO.',
      '.OBBBBBBBBBBBBO.',
      '.OBLLLGGGGLLBBO.',
      '.OBLGGGGGGLLBBO.',
      '.OBLLGGWWWWWBBO.',
      '.OBLLLLWWWWWBBO.',
      '.OBLLLLWWWLLBBO.',
      '.OBLGGGLLLLLBBO.',
      '.OBGGGGLLLLLBBO.',
      '.OBBBBBBBBBBBBO.',
      '.OOOOOOOOOOOOOO.',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  dye: {
    palette: { O: '#1E0B38', L: '#E2B8FF', M: '#9D4EDD', D: '#5A189A' },
    rows: [
      '................',
      '.....OOOOOO.....',
      '...OOLLLLLLOO...',
      '..OLLMMMMMMMDO..',
      '.OLWMMMMMMMMDDO.',
      '.OMMMMMMMMMDDDO.',
      '.OMMMMMMMMDDDDO.',
      '..OMMMMMDDDDDO..',
      '...OODDDDDDOO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  brickBlock: {
    palette: { O: '#36140F', L: '#C96857', M: '#9E4436', D: '#6E2C22', S: '#D4C4B4' },
    rows: [
      '.OOOOOOOOOOOOOO.',
      '.OLLLLSSMMMMMDO.',
      '.OMMMDSSDDDDDDO.',
      '.OSSSSSSSSSSSSO.',
      '.OMMMMDOSSLLLLD.',
      '.ODDDDDOSSMMMMD.',
      '.OSSSSSSSSSSSSO.',
      '.OLLLLSSMMMMMDO.',
      '.OMMMDSSDDDDDDO.',
      '.OSSSSSSSSSSSSO.',
      '.ODDDDDOSSMMMMD.',
      '.OOOOOOOOOOOOOO.',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  barrel: {
    palette: { O: '#2B180A', L: '#B8844A', M: '#8C5C2E', D: '#5C3A1A', I: '#6E6E78', K: '#44444C' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.OLMMLMMLMMLMDO.',
      '.OIIIIIIIIIIIIO.',
      '.OLMMLMMLMMLMDO.',
      '.OLMMLMMLMMLMDO.',
      '.OLMMLMMLMMLMDO.',
      '.OKKKKKKKKKKKKO.',
      '.OMDDMDMMMMDMDO.',
      '.OMDDMDMMMMDMDO.',
      '.OIIIIIIIIIIIIO.',
      '.ODDDDDDDDDDDDO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  netherStar: {
    palette: { O: '#3E2654', W: '#FFFFFF', Y: '#FFF2A6', P: '#DF9EFF' },
    rows: [
      '......OOOO......',
      '.....OPWWPO.....',
      '.....OPWWPO.....',
      '.OOOOOWWWWOOOOO.',
      'OPWWWWYYYYWWWWPO',
      '.OPPPPYYYYPPPPO.',
      '..OOPWWWWWWPOO..',
      '...OOPWWWWPOO...',
      '..OPWPOOOPWPO...',
      '..OPWO...OWPO...',
      '..OOO.....OOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  crystal: {
    palette: { O: '#22006B', D: '#5000FF', M: '#A84BFF', W: '#F2CCFF' },
    rows: [
      '......OOOO......',
      '.....OOMMOO.....',
      '....OMWWWWMO....',
      '...OMWWMMMMDO...',
      '...OMMMMMMDDO...',
      '...OMMMMMDDDO...',
      '....OMMMDDDO....',
      '.....OMMDDO.....',
      '......ODDO......',
      '.......OO.......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
};

export function getPixelIcon(name, className = 'pixel-svg') {
  switch (name) {
    case 'woodPickaxe':
      return getPickaxeSvg('wood', className);
    case 'stonePickaxe':
      return getPickaxeSvg('stone', className);
    case 'ironPickaxe':
      return getPickaxeSvg('iron', className);
    case 'goldPickaxe':
      return getPickaxeSvg('gold', className);
    case 'diamondPickaxe':
    case 'pickaxe':
    case 'gitPickaxe':
      return getPickaxeSvg('diamond', className);
    case 'netheritePickaxe':
      return getPickaxeSvg('netherite', className);
    case 'enchantedPickaxe':
      return getPickaxeSvg('enchanted', className);
    case 'chest':
      return getChestSvg('wood');
    case 'enderChest':
      return getChestSvg('ender');
    case 'torch':
      return getTorchSvg();
    default: {
      const def = ICON_MATRICES[name];
      if (!def) {
        return getPickaxeSvg('diamond', className);
      }
      return matrixToSvg(def.rows, def.palette, className);
    }
  }
}
