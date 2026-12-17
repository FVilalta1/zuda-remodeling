(() => {
  'use strict';

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Greater Austin ZIP code coverage across Zuda's 11 service areas
  const ZIPS = {
    '78748': ['South Austin (Zuda HQ)', 'areas.html#austin', true],
    '78745': ['South Austin', 'areas.html#austin', false],
    '78749': ['Southwest Austin', 'areas.html#austin', false],
    '78704': ['South Congress / Zilker', 'areas.html#austin', false],
    '78701': ['Downtown Austin', 'areas.html#austin', false],
    '78702': ['East Austin', 'areas.html#austin', false],
    '78703': ['Tarrytown / Clarksville', 'areas.html#austin', false],
    '78705': ['Central Austin', 'areas.html#austin', false],
    '78721': ['East Austin', 'areas.html#austin', false],
    '78722': ['Cherrywood / Mueller', 'areas.html#austin', false],
    '78723': ['Mueller / Windsor Park', 'areas.html#austin', false],
    '78727': ['North Austin', 'areas.html#austin', false],
    '78729': ['Northwest Austin', 'areas.html#austin', false],
    '78730': ['West Austin / River Place', 'areas.html#austin', false],
    '78731': ['Northwest Hills', 'areas.html#austin', false],
    '78732': ['Steiner Ranch / Austin', 'areas.html#austin', false],
    '78735': ['Barton Creek / Oak Hill', 'areas.html#austin', false],
    '78736': ['Oak Hill', 'areas.html#austin', false],
    '78737': ['Southwest Austin / Rim Rock', 'areas.html#austin', false],
    '78739': ['Circle C Ranch', 'areas.html#austin', false],
    '78744': ['Southeast Austin', 'areas.html#austin', false],
    '78746': ['Westlake / Rollingwood', 'areas.html#austin', false],
    '78750': ['Jollyville / Austin', 'areas.html#austin', false],
    '78751': ['Hyde Park', 'areas.html#austin', false],
    '78756': ['Rosedale / Brentwood', 'areas.html#austin', false],
    '78757': ['Allandale / Crestview', 'areas.html#austin', false],
    '78758': ['North Burnet / Domain', 'areas.html#austin', false],
    '78759': ['Arboretum / Great Hills', 'areas.html#austin', false],
    '78734': ['Lakeway', 'areas.html#lakeway', false],
    '78738': ['Lakeway / Bee Cave', 'areas.html#lakeway', false],
    '78666': ['San Marcos', 'areas.html#san-marcos', false],
    '78640': ['Kyle', 'areas.html#kyle', false],
    '78610': ['Buda', 'areas.html#buda', false],
    '78620': ['Dripping Springs', 'areas.html#dripping-springs', false],
    '78676': ['Wimberley', 'areas.html#wimberley', false],
    '78664': ['Round Rock', 'areas.html#round-rock', false],
    '78665': ['Round Rock', 'areas.html#round-rock', false],
    '78681': ['Round Rock', 'areas.html#round-rock', false],
    '78613': ['Cedar Park', 'areas.html#cedar-park', false],
    '78641': ['Cedar Park / Leander', 'areas.html#cedar-park', false],
    '78660': ['Pflugerville', 'areas.html#pflugerville', false],
    '78626': ['Georgetown', 'areas.html#georgetown', false],
    '78628': ['Georgetown', 'areas.html#georgetown', false],
    '78633': ['Georgetown / Sun City', 'areas.html#georgetown', false]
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
          ? `Yes — ${clean} is our South Austin home base (9901 Brodie Ln). Same-week consultations available.`
          : `Yes, we serve ${name} (${clean}) with full design, permitting, and remodeling.`,
        href,
        name
      };
    }
    if (clean.startsWith('787') || clean.startsWith('786')) {
      return {
        ok: true,
        text: `${clean} is in our Greater Austin / Hill Country corridor — call (737) 278-8474 or request a quote to confirm scheduling.`,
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

  // Custom architectural interior remodel SVG scene
  function sceneHTML(opts = {}) {
    const night = opts.night ? ' night' : '';
    return `
<svg class="scn${night}" viewBox="0 0 800 500" role="img" aria-label="Interactive Austin home remodeling visualization">
  <defs>
    <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8cc4e8"/>
      <stop offset="100%" stop-color="#d8ecf8"/>
    </linearGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#11192b"/>
      <stop offset="100%" stop-color="#273652"/>
    </linearGradient>
    <linearGradient id="wallBase" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f5f1e6"/>
      <stop offset="100%" stop-color="#e5ded0"/>
    </linearGradient>
    <linearGradient id="oakFloor" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#cfa670"/>
      <stop offset="50%" stop-color="#bc9059"/>
      <stop offset="100%" stop-color="#9e7442"/>
    </linearGradient>
    <linearGradient id="warmCone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fbd607" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#fbd607" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Room Shell -->
  <rect x="0" y="0" width="800" height="350" fill="url(#wallBase)"/>
  <polygon points="0,350 800,350 800,500 0,500" fill="#cfc6b4"/>
  <!-- Ceiling soffit -->
  <rect x="0" y="0" width="800" height="34" fill="#ebe5d8"/>
  <line x1="0" y1="34" x2="800" y2="34" stroke="#cfc6b4" stroke-width="2"/>

  <!-- Hill Country Picture Window -->
  <g transform="translate(56,64)">
    <rect x="0" y="0" width="210" height="145" rx="6" fill="url(#daySky)" class="dy"/>
    <rect x="0" y="0" width="210" height="145" rx="6" fill="url(#nightSky)" class="nt"/>
    <path d="M0 112 Q55 88 115 106 T210 98 L210 145 L0 145 Z" fill="#6f8c68" class="dy"/>
    <path d="M0 112 Q55 88 115 106 T210 98 L210 145 L0 145 Z" fill="#182230" class="nt"/>
    <circle cx="172" cy="34" r="10" fill="#fde68a" class="nt"/>
    <circle cx="42" cy="28" r="1.8" fill="#fff" class="nt"/>
    <circle cx="96" cy="40" r="1.5" fill="#fff" class="nt"/>
    <circle cx="136" cy="22" r="2" fill="#fff" class="nt"/>
    <rect x="0" y="0" width="210" height="145" rx="6" fill="none" stroke="#232830" stroke-width="7"/>
    <line x1="105" y1="0" x2="105" y2="145" stroke="#232830" stroke-width="4"/>
  </g>

  <!-- Accent Wall Painting Layer -->
  <g class="pc" data-k="painting">
    <rect x="290" y="34" width="290" height="316" fill="#2c353d"/>
    <rect x="312" y="54" width="246" height="276" fill="none" stroke="#47535e" stroke-width="2" opacity="0.65"/>
    <!-- Decorative framed Austin print -->
    <rect x="394" y="72" width="84" height="58" rx="3" fill="#f7f4ec" stroke="#d4a72c" stroke-width="2.5"/>
    <path d="M408 116 L432 90 L452 108 L466 96 L466 116 Z" fill="#8a640b" opacity="0.6"/>
  </g>

  <!-- Wide-Plank Flooring Layer -->
  <g class="pc" data-k="flooring">
    <rect x="0" y="350" width="800" height="150" fill="url(#oakFloor)"/>
    <g stroke="#7d582e" stroke-width="1.4" opacity="0.45">
      <line x1="0" y1="378" x2="800" y2="378"/>
      <line x1="0" y1="408" x2="800" y2="408"/>
      <line x1="0" y1="442" x2="800" y2="442"/>
      <line x1="0" y1="476" x2="800" y2="476"/>
      <line x1="140" y1="350" x2="110" y2="378"/>
      <line x1="360" y1="378" x2="340" y2="408"/>
      <line x1="590" y1="408" x2="570" y2="442"/>
      <line x1="250" y1="442" x2="230" y2="476"/>
      <line x1="680" y1="350" x2="660" y2="378"/>
    </g>
    <!-- Baseboard -->
    <rect x="0" y="338" width="800" height="12" fill="#f5f1e6"/>
  </g>

  <!-- Custom Cabinetry & Back Wall Layer -->
  <g class="pc" data-k="cabinets">
    <!-- Upper shaker cabinets -->
    <rect x="304" y="62" width="82" height="94" rx="2" fill="#f7f4ec" stroke="#b9b09c" stroke-width="2"/>
    <rect x="312" y="70" width="66" height="78" fill="none" stroke="#d4ccb8" stroke-width="1.5"/>
    <rect x="492" y="62" width="82" height="94" rx="2" fill="#f7f4ec" stroke="#b9b09c" stroke-width="2"/>
    <rect x="500" y="70" width="66" height="78" fill="none" stroke="#d4ccb8" stroke-width="1.5"/>
    <!-- Range Hood -->
    <polygon points="402,34 476,34 490,118 388,118" fill="#1f2329"/>
    <rect x="388" y="114" width="102" height="8" fill="#d4a72c"/>
    <!-- Herringbone Backsplash -->
    <rect x="304" y="156" width="270" height="68" fill="#ece7db" stroke="#c8c0ae" stroke-width="1.5"/>
    <g stroke="#d2cab8" stroke-width="1.2">
      <line x1="304" y1="178" x2="574" y2="178"/>
      <line x1="304" y1="201" x2="574" y2="201"/>
    </g>
    <!-- Lower Base Cabinets & Quartz Counter -->
    <rect x="298" y="224" width="282" height="12" rx="2" fill="#ffffff" stroke="#d0c9b8" stroke-width="1.5"/>
    <rect x="304" y="236" width="270" height="102" fill="#1f2329"/>
    <!-- Range Oven -->
    <rect x="404" y="236" width="70" height="102" fill="#323842" stroke="#535c68" stroke-width="1.5"/>
    <rect x="412" y="258" width="54" height="46" rx="3" fill="#14181e"/>
    <!-- Brass cabinet pulls -->
    <g fill="#fbd607">
      <rect x="372" y="258" width="4" height="22" rx="2"/>
      <rect x="330" y="258" width="4" height="22" rx="2"/>
      <rect x="502" y="258" width="4" height="22" rx="2"/>
      <rect x="546" y="258" width="4" height="22" rx="2"/>
    </g>
  </g>

  <!-- Kitchen Waterfall Island & Brass Pendants -->
  <g class="pc" data-k="kitchen">
    <!-- Pendant cables & shades -->
    <line x1="365" y1="34" x2="365" y2="148" stroke="#1f2329" stroke-width="2.5"/>
    <path d="M342 162 Q365 138 388 162 Z" fill="#1f2329" stroke="#d4a72c" stroke-width="2"/>
    <line x1="485" y1="34" x2="485" y2="148" stroke="#1f2329" stroke-width="2.5"/>
    <path d="M462 162 Q485 138 508 162 Z" fill="#1f2329" stroke="#d4a72c" stroke-width="2"/>
    <!-- Island body -->
    <rect x="280" y="288" width="290" height="96" rx="4" fill="#1f2329"/>
    <rect x="272" y="276" width="306" height="16" rx="4" fill="#ffffff" stroke="#d6cfc0" stroke-width="1.5"/>
    <!-- Waterfall side -->
    <rect x="272" y="276" width="14" height="108" rx="3" fill="#f7f4ec" stroke="#d6cfc0" stroke-width="1.5"/>
    <!-- Bar Stools -->
    <g fill="#a4713a" stroke="#1f2329" stroke-width="2">
      <rect x="318" y="328" width="42" height="10" rx="5"/>
      <line x1="326" y1="338" x2="322" y2="394" stroke="#1f2329" stroke-width="3.5"/>
      <line x1="352" y1="338" x2="356" y2="394" stroke="#1f2329" stroke-width="3.5"/>
      <rect x="404" y="328" width="42" height="10" rx="5"/>
      <line x1="412" y1="338" x2="408" y2="394" stroke="#1f2329" stroke-width="3.5"/>
      <line x1="438" y1="338" x2="442" y2="394" stroke="#1f2329" stroke-width="3.5"/>
      <rect x="490" y="328" width="42" height="10" rx="5"/>
      <line x1="498" y1="338" x2="494" y2="394" stroke="#1f2329" stroke-width="3.5"/>
      <line x1="524" y1="338" x2="528" y2="394" stroke="#1f2329" stroke-width="3.5"/>
    </g>
    <!-- Bowl / greenery on island -->
    <ellipse cx="425" cy="272" rx="18" ry="5" fill="#d4a72c"/>
    <path d="M416 268 Q425 246 434 268" fill="#4f7a42" class="sway"/>
  </g>

  <!-- Primary Bath Suite (Left Wing Walk-in Shower & Backlit Vanity) -->
  <g class="pc" data-k="bath">
    <rect x="22" y="218" width="234" height="132" rx="10" fill="#e9eff2" stroke="#b9c3c9" stroke-width="2"/>
    <!-- Frameless glass walk-in shower -->
    <rect x="34" y="226" width="96" height="114" rx="4" fill="#6f97a8" opacity="0.28" stroke="#1f2329" stroke-width="2"/>
    <line x1="34" y1="264" x2="130" y2="264" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/>
    <!-- Rain shower head -->
    <line x1="78" y1="226" x2="78" y2="240" stroke="#1f2329" stroke-width="3"/>
    <rect x="64" y="240" width="28" height="4" rx="2" fill="#1f2329"/>
    <!-- Floating wood vanity & backlit LED mirror -->
    <rect x="148" y="226" width="94" height="52" rx="4" fill="#b7cfe0" stroke="#7dd3fc" stroke-width="2.5"/>
    <rect x="146" y="288" width="98" height="36" rx="3" fill="#8b6239"/>
    <rect x="144" y="284" width="102" height="7" rx="2" fill="#ffffff"/>
  </g>

  <!-- Sunlit Home Addition Wing (Right Glass Slider) -->
  <g class="pc" data-k="addition">
    <rect x="606" y="54" width="166" height="284" rx="8" fill="#eaf1ea" stroke="#1f2329" stroke-width="6"/>
    <!-- Vaulted skylight room beyond -->
    <polygon points="622,86 756,86 742,150 636,150" fill="url(#daySky)" class="dy"/>
    <polygon points="622,86 756,86 742,150 636,150" fill="url(#nightSky)" class="nt"/>
    <rect x="634" y="252" width="110" height="48" rx="10" fill="#c79e63"/>
    <rect x="644" y="236" width="90" height="24" rx="6" fill="#e5dccb"/>
    <line x1="689" y1="54" x2="689" y2="338" stroke="#1f2329" stroke-width="4"/>
  </g>

  <!-- Warm Evening & Recessed Lighting Layer -->
  <g class="pc" data-k="lighting">
    <!-- Recessed downlights -->
    <ellipse cx="140" cy="34" rx="12" ry="3.5" fill="#fbd607"/>
    <ellipse cx="365" cy="34" rx="12" ry="3.5" fill="#fbd607"/>
    <ellipse cx="485" cy="34" rx="12" ry="3.5" fill="#fbd607"/>
    <ellipse cx="688" cy="34" rx="12" ry="3.5" fill="#fbd607"/>
    <!-- Warm cones (brighter in night mode) -->
    <polygon points="354,162 376,162 418,295 312,295" fill="url(#warmCone)" class="glow-pulse"/>
    <polygon points="474,162 496,162 538,295 432,295" fill="url(#warmCone)" class="glow-pulse"/>
    <rect x="304" y="156" width="270" height="4" fill="#fbd607" opacity="0.85" class="glow-pulse"/>
  </g>
</svg>`;
  }

  function setScene(svg, activeKeys, forceNight) {
    if (!svg) return;
    const set = new Set(activeKeys);
    $$('.pc', svg).forEach(el => {
      el.classList.toggle('off', !set.has(el.dataset.k));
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
            imgBefore.alt = `${tab.textContent.trim()} — before remodeling`;
          }
          if (imgAfter && tab.dataset.after) {
            imgAfter.src = tab.dataset.after;
            imgAfter.alt = `${tab.textContent.trim()} — completed remodel`;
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
    'Step 1 — Pick your project',
    'Step 2 — Great, let’s check your area',
    'Step 3 — Almost there',
    'Step 4 — Helps us tailor options',
    'Final step — Where should we send your plan?',
    'All set — Request received!'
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
          doneUI();
          return;
        }

        try {
          const fd = new FormData(form);
          await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(fd).toString()
          });
        } catch {
          // Local preview servers do not handle POST /; UI still verifies smoothly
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

  // Footer Planning Guide Signup (Netlify Forms)
  function initGuideForm() {
    $$('form.sig').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const out = $('.sig-msg', form.parentElement);
        try {
          await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(form)).toString()
          });
        } catch {
          // Local preview fallback
        }
        if (out) {
          out.innerHTML = 'Checklist unlocked — <a href="guide.html" style="color:#fbd607;text-decoration:underline;font-weight:700">Open the Austin Remodeling Checklist →</a>';
        }
        form.reset();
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
    initGuideForm();
    initObservers();
  });
})();
