(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const ZIPS = {
    '78748': 'South Austin (Brodie Ln HQ)', '78745': 'South Austin', '78749': 'Southwest Austin',
    '78704': 'South Congress / Zilker', '78701': 'Downtown Austin', '78702': 'East Austin',
    '78703': 'Tarrytown', '78705': 'Central Austin', '78722': 'Mueller / Cherrywood',
    '78723': 'Windsor Park', '78731': 'Northwest Hills', '78735': 'Oak Hill / Barton Creek',
    '78739': 'Circle C Ranch', '78744': 'Southeast Austin', '78746': 'Westlake / Rollingwood',
    '78751': 'Hyde Park', '78757': 'Allandale', '78759': 'Arboretum / Great Hills',
    '78734': 'Lakeway', '78738': 'Lakeway / Bee Cave', '78666': 'San Marcos',
    '78640': 'Kyle', '78610': 'Buda', '78620': 'Dripping Springs', '78676': 'Wimberley',
    '78664': 'Round Rock', '78665': 'Round Rock', '78681': 'Round Rock',
    '78613': 'Cedar Park', '78641': 'Cedar Park / Leander', '78660': 'Pflugerville',
    '78626': 'Georgetown', '78628': 'Georgetown', '78633': 'Georgetown'
  };

  const checkZip = raw => {
    const z = (raw || '').replace(/\D/g, '').slice(0, 5);
    if (z.length !== 5) return null;
    if (ZIPS[z]) return { ok: true, msg: `Yes — we actively serve ${ZIPS[z]} (${z}) from our Brodie Ln office.` };
    if (z.startsWith('787') || z.startsWith('786')) {
      return { ok: true, msg: `${z} is in our Greater Austin / Hill Country corridor. Call or text (737) 278-8474 to confirm scheduling.` };
    }
    return { ok: false, msg: `We focus on Austin & Central Texas (Travis, Hays & Williamson counties). Call (737) 278-8474 if nearby.` };
  };

  // Mobile drawer
  const drawer = $('#drawer');
  const mBtn = $('.menu-btn');
  const mClose = $('#dclose');
  const closeDrawer = () => { if (drawer) { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); } };
  if (mBtn && drawer) mBtn.addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); });
  if (mClose) mClose.addEventListener('click', closeDrawer);
  if (drawer) drawer.addEventListener('click', e => { if (e.target === drawer || e.target.tagName === 'A') closeDrawer(); });

  // Hero inline quick-quote form (low-friction: phone OR email, optional SMS)
  const hform = $('#quick-quote');
  if (hform) {
    hform.addEventListener('submit', async e => {
      e.preventDefault();
      const phone = $('input[name="phone"]', hform).value.trim();
      const email = $('input[name="email"]', hform).value.trim();
      const msg = $('.hf-msg', hform);
      if (!phone && !email) {
        msg.textContent = 'Please enter a phone number or email so Carlos’s team can reach you.';
        msg.style.color = '#a42828';
        msg.classList.add('show');
        return;
      }
      try {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(hform)).toString()
        });
      } catch { /* local / GitHub Pages review fallback */ }
      msg.style.color = '#1b6539';
      msg.textContent = 'Request received! On live hosting, Zuda’s team follows up within 1 business day (or call 737-278-8474).';
      msg.classList.add('show');
      hform.reset();
    });
  }

  // Project filters
  const fBtns = $$('.filters button');
  const cards = $$('.pcard[data-cat]');
  fBtns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    fBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach(c => {
      const cats = (c.dataset.cat || '').split(',');
      c.hidden = f !== 'all' && !cats.includes(f);
    });
  }));

  // Vertical Before/After slider
  $$('.ba-v').forEach(ba => {
    const rng = $('input[type="range"]', ba);
    if (!rng) return;
    const sync = () => ba.style.setProperty('--p', `${rng.value}%`);
    rng.addEventListener('input', sync);
    sync();
  });

  // ZIP checker
  const zForm = $('#zform');
  if (zForm) {
    const zInp = $('input', zForm);
    const zMsg = $('#zmsg');
    const run = () => {
      zInp.value = zInp.value.replace(/\D/g, '').slice(0, 5);
      const r = checkZip(zInp.value);
      if (!r) { zMsg.className = 'zmsg'; zMsg.textContent = ''; return; }
      zMsg.className = `zmsg show ${r.ok ? 'ok' : 'no'}`;
      zMsg.textContent = r.msg;
    };
    zInp.addEventListener('input', run);
    zForm.addEventListener('submit', e => { e.preventDefault(); run(); });
  }

  // FAQ accordion
  $$('.fq').forEach(fq => {
    const btn = $('button', fq);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = fq.classList.contains('on');
      $$('.fq').forEach(x => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); });
      if (!open) { fq.classList.add('on'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
})();
