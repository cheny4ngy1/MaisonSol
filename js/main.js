/* Maison Sol website behaviour. All content comes from js/config.js. */
(() => {
  'use strict';
  const C = window.SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = document.documentElement;
  const product = (id) => C.products.find((p) => p.id === id);
  const GROUP = Object.fromEntries(C.groups.map((g) => [g.id, g.label]));
  const unitShort = C.priceUnit === 'sqm' ? 'sq m' : 'sq ft';
  const unitLong = C.priceUnit === 'sqm' ? 'square metre' : 'square foot';
  const badge = '<span class="ph-badge" data-sample-badge title="Placeholder: edit in js/config.js">Sample</span>';
  if (!C.showSampleBadges) root.classList.add('no-badges');

  /* ------------------------------------------------------------ brand + logo */
  const MARK = `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <rect x="3" y="3" width="34" height="34" rx="2"/><path d="M3 15l8.5 5.5L20 15l8.5 5.5L37 15M3 25l8.5 5.5L20 25l8.5 5.5L37 25" stroke-linejoin="round"/></svg>`;
  const logoHTML = () => C.brand.logo
    ? `<img src="${esc(C.brand.logo)}" alt="${esc(C.brand.name)}" />`
    : `${MARK}<span><span class="logo__name">${esc(C.brand.name)}</span><span class="logo__sub">${esc(C.brand.tagline.split('&')[0].trim())}</span></span>`;
  $('#logo').innerHTML = logoHTML();
  $('#logo').setAttribute('aria-label', `${C.brand.name} - back to top`);
  $('#footer-logo').innerHTML = logoHTML();
  $$('[data-brand-name]').forEach((e) => (e.textContent = C.brand.name));
  $$('[data-brand-tagline]').forEach((e) => (e.textContent = C.brand.tagline));
  document.title = `${C.brand.name} | Premium Flooring Supply & Installation`;
  $('#year').textContent = new Date().getFullYear();
  $$('[data-unit]').forEach((e) => (e.textContent = `(per ${unitShort})`));
  $$('[data-unit-long]').forEach((e) => (e.textContent = unitLong));

  /* ------------------------------------------------------------ prices */
  const money = (n) => `${C.currency}${Number(n).toFixed(2)}`;
  const priceHTML = (n) => (n == null ? `<span class="price is-ph">${esc(C.currency)}XX.XX</span>` : `<span class="price">${money(n)}</span>`);
  const includesHTML = (i) => (i === 'installed' ? '<span class="tag tag--installed">Includes installation</span>'
    : i === 'materials' ? '<span class="tag tag--materials">Materials only</span>' : '<span class="tag">To be confirmed</span>');
  const anyPh = C.products.some((p) => p.price == null);

  /* ------------------------------------------------------------ products */
  const filters = $('#filters');
  filters.innerHTML = C.groups.map((g, i) => `<button class="chip" type="button" data-group="${g.id}" aria-pressed="${i === 0}">${esc(g.label)}</button>`).join('');
  $('#product-grid').innerHTML = C.products.map((p) => `
    <article class="card reveal" data-id="${p.id}" data-group="${p.group}">
      <button class="card__media" type="button" data-action="details" aria-label="View details: ${esc(p.name)}">
        <img src="img/p-${p.image}.webp" alt="${esc(p.name)}: a room with the floor in natural daylight" width="800" height="600" loading="lazy" />
      </button>
      <div class="card__body">
        <p class="card__cat">${esc(GROUP[p.group] || '')}</p>
        <h3>${esc(p.name)}</h3>
        <p class="card__short">${esc(p.short)}</p>
        <div class="finishes"><span class="finishes__label">Finishes${badge}</span>
          <ul aria-label="Available finishes">${p.finishes.map((f) => `<li class="sw" style="--c:${esc(f.c)}" title="${esc(f.n)}"></li>`).join('')}</ul></div>
        <div class="card__price"><span>From</span> ${priceHTML(p.price)} <span>per ${unitShort}</span>${p.price == null ? badge : ''}</div>
        <div class="card__actions">
          <button class="btn btn--ghost" type="button" data-action="details">View Details</button>
          <button class="btn btn--solid" type="button" data-action="quote">Get a Quote</button>
        </div>
      </div>
    </article>`).join('');
  if (anyPh) $('#shop-note').innerHTML = `Prices and finishes shown are <strong>editable placeholders</strong> until real figures are added in <code>js/config.js</code>. Final pricing is confirmed in your written quotation.`;
  else $('#shop-note').textContent = 'Final pricing is confirmed in your written quotation.';

  filters.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', filters).forEach((c) => c.setAttribute('aria-pressed', c === b ? 'true' : 'false'));
    const g = b.dataset.group;
    $$('.card').forEach((c) => c.classList.toggle('is-hidden', g !== 'all' && c.dataset.group !== g));
  });
  $('#product-grid').addEventListener('click', (e) => {
    const a = e.target.closest('[data-action]'); if (!a) return;
    const id = a.closest('.card').dataset.id;
    a.dataset.action === 'details' ? openProduct(id, a) : quoteFor(id);
  });

  /* ------------------------------------------------------------ product dialog */
  const dlg = $('#product-dialog');
  let dlgOpener = null, dlgId = null;
  const lockScroll = (on) => { root.style.overflow = on ? 'hidden' : ''; };
  function openProduct(id, opener) {
    const p = product(id); if (!p) return;
    dlgId = id; dlgOpener = opener || null;
    $('#pd-img').src = `img/p-${p.image}-lg.webp`; $('#pd-img').alt = `${p.name} installed in a sunlit room`;
    $('#pd-swatch').src = `img/s-${p.image}.webp`; $('#pd-swatch').alt = `Close-up of the ${p.name} surface texture`;
    $('#pd-cat').textContent = GROUP[p.group] || '';
    $('#pd-title').textContent = p.name;
    $('#pd-long').textContent = p.long;
    $('#pd-benefits').innerHTML = p.benefits.map((b) => `<li>${esc(b)}</li>`).join('');
    $('#pd-finishes').innerHTML = p.finishes.map((f) => `<li><span class="sw" style="--c:${esc(f.c)}"></span>${esc(f.n)}</li>`).join('');
    $('#pd-facts').innerHTML = `
      <dt>Price</dt><dd>${priceHTML(p.price)} per ${unitShort}${p.price == null ? badge : ''}</dd>
      <dt>Installation</dt><dd>${p.installPrice == null ? 'Quoted on request' : `${money(p.installPrice)} per ${unitShort}`}</dd>
      <dt>Price includes</dt><dd>${includesHTML(p.includes)}</dd>`;
    dlg.showModal(); lockScroll(true); dlg.scrollTop = 0;
  }
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  dlg.addEventListener('close', () => { lockScroll(false); dlgOpener?.focus?.({ preventScroll: true }); });
  $('#pd-quote').addEventListener('click', () => { const id = dlgId; dlg.close(); quoteFor(id); });

  /* ------------------------------------------------------------ pricing table */
  $('#pricing-table tbody').innerHTML = C.products.map((p) => `
    <tr>
      <td data-label="Type"><span class="name">${esc(p.name)}</span><span class="sub">${esc(GROUP[p.group])}</span></td>
      <td data-label="Price (${esc(unitShort)})"><span>${priceHTML(p.price)}${p.price == null ? badge : ''}</span></td>
      <td data-label="Material">${esc(p.short)}</td>
      <td data-label="Benefits"><ul>${p.benefits.slice(0, 3).map((b) => `<li>${esc(b)}</li>`).join('')}</ul></td>
      <td data-label="Installation">${p.installPrice == null ? '<span class="sub">Quoted on request</span>' : `${money(p.installPrice)} per ${unitShort}`}</td>
      <td data-label="Includes">${includesHTML(p.includes)}</td>
    </tr>`).join('');

  /* ------------------------------------------------------------ projects + lightbox */
  $('#gallery').innerHTML = C.projects.map((j, i) => `
    <button class="shot reveal" type="button" data-i="${i}" aria-label="Enlarge: ${esc(j.title)}">
      <img src="img/${j.img}.webp" alt="${esc(j.title)} with ${esc(j.floor.toLowerCase())} flooring" loading="lazy" width="900" height="600" />
      ${j.sample ? badge : ''}
      <span class="shot__cap"><strong>${esc(j.title)}</strong><span>${esc(j.floor)}</span></span>
    </button>`).join('');
  const lb = $('#lightbox');
  $('#gallery').addEventListener('click', (e) => {
    const b = e.target.closest('.shot'); if (!b) return;
    const j = C.projects[+b.dataset.i];
    $('#lb-img').src = `img/${j.img}-lg.webp`; $('#lb-img').alt = `${j.title} with ${j.floor.toLowerCase()} flooring`;
    $('#lb-cap').textContent = `${j.title} · ${j.floor}${j.sample ? ' · sample visualisation' : ''}`;
    lb.showModal(); lockScroll(true);
  });
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
  lb.addEventListener('close', () => lockScroll(false));

  /* ------------------------------------------------------------ about / contact / footer */
  const A = C.about;
  const stats = [[A.yearsExperience, 'Years of experience'], [A.projectsCompleted, 'Projects completed'], [A.googleRating, 'Average Google rating']].filter((s) => s[0] != null);
  $('#stats').innerHTML = stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const ct = C.contact;
  const phoneHref = (n) => 'tel:' + n.replace(/[^\d+]/g, '');
  const rows = [
    ['Phone', ct.phone ? `<a href="${phoneHref(ct.phone)}">${esc(ct.phone)}</a>` : null, 'Add your phone number'],
    ['WhatsApp', ct.whatsapp ? `<a href="https://wa.me/${ct.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener">Message us on WhatsApp</a>` : null, 'Add your WhatsApp number'],
    ['Email', ct.email ? `<a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>` : null, 'Add your email address'],
    ['Visit', ct.address ? esc(ct.address) : null, 'Add your showroom address'],
    ['Hours', ct.hours ? esc(ct.hours) : null, 'Add your opening hours'],
  ];
  $('#contact-list').innerHTML = rows.map(([k, v, ph]) => `<li><span class="k">${k}</span><span>${v ?? `<span class="unset">${ph}</span>`}</span></li>`).join('');
  $('#footer-contact').innerHTML = rows.filter((r) => r[1]).map((r) => `<span>${r[1]}</span>`).join('') || '<span class="unset">Contact details: add them in js/config.js</span>';
  // Interactive 3D sample: load the embedded room when the visitor nears the slide (it is a large scene)
  const sxFrame = $('#sx-frame'), sxIframe = $('#sx-iframe');
  let sxLoaded = false, sxVisible = false, sxTimer = 0;
  const loadSx = () => { if (sxLoaded) return; sxLoaded = true; sxIframe.src = ct.showroomUrl || './showroom/index.html'; };
  // The room renders on this page's main thread, so pause it whenever it is off-screen.
  const sxPause = () => { try { const s = sxIframe.contentWindow && sxIframe.contentWindow.showroom; if (s) s.paused = !sxVisible; } catch { /* cross-origin host: ignore */ } };
  sxIframe.addEventListener('load', sxPause);
  if ('IntersectionObserver' in window) {
    // start loading only when the visitor lingers near the slide (not while scrolling past it)
    new IntersectionObserver((en) => {
      const near = en[0].isIntersecting;
      clearTimeout(sxTimer);
      if (near && !sxLoaded) sxTimer = setTimeout(loadSx, 700);
    }, { rootMargin: '500px 0px' }).observe(sxFrame);
    new IntersectionObserver((en) => { sxVisible = en[0].isIntersecting; sxPause(); }, { threshold: 0.05 }).observe(sxFrame);
  } else { sxVisible = true; loadSx(); }
  $('#sx-tap').setAttribute('aria-label', 'Tap to explore the 3D room');
  $('#sx-tap').addEventListener('click', () => {
    sxFrame.classList.add('is-active'); sxIframe.focus();
    try { sxIframe.contentDocument.getElementById('enter-btn').click(); } catch { /* the room's own prompt handles it */ }   // same tap also dismisses the room's "Tap to explore"
  });
  $('#sx-exit').addEventListener('click', () => sxFrame.classList.remove('is-active'));
  const more = $('#rev-more');
  if (ct.reviewsUrl) more.href = ct.reviewsUrl;
  else { more.classList.add('is-unset'); more.setAttribute('aria-disabled', 'true'); more.tabIndex = -1; more.title = 'Add your review page link in js/config.js'; more.textContent = 'Read More Reviews (link not set)'; }
  if (A.yearsExperience != null || A.projectsCompleted != null) { $('[data-about-placeholder]').hidden = true; }

  /* ------------------------------------------------------------ FAQ */
  $('#faq-list').innerHTML = C.faqs.map((f, i) => `<details class="qa"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="qa__a">${esc(f.a)}</div></details>`).join('');
  $('#faq-list').addEventListener('toggle', (e) => {
    if (e.target.open) $$('.qa', $('#faq-list')).forEach((d) => { if (d !== e.target) d.open = false; });
  }, true);

  /* ------------------------------------------------------------ reviews carousel */
  const star = (on) => `<svg viewBox="0 0 24 24" class="${on ? '' : 'off'}" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17.4 6 20.7l1.3-6.6-4.9-4.6 6.7-.8z"/></svg>`;
  const track = $('#rev-track');
  track.innerHTML = C.reviews.map((r) => r.placeholder
    ? `<article class="rev rev--ph"><div class="stars" role="img" aria-label="Rating placeholder">${[1, 2, 3, 4, 5].map(() => star(false)).join('')}</div>
        <blockquote>Your customer’s own words will appear here. Add a genuine testimonial, with their permission, in <code>js/config.js</code>.</blockquote>
        <footer><strong>Customer name</strong><span>Source and date ${badge}</span></footer></article>`
    : `<article class="rev"><div class="stars" role="img" aria-label="${+r.rating} out of 5 stars">${[1, 2, 3, 4, 5].map((n) => star(n <= r.rating)).join('')}</div>
        <blockquote>“${esc(r.text)}”</blockquote>
        <footer><strong>${esc(r.name || 'Customer')}</strong><span>${esc([r.source, r.date].filter(Boolean).join(' · '))}</span></footer></article>`).join('');
  if (C.reviews.some((r) => r.placeholder)) $('#rev-note').innerHTML = 'These cards are <strong>sample placeholders</strong>. No reviews or ratings have been invented. Replace them with genuine, permitted customer testimonials.';
  const prev = $('#rev-prev'), next = $('#rev-next');
  const step = () => track.clientWidth * 0.92;
  const sync = () => { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  window.addEventListener('resize', sync); sync();

  /* ------------------------------------------------------------ header / drawer / nav state */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('header--solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const drawer = $('#drawer'), burger = $('#burger');
  function setDrawer(open) {
    drawer.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    lockScroll(open);
    if (open) $('a', drawer).focus({ preventScroll: true }); else burger.focus({ preventScroll: true });
  }
  burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || e.target.closest('a')) setDrawer(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false); });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (m) => { if (m.matches && drawer.classList.contains('is-open')) setDrawer(false); });

  // highlight the nav link of the section under the header (nothing for sections that are not in the nav)
  const navLinks = $$('.nav__link');
  const allSecs = $$('main > section[id]');
  let tick = false;
  const markActive = () => {
    tick = false;
    const probe = window.scrollY + window.innerHeight * 0.35;
    let cur = allSecs[0];
    allSecs.forEach((s) => { if (s.offsetTop <= probe) cur = s; });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + cur.id));
  };
  window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(markActive); } }, { passive: true });
  markActive();

  /* ------------------------------------------------------------ reveal */
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-in'); ro.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; ro.observe(el); });
  } else $$('.reveal').forEach((el) => el.classList.add('is-in'));

  /* ================================================================ ENQUIRY FORM */
  const form = $('#enquiry');
  const flooringSel = $('#f-flooring');
  flooringSel.innerHTML = '<option value="">Select…</option>' + C.products.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('') + '<option value="not-sure">Not sure yet: advise me</option>';
  $('#f-unit').value = C.defaultAreaUnit === 'sqm' ? 'sq m' : 'sq ft';

  function quoteFor(id) {
    const p = product(id); if (!p) return;
    flooringSel.value = id; $('#quoted-product').value = p.name;
    $('#quoted-name').textContent = p.name; $('#quoted').hidden = false;
    clearError(flooringSel);
    goContact();
  }
  $('#quoted-clear').addEventListener('click', () => { $('#quoted').hidden = true; $('#quoted-product').value = ''; flooringSel.value = ''; });
  flooringSel.addEventListener('change', () => { if ($('#quoted-product').value && product(flooringSel.value)?.name !== $('#quoted-product').value) { $('#quoted').hidden = true; $('#quoted-product').value = ''; } });
  function goContact() {
    $('#contact').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => { const t = form.hidden ? null : ($('#f-name').value ? $('#f-phone') : $('#f-name')); t?.focus({ preventScroll: true }); }, 700);
  }

  // live area hint
  const areaEl = $('#f-area'), unitEl = $('#f-unit'), hint = $('#area-hint');
  const updateHint = () => {
    const v = parseFloat(areaEl.value);
    if (!(v > 0)) { hint.textContent = ''; return; }
    hint.textContent = unitEl.value === 'sq ft' ? `≈ ${(v / 10.7639).toFixed(1)} sq m` : `≈ ${(v * 10.7639).toFixed(0)} sq ft`;
  };
  areaEl.addEventListener('input', updateHint); unitEl.addEventListener('change', updateHint);

  // backend probe: be honest if nothing can receive the form
  const banner = $('#form-banner');
  const setBanner = (html) => { banner.innerHTML = html; banner.hidden = !html; };
  let backendOK = true;
  (async () => {
    if (!C.formEndpoint) {
      backendOK = false;
      setBanner('<strong>Enquiry form not connected.</strong> No submission method is configured, so nothing can be sent yet. Set <code>formEndpoint</code> in <code>js/config.js</code>.');
    } else if (C.formEndpoint === '/api/enquiry') {
      try { const r = await fetch('/api/health', { cache: 'no-store' }); backendOK = r.ok && (await r.json()).ok === true; } catch { backendOK = false; }
      if (!backendOK) setBanner('<strong>Preview mode.</strong> This copy of the site isn’t connected to the enquiry server, so submitting will <em>not</em> send anything. Run <code>Start-Website.bat</code> (saves enquiries on your computer) or set a form service in <code>js/config.js</code>.');
    }
  })();

  // photos
  const MAX_FILES = 6, MAX_BYTES = 8 * 1024 * 1024;
  let photos = [];
  const thumbs = $('#thumbs'), photoErr = $('#e-photos');
  const okType = (f) => /^image\/(jpeg|png|webp|heic)$/.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name);
  function addFiles(list) {
    const msgs = [];
    for (const f of list) {
      if (photos.length >= MAX_FILES) { msgs.push(`Only ${MAX_FILES} photos can be attached.`); break; }
      if (!okType(f)) { msgs.push(`“${f.name}” isn’t a supported image (use JPG, PNG, WebP or HEIC).`); continue; }
      if (f.size > MAX_BYTES) { msgs.push(`“${f.name}” is larger than 8 MB.`); continue; }
      if (photos.some((p) => p.name === f.name && p.size === f.size)) continue;
      photos.push(f);
    }
    photoErr.textContent = msgs.join(' ');
    renderThumbs();
  }
  function renderThumbs() {
    thumbs.innerHTML = '';
    photos.forEach((f, i) => {
      const li = document.createElement('li');
      const isHeic = /heic/i.test(f.type + f.name);
      li.innerHTML = `${isHeic ? '' : `<img alt="" src="${URL.createObjectURL(f)}" />`}<span class="fn">${esc(f.name)}</span><button type="button" aria-label="Remove ${esc(f.name)}">×</button>`;
      li.querySelector('button').addEventListener('click', () => { photos.splice(i, 1); photoErr.textContent = ''; renderThumbs(); });
      thumbs.appendChild(li);
    });
  }
  const fileInput = $('#f-photos'), drop = $('#drop');
  fileInput.addEventListener('change', () => { addFiles([...fileInput.files]); fileInput.value = ''; });
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => addFiles([...e.dataTransfer.files]));

  // validation
  const radioVal = (n) => (form.querySelector(`input[name="${n}"]:checked`) || {}).value || '';
  const V = [
    { id: 'f-name', label: 'Full name', test: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : '') },
    { id: 'f-phone', label: 'Phone number', test: (v) => { const d = v.replace(/\D/g, ''); return !v.trim() ? 'Please enter a phone number so we can reach you.' : (d.length < 8 || d.length > 15 || /[^\d+\-\s()]/.test(v)) ? 'Enter a valid phone number (8 to 15 digits, e.g. +65 9123 4567).' : ''; } },
    { id: 'f-email', label: 'Email address', test: (v) => (!v.trim() ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'That email address doesn’t look right. Check for typos.' : '') },
    { radio: 'contact_method', label: 'Preferred contact method', test: () => (radioVal('contact_method') ? '' : 'Please choose how you’d like us to contact you.') },
    { id: 'f-property', label: 'Property type', test: (v) => (v ? '' : 'Please select your property type.') },
    { id: 'f-location', label: 'Property location', test: (v) => (v.trim().length < 2 ? 'Please tell us the area or postal code of the property.' : '') },
    { id: 'f-area', label: 'Area size', test: (v) => { const n = parseFloat(v); return !v ? 'Please enter the approximate floor area.' : !(n > 0) ? 'Area must be greater than zero.' : n > 100000 ? 'That area looks too large. Please check the number and unit.' : ''; } },
    { id: 'f-rooms', label: 'Number of rooms', test: (v) => { const n = Number(v); return !v ? 'Please enter the number of rooms or spaces.' : (!Number.isInteger(n) || n < 1 || n > 99) ? 'Enter a whole number between 1 and 99.' : ''; } },
    { id: 'f-flooring', label: 'Flooring type', test: (v) => (v ? '' : 'Please choose the flooring you’re interested in (or “Not sure yet”).') },
    { radio: 'installation_required', label: 'Installation', test: () => (radioVal('installation_required') ? '' : 'Please tell us whether you need installation.') },
    { radio: 'remove_existing', label: 'Existing flooring removal', test: () => (radioVal('remove_existing') ? '' : 'Please answer whether existing flooring needs removing.') },
    { radio: 'floor_level', label: 'Floor level', test: () => (radioVal('floor_level') ? '' : 'Please tell us if the floor is level and ready (or “Not sure”).') },
    { radio: 'site_measurement', label: 'Site measurement', test: () => (radioVal('site_measurement') ? '' : 'Please tell us if you need a site measurement.') },
    { id: 'f-consent', label: 'Consent', test: () => ($('#f-consent').checked ? '' : 'Please tick the box so we can contact you about this enquiry.') },
  ];
  const errEl = (v) => $('#e-' + (v.id || v.radio));
  const fieldOf = (v) => (v.id ? $('#' + v.id) : form.querySelector(`input[name="${v.radio}"]`)).closest('.field');
  function runOne(v) {
    const val = v.id ? ($('#' + v.id).type === 'checkbox' ? '' : $('#' + v.id).value) : '';
    const msg = v.test(val);
    const f = fieldOf(v), e = errEl(v);
    f.classList.toggle('is-invalid', !!msg);
    if (e) e.textContent = msg;
    if (v.id) { const el = $('#' + v.id); msg ? (el.setAttribute('aria-invalid', 'true'), e && el.setAttribute('aria-describedby', e.id)) : (el.removeAttribute('aria-invalid'), el.removeAttribute('aria-describedby')); }
    return msg;
  }
  function clearError(el) { const v = V.find((x) => x.id === el.id); if (v) runOne(v); }
  let attempted = false;
  form.addEventListener('input', (e) => { if (attempted) { const v = V.find((x) => x.id === e.target.id || x.radio === e.target.name); v && runOne(v); } });
  form.addEventListener('change', (e) => { const v = V.find((x) => x.id === e.target.id || x.radio === e.target.name); if (v && (attempted || e.target.type === 'radio')) runOne(v); });
  form.addEventListener('focusout', (e) => { const v = V.find((x) => x.id === e.target.id); if (v && e.target.value) runOne(v); });

  const errsum = $('#errsum');
  function showErrors(list) {
    if (!list.length) { errsum.hidden = true; errsum.innerHTML = ''; return; }
    errsum.innerHTML = `Please fix ${list.length === 1 ? 'this' : `these ${list.length}`} before submitting:<ul>${list.map((x) => `<li><a href="#${x.focusId}" data-f="${x.focusId}">${esc(x.label)}</a>: ${esc(x.msg)}</li>`).join('')}</ul>`;
    errsum.hidden = false;
  }
  errsum.addEventListener('click', (e) => { const a = e.target.closest('[data-f]'); if (!a) return; e.preventDefault(); const t = document.getElementById(a.dataset.f); t?.scrollIntoView({ block: 'center' }); t?.focus({ preventScroll: true }); });

  const submitBtn = $('#submit');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    attempted = true;
    const problems = [];
    V.forEach((v) => { const msg = runOne(v); if (msg) problems.push({ label: v.label, msg, focusId: v.id || form.querySelector(`input[name="${v.radio}"]`).id || (form.querySelector(`input[name="${v.radio}"]`).id = 'r-' + v.radio) }); });
    showErrors(problems);
    if (problems.length) { errsum.scrollIntoView({ block: 'center', behavior: 'smooth' }); errsum.focus({ preventScroll: true }); return; }
    if (form.website.value) return; // honeypot (bots)

    if (!C.formEndpoint) { showErrors([{ label: 'Not connected', msg: 'No submission method is configured, so your enquiry has NOT been sent. Please contact us directly.', focusId: 'f-name' }]); return; }
    const fd = new FormData(form);
    fd.delete('photos'); fd.delete('website');
    photos.forEach((f) => fd.append('photos', f, f.name));
    fd.append('submitted_from', location.href);
    fd.append('submitted_at', new Date().toISOString());
    submitBtn.classList.add('is-busy'); $('.btn__label', submitBtn).textContent = 'Sending…';
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 90000);
    try {
      const res = await fetch(C.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: ctl.signal });
      let data = {}; try { data = await res.json(); } catch { /* non-JSON body */ }
      if (!res.ok || data.ok === false || data.success === false) throw new Error(data.error || data.message || `The server replied with status ${res.status}.`);
      showSuccess(data.id);
    } catch (err) {
      const offline = err.name === 'AbortError' ? 'The request timed out.' : err.message || 'The enquiry could not be sent.';
      const alt = [ct.phone && `call ${esc(ct.phone)}`, ct.email && `email ${esc(ct.email)}`].filter(Boolean).join(' or ');
      showErrors([{ label: 'Not sent', msg: `Your enquiry has NOT been sent. ${offline} Please try again${alt ? ` or ${alt}` : ''}.`, focusId: 'submit' }]);
    } finally {
      clearTimeout(to); submitBtn.classList.remove('is-busy'); $('.btn__label', submitBtn).textContent = 'Submit Enquiry';
    }
  });

  function showSuccess(id) {
    const m = radioVal('contact_method');
    $('#result-text').textContent = `We’ll review your project details${photos.length ? ' and photos' : ''} and get in touch${m ? ` by ${m.toLowerCase()}` : ''} to arrange the next step.${id ? ` Your reference is ${id}.` : ''}`;
    form.hidden = true; banner.hidden = true; $('#result').hidden = false;
    $('#result').focus({ preventScroll: true });
    $('#formcard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#result-again').addEventListener('click', () => {
    form.reset(); photos = []; renderThumbs(); attempted = false; showErrors([]);
    $$('.is-invalid', form).forEach((f) => f.classList.remove('is-invalid')); $$('.err', form).forEach((e) => (e.textContent = ''));
    $('#quoted').hidden = true; $('#f-unit').value = C.defaultAreaUnit === 'sqm' ? 'sq m' : 'sq ft'; updateHint();
    form.hidden = false; $('#result').hidden = true; if (!backendOK) banner.hidden = false; $('#f-name').focus();
  });

  /* "Request a Quote" (pricing) and any [data-cta=quote] simply go to the form */
  $$('[data-cta="quote"]').forEach((a) => a.addEventListener('click', () => setTimeout(goContact, 0)));
  $$('[data-cta="contact"]').forEach((a) => a.addEventListener('click', () => setTimeout(goContact, 0)));

  // expose for tests
  window.__site = { openProduct, quoteFor, product };
})();
