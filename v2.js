(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const es = document.documentElement.lang === 'es';

  const ZIPS = {
    '78748': 'South Austin', '78745': 'South Austin', '78749': 'Southwest Austin',
    '78704': 'South Austin', '78701': 'Downtown Austin', '78702': 'East Austin',
    '78734': 'Lakeway', '78738': 'Lakeway', '78666': 'San Marcos',
    '78640': 'Kyle', '78610': 'Buda', '78620': 'Dripping Springs', '78676': 'Wimberley',
    '78664': 'Round Rock', '78665': 'Round Rock', '78681': 'Round Rock',
    '78613': 'Cedar Park', '78641': 'Cedar Park', '78660': 'Pflugerville',
    '78626': 'Georgetown', '78628': 'Georgetown', '78633': 'Georgetown'
  };

  const checkZip = raw => {
    const z = (raw || '').replace(/\D/g, '').slice(0, 5);
    if (z.length !== 5) return null;
    if (ZIPS[z]) {
      return {
        ok: true,
        msg: es
          ? `Sí, ${ZIPS[z]} (${z}) está en el área publicada de Zuda Remodeling.`
          : `Yes, ${ZIPS[z]} (${z}) is in Zuda Remodeling’s published service area.`
      };
    }
    if (z.startsWith('787') || z.startsWith('786')) {
      return {
        ok: true,
        msg: es
          ? `${z} está en el corredor de Austin y Hill Country. Llame o envíe un texto al (737) 278-8474 para confirmar.`
          : `${z} is in the Greater Austin / Hill Country corridor. Call or text (737) 278-8474 to confirm scheduling.`
      };
    }
    return {
      ok: false,
      msg: es
        ? `Zuda se enfoca en Austin y el centro de Texas. Llame al (737) 278-8474 si su proyecto está cerca.`
        : `Zuda focuses on Austin and Central Texas. Call (737) 278-8474 if your project is nearby.`
    };
  };

  const drawer = $('#drawer');
  const mBtn = $('.menu-btn');
  const mClose = $('#dclose');
  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  };
  if (mBtn && drawer) mBtn.addEventListener('click', () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  });
  if (mClose) mClose.addEventListener('click', closeDrawer);
  if (drawer) drawer.addEventListener('click', e => {
    if (e.target === drawer || e.target.tagName === 'A') closeDrawer();
  });

  function leadMailto(form) {
    const data = new FormData(form);
    const lines = [];
    for (const [k, v] of data.entries()) {
      if (k === 'co' || k === 'form-name' || !String(v).trim()) continue;
      lines.push(`${k}: ${v}`);
    }
    const subject = encodeURIComponent(es ? 'Consulta para Zuda Remodeling' : 'Consultation request for Zuda Remodeling');
    const body = encodeURIComponent(lines.join('\n'));
    return `mailto:info@zudaremodeling.com?subject=${subject}&body=${body}`;
  }

  function failMessage(form) {
    const mail = leadMailto(form);
    if (es) {
      return `Este formulario no pudo enviar su solicitud. El sitio de vista previa no tiene un servicio de formularios conectado. Llame o envíe un texto al <a href="tel:+17372788474">(737) 278-8474</a>, escriba a <a href="mailto:info@zudaremodeling.com">info@zudaremodeling.com</a>, o <a href="${mail}">abra un correo con estos datos</a>. Abrir el correo no significa que Zuda ya lo recibió.`;
    }
    return `This form could not send your request. The current preview host has no form backend connected. Call or text <a href="tel:+17372788474">(737) 278-8474</a>, email <a href="mailto:info@zudaremodeling.com">info@zudaremodeling.com</a>, or <a href="${mail}">open an email with these details</a>. Opening email does not mean Zuda has received the message until you send it. A service such as Netlify Forms is required before this form can deliver leads.`;
  }

  async function submitLead(form, msg) {
    const phone = ($('input[name="phone"]', form) || {}).value || '';
    const email = ($('input[name="email"]', form) || {}).value || '';
    const name = ($('input[name="name"]', form) || {}).value || '';
    if (!name.trim() || (!phone.trim() && !email.trim())) {
      msg.innerHTML = es
        ? 'Escriba su nombre y un teléfono o correo para que Zuda pueda responder.'
        : 'Enter your name and a phone number or email so Zuda can reply.';
      msg.style.color = '#a42828';
      msg.classList.add('show');
      return false;
    }

    const endpoint = form.getAttribute('action') || '/';
    let delivered = false;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      delivered = res.ok;
    } catch {
      delivered = false;
    }

    if (!delivered) {
      msg.innerHTML = failMessage(form);
      msg.style.color = '#a42828';
      msg.classList.add('show');
      return false;
    }

    msg.innerHTML = es
      ? 'Solicitud enviada. El equipo de Zuda Remodeling dará seguimiento. También puede llamar al (737) 278-8474.'
      : 'Request sent. Zuda Remodeling will follow up. You can also call (737) 278-8474.';
    msg.style.color = '#1b6539';
    msg.classList.add('show');
    form.reset();
    return true;
  }

  $$('form.lead-form, #quick-quote').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = $('.hf-msg', form) || $('.form-msg', form);
      if (!msg) return;
      await submitLead(form, msg);
    });
  });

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

  $$('.ba-v').forEach(ba => {
    const rng = $('input[type="range"]', ba);
    if (!rng) return;
    const sync = () => ba.style.setProperty('--p', `${rng.value}%`);
    rng.addEventListener('input', sync);
    sync();
  });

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

  $$('.fq').forEach(fq => {
    const btn = $('button', fq);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = fq.classList.contains('on');
      $$('.fq').forEach(x => {
        x.classList.remove('on');
        const b = $('button', x);
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        fq.classList.add('on');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
