(() => {
  'use strict';

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Greater Austin ZIP code coverage across Zuda's 11 service areas
  const ZIPS = {
    '78748': ['South Austin (Zuda HQ)', 'austin-remodeling.html', true],
    '78745': ['South Austin', 'austin-remodeling.html', false],
    '78749': ['Southwest Austin', 'austin-remodeling.html', false],
    '78704': ['South Congress / Zilker', 'austin-remodeling.html', false],
    '78701': ['Downtown Austin', 'austin-remodeling.html', false],
    '78702': ['East Austin', 'austin-remodeling.html', false],
    '78703': ['Tarrytown / Clarksville', 'austin-remodeling.html', false],
    '78705': ['Central Austin', 'austin-remodeling.html', false],
    '78721': ['East Austin', 'austin-remodeling.html', false],
    '78722': ['Cherrywood / Mueller', 'austin-remodeling.html', false],
    '78723': ['Mueller / Windsor Park', 'austin-remodeling.html', false],
    '78727': ['North Austin', 'austin-remodeling.html', false],
    '78729': ['Northwest Austin', 'austin-remodeling.html', false],
    '78730': ['West Austin / River Place', 'austin-remodeling.html', false],
    '78731': ['Northwest Hills', 'austin-remodeling.html', false],
    '78732': ['Steiner Ranch / Austin', 'austin-remodeling.html', false],
    '78735': ['Barton Creek / Oak Hill', 'austin-remodeling.html', false],
    '78736': ['Oak Hill', 'austin-remodeling.html', false],
    '78737': ['Southwest Austin / Rim Rock', 'austin-remodeling.html', false],
    '78739': ['Circle C Ranch', 'austin-remodeling.html', false],
    '78744': ['Southeast Austin', 'austin-remodeling.html', false],
    '78746': ['Westlake / Rollingwood', 'austin-remodeling.html', false],
    '78750': ['Jollyville / Austin', 'austin-remodeling.html', false],
    '78751': ['Hyde Park', 'austin-remodeling.html', false],
    '78756': ['Rosedale / Brentwood', 'austin-remodeling.html', false],
    '78757': ['Allandale / Crestview', 'austin-remodeling.html', false],
    '78758': ['North Burnet / Domain', 'austin-remodeling.html', false],
    '78759': ['Arboretum / Great Hills', 'austin-remodeling.html', false],
    '78734': ['Lakeway', 'lakeway-remodeling.html', false],
    '78738': ['Lakeway / Bee Cave', 'lakeway-remodeling.html', false],
    '78666': ['San Marcos', 'san-marcos-remodeling.html', false],
    '78640': ['Kyle', 'kyle-remodeling.html', false],
    '78610': ['Buda', 'buda-remodeling.html', false],
    '78620': ['Dripping Springs', 'dripping-springs-remodeling.html', false],
    '78676': ['Wimberley', 'wimberley-remodeling.html', false],
    '78664': ['Round Rock', 'round-rock-remodeling.html', false],
    '78665': ['Round Rock', 'round-rock-remodeling.html', false],
    '78681': ['Round Rock', 'round-rock-remodeling.html', false],
    '78613': ['Cedar Park', 'cedar-park-remodeling.html', false],
    '78641': ['Cedar Park / Leander', 'cedar-park-remodeling.html', false],
    '78660': ['Pflugerville', 'pflugerville-remodeling.html', false],
    '78626': ['Georgetown', 'georgetown-remodeling.html', false],
    '78628': ['Georgetown', 'georgetown-remodeling.html', false],
    '78633': ['Georgetown / Sun City', 'georgetown-remodeling.html', false]
  };

  function zipMessage(z) {
    const clean = (z || '').replace(/\D/g, '');
    if (clean.length !== 5) return null;
    const hit = ZIPS[clean];
    if (hit) {
      const [name, href, isHQ] = hit;
      return {
        ok: true,
        text: isHQ
          ? `Yes! ${clean} is our South Austin home base (9901 Brodie Ln). Same-week consultations available.`
          : `Yes, we serve ${name} (${clean}) with full design, permitting, and remodeling.`,
        href,
        name
      };
    }
    if (clean.startsWith('787') || clean.startsWith('786')) {
      return {
        ok: true,
        text: `${clean} is in our Greater Austin / Hill Country corridor. Call (737) 278-8474 or request a quote to confirm scheduling.`,
        href: 'areas.html',
        name: 'Greater Austin'
      };
    }
    return {
      ok: false,
      text: `We primarily serve Austin & Central Texas (Travis, Hays & Williamson counties). Call (737) 278-8474 if your project is nearby.`,
      href: 'areas.html',
      name: ''
    };
  }

  // Custom architectural isometric cutaway home remodel SVG scene
  let sceneSeq = 0;
  function sceneHTML(opts = {}) {
    const uid = `zscn${++sceneSeq}`;
    const night = opts.night ? ' night' : '';

    // 2.13:1 architectural isometric projection (x: back-left→front-right, y: back-right→front-left, z: up)
    const OX = 376, OY = 204, SX = 22.5, SY = 10.6;
    const p = (x, y, z = 0) => [
      Math.round((OX + (x - y) * SX) * 10) / 10,
      Math.round((OY + (x + y) * SY - z) * 10) / 10
    ];
    const pts = list => list.map(([x, y, z]) => p(x, y, z).join(',')).join(' ');
    const box = (x1, y1, z1, x2, y2, z2, topC, leftC, rightC, stroke = 'none', sw = 0.8) => `
      <polygon points="${pts([[x1,y2,z1],[x2,y2,z1],[x2,y2,z2],[x1,y2,z2]])}" fill="${leftC}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
      <polygon points="${pts([[x2,y1,z1],[x2,y2,z1],[x2,y2,z2],[x2,y1,z2]])}" fill="${rightC}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
      <polygon points="${pts([[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2]])}" fill="${topC}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

    // Isometric wide-plank oak floor lines across main room (x:0..7.5, y:0..6.2)
    const planksMain = [];
    for (let y = 0.7; y < 6.2; y += 0.78) {
      const a = p(0, y, 0.2), b = p(7.5, y, 0.2);
      planksMain.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }
    const plankSeams = [[1.8,0,0.78],[4.2,0.78,1.56],[2.6,1.56,2.34],[5.4,1.56,2.34],[1.2,2.34,3.12],[4.6,3.12,3.9],[2.9,3.9,4.68],[6.0,3.9,4.68],[2.1,4.68,5.46],[4.8,5.46,6.2]];
    plankSeams.forEach(([sx, y1, y2]) => {
      const a = p(sx, y1, 0.2), b = p(sx, y2, 0.2);
      planksMain.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" opacity="0.55"/>`);
    });

    // Shaker cabinet lines along back-right wall (y:0..1.3, x:0.2..6.8)
    const cabDoors = [];
    for (let x = 0.3; x < 6.6; x += 1.05) {
      // Base drawer/door panels on y=1.22 front face
      cabDoors.push(`<polygon points="${pts([[x+0.08,1.22,5],[x+0.97,1.22,5],[x+0.97,1.22,25],[x+0.08,1.22,25]])}" fill="#232830" stroke="#3c4450" stroke-width="0.9"/>`);
      cabDoors.push(`<polygon points="${pts([[x+0.08,1.22,27],[x+0.97,1.22,27],[x+0.97,1.22,33],[x+0.08,1.22,33]])}" fill="#262c35" stroke="#3c4450" stroke-width="0.9"/>`);
      // Brushed brass pull
      const [hx1, hy1] = p(x + 0.42, 1.24, 30);
      const [hx2, hy2] = p(x + 0.64, 1.24, 30);
      cabDoors.push(`<line x1="${hx1}" y1="${hy1}" x2="${hx2}" y2="${hy2}" stroke="#fbd607" stroke-width="2" stroke-linecap="round"/>`);
    }

    // Herringbone backsplash subtle lines
    const tileLines = [];
    for (let x = 0.35; x < 6.7; x += 0.55) {
      const a = p(x, 0.04, 36), b = p(x, 0.04, 57);
      tileLines.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }
    for (let z = 42; z <= 52; z += 5.5) {
      const a = p(0.15, 0.04, z), b = p(6.8, 0.04, z);
      tileLines.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }

    // Fluted island front slats
    const islandFlutes = [];
    for (let x = 2.05; x < 5.3; x += 0.24) {
      const a = p(x, 4.34, 2), b = p(x, 4.34, 32);
      islandFlutes.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }

    // Three modern bar stools cleanly aligned in front of island overhang
    const stool = cx => {
      const leg = (dx, dy) => {
        const a = p(cx + dx, 4.65 + dy, 0), b = p(cx + dx * 0.72, 4.65 + dy * 0.72, 22);
        return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1c2026" stroke-width="2.2" stroke-linecap="round"/>`;
      };
      return `
        <g>
          ${leg(-0.22,-0.16)}${leg(0.22,-0.16)}${leg(-0.22,0.16)}${leg(0.22,0.16)}
          ${box(cx-0.28, 4.44, 22, cx+0.28, 4.86, 25.5, '#c6935c', '#9b6e3f', '#825930', '#4f351a', 0.6)}
          <polygon points="${pts([[cx-0.28,4.82,25.5],[cx+0.28,4.82,25.5],[cx+0.28,4.90,32],[cx-0.28,4.90,32]])}" fill="#a97845" stroke="#4f351a" stroke-width="0.6"/>
        </g>`;
    };

    // Marble bath floor grid
    const bathTiles = [];
    for (let x = -4.0; x < 0; x += 1.0) {
      const a = p(x, 0, 0.2), b = p(x, 5.4, 0.2);
      bathTiles.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }
    for (let y = 1.1; y < 5.4; y += 1.1) {
      const a = p(-4.8, y, 0.2), b = p(0, y, 0.2);
      bathTiles.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }

    // Addition floor planks
    const addPlanks = [];
    for (let y = 0.7; y < 4.9; y += 0.78) {
      const a = p(7.5, y, 0.2), b = p(12.2, y, 0.2);
      addPlanks.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }

    // Callout anchor coordinates
    const [lblBathX, lblBathY] = p(-2.6, 5.9, -12);
    const [lblKitX, lblKitY] = p(3.8, 6.75, -14);
    const [lblAddX, lblAddY] = p(10.0, 5.4, -12);

    // Light fixture positions
    const [pen1x, pen1y] = p(2.8, 3.85, 73);
    const [pen2x, pen2y] = p(4.5, 3.85, 73);
    const [pen1tx, pen1ty] = p(2.8, 3.85, 102);
    const [pen2tx, pen2ty] = p(4.5, 3.85, 102);
    const [rec1x, rec1y] = p(1.6, 2.2, 92);
    const [rec2x, rec2y] = p(5.6, 2.2, 92);
    const [mirX, mirY] = p(-1.1, 0.3, 49);
    const [lampX, lampY] = p(11.3, 0.9, 55);
    const [lampBx, lampBy] = p(11.3, 0.9, 0);

    return `
<svg class="scn${night}" viewBox="0 0 800 500" role="img" aria-label="Interactive isometric cutaway of an Austin home remodel">
  <defs>
    <linearGradient id="${uid}-bgDay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3efe5"/>
      <stop offset="100%" stop-color="#e7e0d0"/>
    </linearGradient>
    <linearGradient id="${uid}-bgNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141a24"/>
      <stop offset="100%" stop-color="#1d2635"/>
    </linearGradient>
    <linearGradient id="${uid}-skyDay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87bddf"/>
      <stop offset="100%" stop-color="#dcedf8"/>
    </linearGradient>
    <linearGradient id="${uid}-skyNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1526"/>
      <stop offset="100%" stop-color="#22324f"/>
    </linearGradient>
    <linearGradient id="${uid}-oak" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d7b17e"/>
      <stop offset="55%" stop-color="#c39760"/>
      <stop offset="100%" stop-color="#aa7d48"/>
    </linearGradient>
    <linearGradient id="${uid}-quartz" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="#f6f4ef"/>
      <stop offset="100%" stop-color="#eae5da"/>
    </linearGradient>
    <linearGradient id="${uid}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a8d1e2" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#5c8ea3" stop-opacity="0.22"/>
    </linearGradient>
    <radialGradient id="${uid}-warmGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffd95a" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#f5b82e" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#f5b82e" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}-cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe169" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#ffd447" stop-opacity="0"/>
    </linearGradient>
    <pattern id="${uid}-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#8b826f" opacity="0.22"/>
    </pattern>
    <filter id="${uid}-sh" x="-15%" y="-15%" width="130%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#14181f" flood-opacity="0.22"/>
    </filter>
    <filter id="${uid}-soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>

  <!-- Studio Architectural Drafting Canvas -->
  <rect width="800" height="500" fill="url(#${uid}-bgDay)" class="dy"/>
  <rect width="800" height="500" fill="url(#${uid}-bgNight)" class="nt"/>
  <rect width="800" height="500" fill="url(#${uid}-grid)"/>

  <!-- Blueprint dashed footprints (visible behind optional wings when toggled off) -->
  <g fill="none" stroke-dasharray="5 4" stroke-width="1.4" opacity="0.62">
    <polygon points="${pts([[-4.8,0,0],[0,0,0],[0,5.4,0],[-4.8,5.4,0]])}" stroke="#6c7580"/>
    <polygon points="${pts([[7.5,0,0],[12.2,0,0],[12.2,4.9,0],[7.5,4.9,0]])}" stroke="#6c7580"/>
  </g>

  <!-- ============ OPTIONAL WING 1: PRIMARY BATH SUITE (BACK-LEFT, BEHIND SHARED WALL) ============ -->
  <g class="pc" data-k="bath">
    <polygon points="${pts([[-4.8,0,-18],[0,0,-18],[0,5.4,-18],[-4.8,5.4,-18]])}" fill="#0f141c" opacity="0.18" filter="url(#${uid}-sh)"/>
    ${box(-4.8, 0, -18, 0, 5.4, 0, '#e8eef2', '#b9c3cb', '#9aa6b0')}
    <polygon points="${pts([[-4.8,0,0.2],[0,0,0.2],[0,5.4,0.2],[-4.8,5.4,0.2]])}" fill="#dfe7ec"/>
    <g stroke="#9db0bc" stroke-width="0.8" opacity="0.55">${bathTiles.join('')}</g>

    <!-- Bath outer back walls -->
    ${box(-5.05, -0.28, 0, 0, 0, 86, '#ebe5d8', '#e5ecf0', '#c7d2d9')}
    ${box(-5.05, 0, 0, -4.8, 5.4, 86, '#ebe5d8', '#c6d1d8', '#dae3e8')}

    <!-- Marble-look Walk-in Shower Zone (far left corner) -->
    <polygon points="${pts([[-4.78,0.03,0.3],[-2.5,0.03,0.3],[-2.5,0.03,82],[-4.78,0.03,82]])}" fill="#5c7e8c"/>
    <polygon points="${pts([[-4.78,0.03,0.3],[-4.78,2.6,0.3],[-4.78,2.6,82],[-4.78,0.03,82]])}" fill="#486775"/>
    <!-- Hex mosaic shower pan -->
    <polygon points="${pts([[-4.78,0.03,0.6],[-2.5,0.03,0.6],[-2.5,2.6,0.6],[-4.78,2.6,0.6]])}" fill="#84a3af" stroke="#f7f4ec" stroke-width="1.4"/>
    <!-- Glowing recessed shower niche -->
    <polygon points="${pts([[-4.74,0.75,38],[-4.74,1.95,38],[-4.74,1.95,50],[-4.74,0.75,50]])}" fill="#d8ecf2" stroke="#fbd607" stroke-width="1.2"/>
    <!-- Brushed gold rain shower arm & head -->
    <polyline points="${pts([[-3.9,0.08,72],[-3.9,0.78,72],[-3.9,0.78,66]])}" fill="none" stroke="#d4a72c" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="${p(-3.9,0.78,65)[0]}" cy="${p(-3.9,0.78,65)[1]}" rx="9" ry="3.5" fill="#d4a72c"/>
    <!-- Frameless sliding glass panel -->
    <polygon points="${pts([[-2.5,0.03,1],[-2.5,2.65,1],[-2.5,2.65,78],[-2.5,0.03,78]])}" fill="url(#${uid}-glass)" stroke="#1f2329" stroke-width="1.6"/>
    <line x1="${p(-2.5,0.03,78)[0]}" y1="${p(-2.5,0.03,78)[1]}" x2="${p(-2.5,2.65,78)[0]}" y2="${p(-2.5,2.65,78)[1]}" stroke="#1f2329" stroke-width="2.6"/>

    <!-- Floating White-Oak Vanity & Backlit LED Mirror -->
    <polygon points="${pts([[-2.0,0.08,35],[-0.28,0.08,35],[-0.28,0.08,65],[-2.0,0.08,65]])}" fill="#b7d2e3" stroke="#7de3ff" stroke-width="2.6"/>
    <circle cx="${mirX}" cy="${mirY}" r="22" fill="#7de3ff" opacity="0.28" filter="url(#${uid}-soft)" class="nt"/>
    ${box(-2.05, 0.08, 12, -0.25, 1.0, 29, '#f7f4ec', '#9e7246', '#7e5834', '#583b1f', 0.6)}
    ${box(-2.1, 0.05, 29, -0.2, 1.05, 32, '#ffffff', '#e4dfd4', '#d4cec2')}
    <!-- Dual sinks -->
    <ellipse cx="${p(-1.55,0.55,32.3)[0]}" cy="${p(-1.55,0.55,32.3)[1]}" rx="7" ry="3.2" fill="#dce5ea"/>
    <ellipse cx="${p(-0.75,0.55,32.3)[0]}" cy="${p(-0.75,0.55,32.3)[1]}" rx="7" ry="3.2" fill="#dce5ea"/>

    <!-- Crisp room callout tag -->
    <rect x="${lblBathX - 46}" y="${lblBathY - 12}" width="92" height="22" rx="11" fill="#1f2329"/>
    <text x="${lblBathX}" y="${lblBathY + 3}" text-anchor="middle" fill="#fbd607" font-family="Montserrat,sans-serif" font-size="9" font-weight="800" letter-spacing="0.7">BATH SUITE</text>
  </g>

  <!-- Ambient ground shadow beneath main house -->
  <polygon points="${pts([[0,0,-20],[7.5,0,-20],[7.5,6.2,-20],[0,6.2,-20]])}" fill="#0f141c" opacity="0.22" filter="url(#${uid}-sh)"/>

  <!-- ============ MAIN HOUSE FOUNDATION & BASE FLOOR ============ -->
  ${box(0, 0, -18, 7.5, 6.2, 0, '#d8d0c0', '#b7ae9c', '#9d9482')}

  <!-- Flooring Upgrade Layer (Wide-plank White Oak) -->
  <g class="pc" data-k="flooring">
    <polygon points="${pts([[0,0,0.2],[7.5,0,0.2],[7.5,6.2,0.2],[0,6.2,0.2]])}" fill="url(#${uid}-oak)"/>
    <g stroke="#7a562d" stroke-width="0.9" opacity="0.38">${planksMain.join('')}</g>
  </g>

  <!-- Subtle CAD island footprint when island is toggled off -->
  <polygon points="${pts([[1.8,2.9,0.25],[5.5,2.9,0.25],[5.5,4.35,0.25],[1.8,4.35,0.25]])}" fill="none" stroke="#8a640b" stroke-dasharray="4 4" stroke-width="1.2" opacity="0.45"/>

  <!-- ============ MAIN BACK WALLS ============ -->
  <!-- Left partition wall (between kitchen & bath wing) -->
  ${box(-0.28, 0, 0, 0, 6.2, 92, '#ebe5d8', '#dbd3c3', '#f2ede3')}
  <!-- Rear kitchen wall -->
  ${box(-0.28, -0.28, 0, 7.5, 0, 92, '#ebe5d8', '#f5f1e7', '#cbc2b1')}

  <!-- Ghost labels placed cleanly OUTSIDE walls and auto-hidden when their wing is active -->
  <g font-family="Montserrat,sans-serif" font-size="9.5" font-weight="700" letter-spacing="0.7" pointer-events="none">
    <text class="ghost" data-k="bath" x="${p(-4.95, 2.6, 0)[0] - 8}" y="${p(-4.95, 2.6, 0)[1] + 4}" text-anchor="end" fill="#6c7580" opacity="0.88">+ BATH SUITE</text>
    <text class="ghost" data-k="addition" x="${p(9.9, 2.6, 0)[0] + 18}" y="${p(9.9, 2.6, 0)[1] + 2}" text-anchor="middle" fill="#6c7580" opacity="0.88">+ ADDITION WING</text>
  </g>

  <!-- Accent Wall Painting & Trim Layer -->
  <g class="pc" data-k="painting">
    <!-- Rich architectural charcoal-sage wall finish on left partition + top header band -->
    <polygon points="${pts([[0,0.02,0.2],[0,6.18,0.2],[0,6.18,88],[0,0.02,88]])}" fill="#2c3a3e"/>
    <polygon points="${pts([[0.02,0.02,56],[7.46,0.02,56],[7.46,0.02,88],[0.02,0.02,88]])}" fill="#35454a"/>
    <!-- Crisp ivory baseboards & crown trim -->
    <polygon points="${pts([[0,0.02,0.2],[0,6.18,0.2],[0,6.18,5],[0,0.02,5]])}" fill="#f7f4ec"/>
    <polygon points="${pts([[0.02,0.02,88],[7.46,0.02,88],[7.46,0.02,91.5],[0.02,0.02,91.5]])}" fill="#f7f4ec"/>
    <!-- Framed Austin Hill Country artwork on left wall -->
    <polygon points="${pts([[0.06,2.2,40],[0.06,3.9,40],[0.06,3.9,66],[0.06,2.2,66]])}" fill="#f7f4ec" stroke="#d4a72c" stroke-width="2.2"/>
    <polygon points="${pts([[0.08,2.45,45],[0.08,3.65,45],[0.08,3.65,61],[0.08,2.45,61]])}" fill="#dfe7de"/>
    <polygon points="${pts([[0.09,2.48,45],[0.09,2.95,54],[0.09,3.35,49],[0.09,3.62,55],[0.09,3.62,45]])}" fill="#5c765a"/>
    <circle cx="${p(0.09, 2.78, 56)[0]}" cy="${p(0.09, 2.78, 56)[1]}" r="3" fill="#d4a72c"/>
  </g>

  <!-- Large Black-Steel Picture Window on left back wall -->
  <g>
    <polygon points="${pts([[0.05,4.35,28],[0.05,5.85,28],[0.05,5.85,78],[0.05,4.35,78]])}" fill="url(#${uid}-skyDay)" class="dy"/>
    <polygon points="${pts([[0.05,4.35,28],[0.05,5.85,28],[0.05,5.85,78],[0.05,4.35,78]])}" fill="url(#${uid}-skyNight)" class="nt"/>
    <polygon points="${pts([[0.06,4.35,28],[0.06,5.85,28],[0.06,5.85,42],[0.06,4.9,47],[0.06,4.35,40]])}" fill="#6e8c67" class="dy"/>
    <polygon points="${pts([[0.06,4.35,28],[0.06,5.85,28],[0.06,5.85,42],[0.06,4.9,47],[0.06,4.35,40]])}" fill="#182230" class="nt"/>
    <circle cx="${p(0.07, 4.75, 68)[0]}" cy="${p(0.07, 4.75, 68)[1]}" r="4.5" fill="#fde68a" class="nt"/>
    <polygon points="${pts([[0.05,4.35,28],[0.05,5.85,28],[0.05,5.85,78],[0.05,4.35,78]])}" fill="none" stroke="#1b1f25" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="${p(0.05,5.1,28)[0]}" y1="${p(0.05,5.1,28)[1]}" x2="${p(0.05,5.1,78)[0]}" y2="${p(0.05,5.1,78)[1]}" stroke="#1b1f25" stroke-width="1.8"/>
    <line x1="${p(0.05,4.35,54)[0]}" y1="${p(0.05,4.35,54)[1]}" x2="${p(0.05,5.85,54)[0]}" y2="${p(0.05,5.85,54)[1]}" stroke="#1b1f25" stroke-width="1.8"/>
  </g>

  <!-- Right-side sliding opening leading to Home Addition -->
  <g>
    <polygon points="${pts([[7.48,1.2,0.5],[7.48,4.0,0.5],[7.48,4.0,76],[7.48,1.2,76]])}" fill="none" stroke="#1c2026" stroke-width="2.6"/>
  </g>

  <!-- ============ OPTIONAL WING 2: SUNLIT HOME ADDITION (RIGHT) ============ -->
  <g class="pc" data-k="addition">
    <polygon points="${pts([[7.5,0,-18],[12.2,0,-18],[12.2,4.9,-18],[7.5,4.9,-18]])}" fill="#0f141c" opacity="0.18" filter="url(#${uid}-sh)"/>
    ${box(7.5, 0, -18, 12.2, 4.9, 0, '#d8d0c0', '#b7ae9c', '#9d9482')}
    <polygon points="${pts([[7.5,0,0.2],[12.2,0,0.2],[12.2,4.9,0.2],[7.5,4.9,0.2]])}" fill="#e6dcc9"/>
    <g stroke="#9b7b52" stroke-width="0.8" opacity="0.32">${addPlanks.join('')}</g>

    <!-- Back sunlit wall & black-steel clerestory windows -->
    ${box(7.5, -0.28, 0, 12.2, 0, 86, '#ebe5d8', '#f6f2e9', '#cbc2b1')}
    <polygon points="${pts([[8.1,0.03,26],[11.5,0.03,26],[11.5,0.03,72],[8.1,0.03,72]])}" fill="url(#${uid}-skyDay)" class="dy"/>
    <polygon points="${pts([[8.1,0.03,26],[11.5,0.03,26],[11.5,0.03,72],[8.1,0.03,72]])}" fill="url(#${uid}-skyNight)" class="nt"/>
    <polygon points="${pts([[8.1,0.03,26],[11.5,0.03,26],[11.5,0.03,72],[8.1,0.03,72]])}" fill="none" stroke="#1f2329" stroke-width="2.6"/>
    <line x1="${p(9.8,0.03,26)[0]}" y1="${p(9.8,0.03,26)[1]}" x2="${p(9.8,0.03,72)[0]}" y2="${p(9.8,0.03,72)[1]}" stroke="#1f2329" stroke-width="1.8"/>

    <!-- Warm cedar ceiling beams (open architectural cutaway) -->
    <line x1="${p(8.4,0,86)[0]}" y1="${p(8.4,0,86)[1]}" x2="${p(8.4,4.8,86)[0]}" y2="${p(8.4,4.8,86)[1]}" stroke="#a97845" stroke-width="4" opacity="0.72"/>
    <line x1="${p(10.0,0,86)[0]}" y1="${p(10.0,0,86)[1]}" x2="${p(10.0,4.8,86)[0]}" y2="${p(10.0,4.8,86)[1]}" stroke="#a97845" stroke-width="4" opacity="0.72"/>
    <line x1="${p(11.6,0,86)[0]}" y1="${p(11.6,0,86)[1]}" x2="${p(11.6,4.8,86)[0]}" y2="${p(11.6,4.8,86)[1]}" stroke="#a97845" stroke-width="4" opacity="0.72"/>

    <!-- Cozy woven area rug -->
    <polygon points="${pts([[8.2,1.6,0.35],[11.3,1.6,0.35],[11.3,4.3,0.35],[8.2,4.3,0.35]])}" fill="#ddd5c4" stroke="#c3b8a2" stroke-width="1"/>
    <!-- Modern bouclé lounge sofa + terracotta pillow -->
    ${box(8.35, 1.35, 4, 10.65, 2.35, 17, '#f4efe6', '#d8d0c1', '#c7beae', '#a99f8e', 0.6)}
    ${box(8.35, 1.25, 17, 10.65, 1.62, 31, '#f7f3eb', '#dfd8ca', '#ccc4b5', '#a99f8e', 0.6)}
    ${box(8.55, 1.68, 17, 9.05, 2.02, 26, '#c2714f', '#a65c3e', '#8f4d32')}
    <!-- Walnut coffee table -->
    ${box(8.95, 2.95, 8, 10.3, 3.85, 11.5, '#9d6d3f', '#78512c', '#634121')}
    <!-- Minimalist brass arc floor lamp -->
    <polyline points="${lampBx},${lampBy} ${lampBx},${lampY-14} ${lampX-14},${lampY-6}" fill="none" stroke="#d4a72c" stroke-width="2.2"/>
    <ellipse cx="${lampX-14}" cy="${lampY-4}" rx="7" ry="4" fill="#1f2329" stroke="#d4a72c" stroke-width="1.2"/>
    <circle cx="${lampX-14}" cy="${lampY+10}" r="22" fill="url(#${uid}-warmGlow)" class="nt"/>
    <!-- Potted fiddle-leaf fig plant -->
    <g transform="translate(${p(11.4,3.8,0)[0]},${p(11.4,3.8,0)[1]})">
      <ellipse cx="0" cy="-2" rx="10" ry="5" fill="#c7b8a0" stroke="#998b73" stroke-width="1"/>
      <rect x="-8" y="-18" width="16" height="16" rx="4" fill="#e6dfd2" stroke="#998b73" stroke-width="1"/>
      <g class="sway">
        <line x1="0" y1="-16" x2="0" y2="-40" stroke="#5b4630" stroke-width="2"/>
        <ellipse cx="-8" cy="-32" rx="8" ry="4.5" transform="rotate(-24 -8 -32)" fill="#4d7548"/>
        <ellipse cx="9" cy="-35" rx="8.5" ry="4.5" transform="rotate(20 9 -35)" fill="#5d8857"/>
        <ellipse cx="-4" cy="-45" rx="7" ry="4" transform="rotate(-12 -4 -45)" fill="#6b9663"/>
        <ellipse cx="6" cy="-48" rx="6.5" ry="3.8" transform="rotate(14 6 -48)" fill="#4d7548"/>
      </g>
    </g>

    <!-- Addition label -->
    <rect x="${lblAddX - 48}" y="${lblAddY - 12}" width="96" height="22" rx="11" fill="#1f2329"/>
    <text x="${lblAddX}" y="${lblAddY + 3}" text-anchor="middle" fill="#fbd607" font-family="Montserrat,sans-serif" font-size="9" font-weight="800" letter-spacing="0.7">SUNROOM ADD.</text>
  </g>

  <!-- ============ CUSTOM KITCHEN CABINETRY & APPLIANCES ============ -->
  <g class="pc" data-k="cabinets">
    <!-- Herringbone / vertical stack tile backsplash -->
    <polygon points="${pts([[0.05,0.03,33],[6.85,0.03,33],[6.85,0.03,58],[0.05,0.03,58]])}" fill="#f0ece3" stroke="#cfc6b5" stroke-width="1"/>
    <g stroke="#d4cbb8" stroke-width="0.9">${tileLines.join('')}</g>

    <!-- Lower shaker base cabinets -->
    ${box(0.2, 0.05, 0.3, 6.85, 1.22, 33, '#ffffff', '#1f2329', '#16191e')}
    ${cabDoors.join('')}
    <!-- Quartz perimeter countertop -->
    ${box(0.15, 0.03, 33, 6.9, 1.3, 35.8, `url(#${uid}-quartz)`, '#ded8cc', '#c8c1b3', '#b8b0a0', 0.6)}

    <!-- Pro stainless gas range & sculptural black/brass hood -->
    ${box(2.7, 0.05, 0.4, 4.35, 1.3, 34, '#e0e3e7', '#2a2f36', '#1e2228', '#525b66', 0.8)}
    <polygon points="${pts([[2.85,1.31,7],[4.2,1.31,7],[4.2,1.31,24],[2.85,1.31,24]])}" fill="#0f1318" stroke="#646e7a" stroke-width="1"/>
    <!-- Gas burners -->
    <ellipse cx="${p(3.15,0.55,34.4)[0]}" cy="${p(3.15,0.55,34.4)[1]}" rx="4" ry="2" fill="#181c21"/>
    <ellipse cx="${p(3.85,0.55,34.4)[0]}" cy="${p(3.85,0.55,34.4)[1]}" rx="4" ry="2" fill="#181c21"/>
    <!-- Brass pot filler -->
    <polyline points="${pts([[3.52,0.08,45],[3.52,0.45,45],[3.52,0.45,41]])}" fill="none" stroke="#d4a72c" stroke-width="2"/>
    <!-- Sculptural chimney range hood -->
    <polygon points="${pts([[2.62,0.06,59],[4.42,0.06,59],[4.42,1.18,59],[2.62,1.18,59]])}" fill="#1f2329"/>
    <polygon points="${pts([[2.62,1.18,59],[4.42,1.18,59],[4.05,0.85,80],[2.99,0.85,80]])}" fill="#2b313a"/>
    <polygon points="${pts([[2.62,1.18,59],[4.42,1.18,59],[4.42,1.18,62.5],[2.62,1.18,62.5]])}" fill="#d4a72c"/>
    ${box(2.98, 0.06, 78, 4.06, 0.85, 92, '#343b45', '#1f2329', '#16191e')}

    <!-- Crisp white shaker upper cabinets -->
    ${box(0.2, 0.05, 58, 2.35, 0.88, 88, '#f7f4ec', '#f3efe6', '#d8d0c0', '#b8b09e', 0.9)}
    ${box(4.65, 0.05, 58, 6.8, 0.88, 88, '#f7f4ec', '#f3efe6', '#d8d0c0', '#b8b09e', 0.9)}
    <!-- Tall built-in pantry / refrigerator tower on far right -->
    ${box(6.1, 0.05, 0.3, 7.35, 1.38, 86, '#ece6d9', '#dfe3e6', '#b8c0c6', '#8d969e', 0.8)}
  </g>

  <!-- ============ KITCHEN WATERFALL ISLAND & STOOLS ============ -->
  <g class="pc" data-k="kitchen">
    <!-- Fluted charcoal island base -->
    ${box(1.85, 2.95, 0.3, 5.45, 4.3, 33, '#252a32', '#1f2329', '#14171c')}
    <g stroke="#39414c" stroke-width="1">${islandFlutes.join('')}</g>
    <!-- Thick Calacatta quartz waterfall countertop -->
    ${box(1.75, 2.85, 33, 5.55, 4.42, 36.2, `url(#${uid}-quartz)`, '#ebe6dc', '#d4cec2', '#b8b0a0', 0.7)}
    <polygon points="${pts([[5.45,2.85,0.3],[5.55,2.85,0.3],[5.55,4.42,0.3],[5.45,4.42,0.3]])}" fill="#e6e1d6"/>
    <polygon points="${pts([[5.55,2.85,0.3],[5.55,4.42,0.3],[5.55,4.42,36.2],[5.55,2.85,36.2]])}" fill="#d6d0c4" stroke="#b8b0a0" stroke-width="0.6"/>
    <!-- Subtle marble veining on island top -->
    <path d="M ${p(2.1,3.3,36.3).join(' ')} Q ${p(3.1,3.6,36.3).join(' ')} ${p(4.2,3.1,36.3).join(' ')} T ${p(5.2,3.8,36.3).join(' ')}" fill="none" stroke="#c9c3b8" stroke-width="1.2" opacity="0.7"/>
    <!-- Integrated sink & brass gooseneck faucet -->
    <polygon points="${pts([[2.4,3.2,36.3],[3.15,3.2,36.3],[3.15,3.75,36.3],[2.4,3.75,36.3]])}" fill="#c9d2d8" stroke="#9ea8b0" stroke-width="0.8"/>
    <path d="M ${p(2.78,3.18,36.3).join(' ')} L ${p(2.78,3.18,46).join(' ')} Q ${p(2.78,3.4,50).join(' ')} ${p(2.78,3.48,44).join(' ')}" fill="none" stroke="#d4a72c" stroke-width="2.1" stroke-linecap="round"/>
    <!-- Ceramic centerpiece bowl + greenery -->
    <ellipse cx="${p(4.45,3.55,36.5)[0]}" cy="${p(4.45,3.55,36.5)[1]}" rx="13" ry="5.5" fill="#e5dccb" stroke="#b9b09c" stroke-width="0.9"/>
    <path d="M ${p(4.45,3.55,37)[0]-5} ${p(4.45,3.55,37)[1]-2} Q ${p(4.45,3.55,37)[0]} ${p(4.45,3.55,37)[1]-16} ${p(4.45,3.55,37)[0]+6} ${p(4.45,3.55,37)[1]-2}" fill="#4d7548" class="sway"/>
    <!-- 3 aligned bar stools -->
    ${stool(2.55)}${stool(3.65)}${stool(4.75)}
    <!-- Twin brass & matte-black dome pendants -->
    <line x1="${pen1tx}" y1="${pen1ty}" x2="${pen1x}" y2="${pen1y}" stroke="#1f2329" stroke-width="1.6"/>
    <path d="M ${pen1x-13} ${pen1y+7} Q ${pen1x} ${pen1y-10} ${pen1x+13} ${pen1y+7} Z" fill="#1f2329" stroke="#d4a72c" stroke-width="1.6"/>
    <ellipse cx="${pen1x}" cy="${pen1y+7}" rx="12" ry="3.5" fill="#ffe17d"/>
    <line x1="${pen2tx}" y1="${pen2ty}" x2="${pen2x}" y2="${pen2y}" stroke="#1f2329" stroke-width="1.6"/>
    <path d="M ${pen2x-13} ${pen2y+7} Q ${pen2x} ${pen2y-10} ${pen2x+13} ${pen2y+7} Z" fill="#1f2329" stroke="#d4a72c" stroke-width="1.6"/>
    <ellipse cx="${pen2x}" cy="${pen2y+7}" rx="12" ry="3.5" fill="#ffe17d"/>

    <!-- Kitchen callout label -->
    <rect x="${lblKitX - 54}" y="${lblKitY - 12}" width="108" height="22" rx="11" fill="#1f2329"/>
    <text x="${lblKitX}" y="${lblKitY + 3}" text-anchor="middle" fill="#fbd607" font-family="Montserrat,sans-serif" font-size="9" font-weight="800" letter-spacing="0.7">KITCHEN &amp; ISLAND</text>
  </g>

  <!-- ============ RECESSED & EVENING ACCENT LIGHTING LAYER ============ -->
  <g class="pc" data-k="lighting">
    <!-- Subtle floating recessed ceiling beam dots -->
    <circle cx="${rec1x}" cy="${rec1y}" r="4.5" fill="#ffe37a" stroke="#d4a72c" stroke-width="1"/>
    <circle cx="${rec2x}" cy="${rec2y}" r="4.5" fill="#ffe37a" stroke="#d4a72c" stroke-width="1"/>
    <!-- Warm under-cabinet LED glow strip -->
    <line x1="${p(0.25,0.2,57.5)[0]}" y1="${p(0.25,0.2,57.5)[1]}" x2="${p(2.3,0.2,57.5)[0]}" y2="${p(2.3,0.2,57.5)[1]}" stroke="#ffe37a" stroke-width="3" stroke-linecap="round" class="glow-pulse"/>
    <line x1="${p(4.7,0.2,57.5)[0]}" y1="${p(4.7,0.2,57.5)[1]}" x2="${p(6.75,0.2,57.5)[0]}" y2="${p(6.75,0.2,57.5)[1]}" stroke="#ffe37a" stroke-width="3" stroke-linecap="round" class="glow-pulse"/>
    <!-- Pendant light cones (soft in daylight, radiant in evening) -->
    <polygon points="${pen1x-10},${pen1y+8} ${pen1x+10},${pen1y+8} ${pen1x+44},${pen1y+78} ${pen1x-44},${pen1y+78}" fill="url(#${uid}-cone)" class="glow-pulse"/>
    <polygon points="${pen2x-10},${pen2y+8} ${pen2x+10},${pen2y+8} ${pen2x+44},${pen2y+78} ${pen2x-44},${pen2y+78}" fill="url(#${uid}-cone)" class="glow-pulse"/>
    <ellipse cx="${p(3.65,3.6,36.5)[0]}" cy="${p(3.65,3.6,36.5)[1]}" rx="86" ry="26" fill="url(#${uid}-warmGlow)" class="nt"/>
  </g>

  <!-- Subtle architectural legend footer inside SVG -->
  <g font-family="Montserrat,sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.2">
    <text x="26" y="476" fill="#6f6a5f" class="dy">ZUDA DESIGN-BUILD CUTAWAY  •  AUSTIN OPEN-CONCEPT PLAN</text>
    <text x="26" y="476" fill="#b8c0cc" class="nt">EVENING LIGHTING STUDY  •  WARM 2700K LED + PENDANTS</text>
    <text x="774" y="476" text-anchor="end" fill="#8a640b" class="dy">SCALE 1/4&quot; = 1&apos;-0&quot;</text>
    <text x="774" y="476" text-anchor="end" fill="#fbd607" class="nt">SCALE 1/4&quot; = 1&apos;-0&quot;</text>
  </g>
</svg>`;
  }

  function setScene(svg, activeKeys, forceNight) {
    if (!svg) return;
    const set = new Set(activeKeys);
    $$('.pc', svg).forEach(el => {
      el.classList.toggle('off', !set.has(el.dataset.k));
    });
    $$('.ghost', svg).forEach(el => {
      el.style.opacity = set.has(el.dataset.k) ? '0' : '0.88';
    });
    if (typeof forceNight === 'boolean') {
      svg.classList.toggle('night', forceNight);
    }
  }

  // Header scroll, dropdowns, mobile drawer, and FAB
  function initChrome() {
    const hd = $('header.hd');
    const fab = $('.fab');
    const onScroll = () => {
      const y = window.scrollY;
      if (hd) hd.classList.toggle('sc', y > 10);
      if (fab) fab.classList.toggle('show', y > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Dropdowns
    const items = $$('.nav-item');
    const closeAll = () => {
      items.forEach(it => {
        it.classList.remove('open');
        const b = $('.nav-btn', it);
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    };
    items.forEach(it => {
      const btn = $('.nav-btn', it);
      if (!btn) return;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = it.classList.contains('open');
        closeAll();
        if (!wasOpen) {
          it.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.nav-item')) closeAll();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeAll();
        closeDrawer();
        closeModal();
      }
    });

    // Mobile drawer
    const drawer = $('#drawer');
    const menuBtn = $('.menu-btn');
    const drawerClose = $('.drawer-close');
    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (!$('.qmodal.open')) document.body.style.overflow = '';
    }
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.addEventListener('click', e => {
        if (e.target === drawer || e.target.tagName === 'A') closeDrawer();
      });
    }
  }

  // Hero 4-photo slideshow
  function initSlideshow() {
    const frame = $('.frame');
    if (!frame) return;
    const slides = $$('.slide', frame);
    const dots = $$('.dots button', frame);
    const pauseBtn = $('.pause-btn', frame);
    if (slides.length < 2) return;

    let idx = 0;
    let paused = still;
    let timer = null;

    const show = n => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('on', i === idx));
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    };

    const start = () => {
      clearInterval(timer);
      if (!paused) timer = setInterval(() => show(idx + 1), 5200);
    };

    dots.forEach((d, i) => d.addEventListener('click', () => {
      show(i);
      start();
    }));

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        pauseBtn.textContent = paused ? '▶' : '❚❚';
        start();
      });
    }

    start();
  }

  // Interactive Remodel Planners (.builder)
  const LABELS = {
    kitchen: 'Kitchen Island & Layout',
    cabinets: 'Custom & Painted Cabinetry',
    bath: 'Walk-In Shower & Vanity',
    flooring: 'Hardwood / Tile Flooring',
    painting: 'Interior Painting & Trim',
    addition: 'Home Addition Wing',
    lighting: 'Recessed & Accent Lighting'
  };

  const QUIZ_MAP = {
    kitchen: 'Kitchen Remodeling',
    cabinets: 'Cabinet Painting',
    bath: 'Bathroom Remodeling',
    flooring: 'Flooring Installation',
    painting: 'Interior Painting',
    addition: 'Home Additions',
    lighting: 'Full Home Renovations'
  };

  function initBuilders() {
    $$('.builder').forEach(b => {
      const art = $('.bart', b);
      if (!art) return;
      art.innerHTML = sceneHTML();
      const svg = $('.scn', art);
      const startKeys = (b.dataset.start || 'kitchen,cabinets,flooring,painting,lighting').split(',').filter(Boolean);
      const chosen = new Set(startKeys);
      let night = false;

      const btns = $$('.opt[data-k]', b);
      const wish = $('.wish', b);
      const cta = $('.uselist', b);

      const sync = () => {
        setScene(svg, Array.from(chosen), night);
        btns.forEach(btn => {
          btn.setAttribute('aria-pressed', String(chosen.has(btn.dataset.k)));
        });
        if (wish) {
          if (chosen.size === 0) {
            wish.textContent = 'Select one or more rooms or upgrades above to build your scope.';
          } else {
            wish.textContent = Array.from(chosen).map(k => LABELS[k] || k).join(' • ');
          }
        }
        if (cta) {
          const mapped = Array.from(new Set(Array.from(chosen).map(k => QUIZ_MAP[k]).filter(Boolean)));
          cta.dataset.quiz = mapped.join(',');
        }
      };

      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.k;
          if (chosen.has(k)) chosen.delete(k);
          else chosen.add(k);
          sync();
        });
      });

      $$('.toggle button', b).forEach(tb => {
        tb.addEventListener('click', () => {
          night = tb.dataset.mode === 'evening';
          $$('.toggle button', b).forEach(x => x.setAttribute('aria-pressed', String(x === tb)));
          sync();
        });
      });

      sync();
    });
  }

  // Filterable Projects Grid
  function initFilters() {
    $$('.filter-wrap').forEach(wrap => {
      const btns = $$('.filters button', wrap);
      const cards = $$('.pcard[data-cat]', wrap);
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const f = btn.dataset.filter;
          btns.forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
          cards.forEach(c => {
            const cats = (c.dataset.cat || '').split(',');
            c.hidden = f !== 'all' && !cats.includes(f);
          });
        });
      });
    });
  }

  // Before & After Comparison Slider + Pair Switcher
  function initBA() {
    $$('.ba-section').forEach(sec => {
      const ba = $('.ba', sec);
      const range = $('input[type="range"]', sec);
      const imgBefore = $('.bab img', sec);
      const imgAfter = $('.ba-after', sec);
      const cap = $('.ba-cap', sec);
      if (!ba || !range) return;

      const updatePos = val => {
        ba.style.setProperty('--p', `${val}%`);
      };
      range.addEventListener('input', () => updatePos(range.value));
      updatePos(range.value || 50);

      $$('.ba-tabs button', sec).forEach(tab => {
        tab.addEventListener('click', () => {
          $$('.ba-tabs button', sec).forEach(x => x.setAttribute('aria-pressed', String(x === tab)));
          if (imgBefore && tab.dataset.before) {
            imgBefore.src = tab.dataset.before;
            imgBefore.alt = `${tab.textContent.trim()}: before remodeling`;
          }
          if (imgAfter && tab.dataset.after) {
            imgAfter.src = tab.dataset.after;
            imgAfter.alt = `${tab.textContent.trim()}: completed remodel`;
          }
          if (cap && tab.dataset.cap) cap.textContent = tab.dataset.cap;
          range.value = 50;
          updatePos(50);
        });
      });
    });
  }

  // Services Accordion Switcher synced to sticky interior SVG
  function initServices() {
    const list = $('#svcList');
    const art = $('#svcArt');
    if (!list || !art) return;
    art.innerHTML = sceneHTML();
    const svg = $('.scn', art);
    const items = $$('.si', list);

    const activate = item => {
      items.forEach(it => {
        const on = it === item;
        it.classList.toggle('on', on);
        const btn = $('.si-btn', it);
        if (btn) btn.setAttribute('aria-expanded', String(on));
      });
      const layers = (item.dataset.s || 'kitchen,cabinets,flooring').split(',');
      const night = item.dataset.n === '1';
      setScene(svg, layers, night);
    };

    items.forEach(it => {
      const btn = $('.si-btn', it);
      if (btn) btn.addEventListener('click', () => activate(it));
    });

    if (items[0]) activate(items[0]);
  }

  // Austin ZIP Code Checker & Interactive Map Pins
  function initZip() {
    $$('.zip-box').forEach(box => {
      const form = $('.zipc', box);
      const input = $('input', form);
      const msg = $('.qmsg', box);
      const pills = $$('.areas-pills a', box);
      if (!form || !input || !msg) return;

      const check = () => {
        input.value = input.value.replace(/\D/g, '').slice(0, 5);
        if (input.value.length < 5) {
          msg.className = 'qmsg';
          msg.innerHTML = '';
          pills.forEach(p => p.classList.remove('hi'));
          return;
        }
        const res = zipMessage(input.value);
        if (!res) return;
        msg.className = `qmsg show ${res.ok ? 'ok' : 'no'}`;
        msg.innerHTML = `${res.text} ${res.href ? `<a href="${res.href}" style="text-decoration:underline;margin-left:6px">View area →</a>` : ''}`;
        pills.forEach(p => {
          p.classList.toggle('hi', res.name && res.name.toLowerCase().includes(p.textContent.trim().toLowerCase()));
        });
      };

      input.addEventListener('input', check);
      form.addEventListener('submit', e => {
        e.preventDefault();
        check();
      });
    });

    // Map hover/click feedback
    const mapNote = $('#mapNote');
    $$('.amap .ap').forEach(pin => {
      pin.addEventListener('mouseenter', () => {
        if (mapNote && pin.dataset.info) mapNote.textContent = pin.dataset.info;
      });
    });
  }

  // FAQ Accordion
  function initFaqs() {
    $$('.fq').forEach(fq => {
      const btn = $('.fq-btn', fq);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const wasOn = fq.classList.contains('on');
        const parent = fq.closest('.faqs');
        if (parent) {
          $$('.fq', parent).forEach(x => {
            x.classList.remove('on');
            const xb = $('.fq-btn', x);
            if (xb) xb.setAttribute('aria-expanded', 'false');
          });
        }
        if (!wasOn) {
          fq.classList.add('on');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // Interactive Cost Estimator
  function initEstimators() {
    $$('.est').forEach(est => {
      let cfg;
      try {
        cfg = JSON.parse(est.dataset.cfg || '{}');
      } catch {
        return;
      }
      const range = $('input[type="range"]', est);
      const valOut = $('.est-val', est);
      const tierBtns = $$('.etier', est);
      const addBtns = $$('.eadd', est);
      const numOut = $('.eres-num', est);
      const noteOut = $('.eres-note', est);
      const cta = $('.est-cta', est);

      let tierIdx = 1;
      const adds = new Set();

      const calc = () => {
        const size = Number(range ? range.value : cfg.def || 150);
        if (valOut) valOut.textContent = `${size.toLocaleString()} ${cfg.unit || 'sq ft'}`;

        const tier = (cfg.tiers && cfg.tiers[tierIdx]) || { name: 'Full Remodel', mult: 1 };
        let low = Math.round((cfg.base || 12000) + size * (cfg.rate || 140) * tier.mult * 0.9);
        let high = Math.round((cfg.base || 12000) + size * (cfg.rate || 140) * tier.mult * 1.22);

        const addNames = [];
        addBtns.forEach(b => {
          const on = adds.has(b.dataset.name);
          b.setAttribute('aria-pressed', String(on));
          if (on) {
            const cost = Number(b.dataset.cost || 0);
            low += Math.round(cost * 0.85);
            high += Math.round(cost * 1.15);
            addNames.push(b.dataset.name);
          }
        });

        low = Math.round(low / 500) * 500;
        high = Math.round(high / 500) * 500;
        if (numOut) numOut.textContent = `$${low.toLocaleString()} – $${high.toLocaleString()}`;
        if (noteOut) {
          noteOut.textContent = `${tier.name} tier • ${size} ${cfg.unit || 'sq ft'}${addNames.length ? ' + ' + addNames.join(', ') : ''}`;
        }
        if (cta) {
          cta.dataset.estSummary = `${cfg.label || 'Remodel'} estimate: $${low.toLocaleString()}–$${high.toLocaleString()} (${tier.name}, ${size} ${cfg.unit || 'sq ft'}${addNames.length ? ', ' + addNames.join(', ') : ''})`;
        }
      };

      if (range) range.addEventListener('input', calc);
      tierBtns.forEach((b, i) => {
        b.addEventListener('click', () => {
          tierIdx = i;
          tierBtns.forEach((x, xi) => x.setAttribute('aria-pressed', String(xi === i)));
          calc();
        });
      });
      addBtns.forEach(b => {
        b.addEventListener('click', () => {
          const n = b.dataset.name;
          if (adds.has(n)) adds.delete(n);
          else adds.add(n);
          calc();
        });
      });

      if (cta) {
        cta.addEventListener('click', () => {
          window.__estPending = cta.dataset.estSummary || '';
        });
      }

      calc();
    });
  }

  // 5-Step Quote Wizard (Inline & Global Modal)
  const CHEERS = [
    'Step 1: Pick your project',
    'Step 2: Great, let’s check your area',
    'Step 3: Almost there',
    'Step 4: Helps us tailor options',
    'Final step: Where should we send your plan?',
    'All set! Request received!'
  ];

  function burst(container) {
    if (still || !container) return;
    const wrap = document.createElement('div');
    wrap.className = 'burst';
    for (let i = 0; i < 14; i++) {
      const sp = document.createElement('span');
      const ang = (Math.PI * 2 * i) / 14;
      const dist = 80 + Math.random() * 110;
      sp.style.setProperty('--tx', `${Math.cos(ang) * dist}px`);
      sp.style.setProperty('--ty', `${Math.sin(ang) * dist - 40}px`);
      sp.style.background = i % 2 === 0 ? '#fbd607' : '#1f2329';
      wrap.appendChild(sp);
    }
    container.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1000);
  }

  function initQuizInstance(q, preselectList) {
    if (!q || q.dataset.bound === '1') return;
    q.dataset.bound = '1';

    const panes = $$('.qpane', q);
    const fill = $('.qfill', q);
    const stepLbl = $('.qstep-lbl', q);
    const cheer = $('.qcheer', q);
    const form = $('form', q);
    const err = $('.qerr', q);

    let step = 0;
    const state = {
      projects: new Set(preselectList || []),
      zip: '',
      when: '',
      budget: '',
      pref: 'Text'
    };

    const showStep = n => {
      step = Math.max(0, Math.min(panes.length - 1, n));
      panes.forEach((p, i) => p.classList.toggle('on', i === step));
      const pct = [18, 36, 56, 76, 92, 100][step] || 18;
      if (fill) fill.style.width = `${pct}%`;
      if (stepLbl) stepLbl.textContent = step < 5 ? `Step ${step + 1} of 5` : 'Completed';
      if (cheer) cheer.textContent = CHEERS[step] || '';
      if (err) { err.className = 'qerr'; err.textContent = ''; }
    };

    // Multi-select project tiles (Step 1)
    const projCards = $$('.qpane[data-step="proj"] .qc', q);
    const nextProj = $('.qpane[data-step="proj"] .qnext', q);
    const syncProj = () => {
      projCards.forEach(c => c.setAttribute('aria-pressed', String(state.projects.has(c.dataset.val))));
      if (nextProj) nextProj.disabled = state.projects.size === 0;
    };
    projCards.forEach(c => {
      c.addEventListener('click', () => {
        const v = c.dataset.val;
        if (state.projects.has(v)) state.projects.delete(v);
        else state.projects.add(v);
        syncProj();
      });
    });

    // Expose preselect updater for modal reuse
    q.__setPreselect = list => {
      state.projects = new Set((list || []).filter(Boolean));
      syncProj();
      if (window.__estPending) {
        const msgBox = $('textarea[name="message"]', q);
        const estInp = $('input[name="estimate"]', q);
        if (msgBox && !msgBox.value) msgBox.value = window.__estPending;
        if (estInp) estInp.value = window.__estPending;
      }
      showStep(0);
    };

    // Step 2: ZIP
    const zipInp = $('.qzip', q);
    const zipFeedback = $('.qzip-msg', q);
    if (zipInp) {
      zipInp.addEventListener('input', () => {
        zipInp.value = zipInp.value.replace(/\D/g, '').slice(0, 5);
        state.zip = zipInp.value;
        if (zipFeedback) {
          const r = zipMessage(zipInp.value);
          if (r) {
            zipFeedback.className = `qmsg show ${r.ok ? 'ok' : 'no'}`;
            zipFeedback.textContent = r.text;
          } else {
            zipFeedback.className = 'qmsg';
            zipFeedback.textContent = '';
          }
        }
      });
    }

    // Step 3 & 4 single-select auto-advance
    const bindSingle = (stepName, key) => {
      const cards = $$(`.qpane[data-step="${stepName}"] .qc`, q);
      cards.forEach(c => {
        c.addEventListener('click', () => {
          state[key] = c.dataset.val;
          cards.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
          setTimeout(() => showStep(step + 1), still ? 20 : 280);
        });
      });
    };
    bindSingle('when', 'when');
    bindSingle('budget', 'budget');

    // Navigation buttons
    $$('.qnext', q).forEach(b => b.addEventListener('click', () => showStep(step + 1)));
    $$('.qback', q).forEach(b => b.addEventListener('click', () => showStep(step - 1)));
    $$('.qskip', q).forEach(b => b.addEventListener('click', () => showStep(step + 1)));

    // Contact preference toggle
    const prefBtns = $$('.qpref button', q);
    const smsWrap = $('.qsms-wrap', q);
    const smsChk = $('input[name="sms"]', q);
    const syncPref = () => {
      prefBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pref === state.pref)));
      if (smsWrap) smsWrap.style.display = state.pref === 'Text' ? 'block' : 'none';
      if (smsChk) smsChk.required = state.pref === 'Text';
    };
    prefBtns.forEach(b => {
      b.addEventListener('click', () => {
        state.pref = b.dataset.pref;
        syncPref();
      });
    });

    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const nameInp = $('input[name="name"]', form);
        const phoneInp = $('input[name="phone"]', form);
        const emailInp = $('input[name="email"]', form);
        const botInp = $('input[name="co"]', form);

        if (!nameInp.value.trim() || !phoneInp.value.trim() || !emailInp.value.trim()) {
          if (err) {
            err.textContent = 'Please enter your name, phone number, and email so our team can reach you.';
            err.className = 'qerr show';
          }
          return;
        }
        if (state.pref === 'Text' && smsChk && !smsChk.checked) {
          if (err) {
            err.textContent = 'Please check the text consent box or choose Call / Email above.';
            err.className = 'qerr show';
          }
          return;
        }

        // Sync hidden inputs
        const setH = (n, v) => {
          const el = $(`input[name="${n}"]`, form);
          if (el) el.value = v;
        };
        setH('project', Array.from(state.projects).join(', ') || 'General Inquiry');
        setH('zip', state.zip || (zipInp ? zipInp.value : ''));
        setH('when', state.when || 'Flexible');
        setH('budget', state.budget || 'Not specified');
        setH('pref', state.pref);
        setH('page', window.location.pathname);

        const doneUI = () => {
          const qn = $('.qname', q);
          const qs = $('.qsum', q);
          const first = nameInp.value.trim().split(/\s+/)[0];
          if (qn) qn.textContent = first || 'there';
          if (qs) {
            qs.innerHTML = `
              <li><strong>Scope:</strong> ${Array.from(state.projects).join(', ') || 'Consultation'}</li>
              <li><strong>Area / ZIP:</strong> ${state.zip || 'Austin Metro'}</li>
              <li><strong>Timeline:</strong> ${state.when || 'Flexible'}</li>
              <li><strong>Preferred Contact:</strong> ${state.pref} (${phoneInp.value.trim()})</li>
            `;
          }
          showStep(5);
          burst(q);
        };

        if (botInp && botInp.value) {
          return;
        }

        let delivered = false;
        try {
          const fd = new FormData(form);
          const res = await fetch(form.getAttribute('action') || '/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(fd).toString()
          });
          delivered = res.ok;
        } catch {
          delivered = false;
        }
        if (!delivered) {
          if (err) {
            err.innerHTML = 'This form could not send your request. The current preview host has no form backend connected. Call or text <a href="tel:+17372788474">(737) 278-8474</a> or email <a href="mailto:info@zudaremodeling.com">info@zudaremodeling.com</a>. A service such as Netlify Forms is required before this form can deliver leads.';
            err.className = 'qerr show';
          }
          return;
        }
        doneUI();
      });
    }

    syncProj();
    syncPref();
    showStep(0);
  }

  let modalEl = null;
  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    if (!$('#drawer.open')) document.body.style.overflow = '';
  }

  function initModalsAndQuizzes() {
    $$('.quiz').forEach(q => {
      initQuizInstance(q, []);
    });

    modalEl = $('.qmodal');
    if (!modalEl) return;
    const modalQuiz = $('.quiz', modalEl);
    const closeBtn = $('.qmodal-close', modalEl);

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modalEl.addEventListener('click', e => {
      if (e.target === modalEl) closeModal();
    });

    $$('[data-quiz]').forEach(trigger => {
      trigger.addEventListener('click', e => {
        e.preventDefault();
        const pre = (trigger.dataset.quiz || '').split(',').map(s => s.trim()).filter(Boolean);
        if (modalQuiz && modalQuiz.__setPreselect) modalQuiz.__setPreselect(pre);
        modalEl.classList.add('open');
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  function initLeadForms() {
    $$('form.lead-form').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const msg = $('.form-msg', form) || $('.hf-msg', form);
        const name = ($('input[name="name"]', form) || {}).value || '';
        const phone = ($('input[name="phone"]', form) || {}).value || '';
        const email = ($('input[name="email"]', form) || {}).value || '';
        const es = document.documentElement.lang === 'es';
        if (!msg) return;
        if (!name.trim() || (!phone.trim() && !email.trim())) {
          msg.textContent = es
            ? 'Escriba su nombre y un teléfono o correo.'
            : 'Enter your name and a phone number or email.';
          msg.className = 'form-msg show';
          msg.style.color = '#a42828';
          return;
        }
        let delivered = false;
        try {
          const res = await fetch(form.getAttribute('action') || '/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(form)).toString()
          });
          delivered = res.ok;
        } catch {
          delivered = false;
        }
        if (!delivered) {
          msg.innerHTML = es
            ? 'Este formulario no pudo enviar su solicitud. Llame o envíe un texto al (737) 278-8474 o escriba a info@zudaremodeling.com.'
            : 'This form could not send your request. Call or text (737) 278-8474 or email info@zudaremodeling.com. A form backend such as Netlify Forms is required.';
          msg.className = 'form-msg show';
          msg.style.color = '#a42828';
          return;
        }
        msg.textContent = es
          ? 'Solicitud enviada. Zuda Remodeling dará seguimiento.'
          : 'Request sent. Zuda Remodeling will follow up.';
        msg.className = 'form-msg show';
        msg.style.color = '#1d6b3d';
        form.reset();
      });
    });
  }

  // Footer Planning Guide Signup (Netlify Forms)
  function initGuideForm() {
    $$('form.sig').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const out = $('.sig-msg', form.parentElement);
        let delivered = false;
        try {
          const res = await fetch(form.getAttribute('action') || '/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(form)).toString()
          });
          delivered = res.ok;
        } catch {
          delivered = false;
        }
        if (out) {
          out.innerHTML = delivered
            ? 'Checklist request sent. <a href="guide.html" style="color:#fbd607;text-decoration:underline;font-weight:700">Open the Austin Remodeling Checklist →</a>'
            : 'This form could not send. Call or text (737) 278-8474, or open the <a href="guide.html" style="color:#fbd607;text-decoration:underline;font-weight:700">checklist page</a> directly.';
        }
        if (delivered) form.reset();
      });
    });
  }

  // Scroll Reveals, Blueprint Draw, Timeline & Animated Counters
  function initObservers() {
    const targets = $$('.rv, .sb, .tl, .counters');
    if (still || !('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('in'));
      return;
    }

    const animateCounters = wrap => {
      $$('[data-count]', wrap).forEach(el => {
        if (el.dataset.done === '1') return;
        el.dataset.done = '1';
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        const decimals = Number(el.dataset.decimals || 0);
        const t0 = performance.now();
        const dur = 950;
        const tick = now => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (!ent.isIntersecting) return;
        ent.target.classList.add('in');
        if (ent.target.classList.contains('counters')) animateCounters(ent.target);
        io.unobserve(ent.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

    targets.forEach(t => io.observe(t));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    initSlideshow();
    initBuilders();
    initFilters();
    initBA();
    initServices();
    initZip();
    initFaqs();
    initEstimators();
    initModalsAndQuizzes();
    initLeadForms();
    initGuideForm();
    initObservers();
  });
})();
