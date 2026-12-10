/* Shared helpers */
(function () {
  const D = window.SITE_DATA;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }
  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.setAttribute('href', value);
  }

  /* Header / footer common */
  function initCommon() {
    // Brand
    $$('.js-brand-name').forEach(el => { el.textContent = D.brand.name; });
    $$('.js-brand-meta').forEach(el => { el.textContent = `${D.brand.role} · ${D.brand.city}`; });
    $$('.js-phone').forEach(el => { el.textContent = D.contacts.phone; el.setAttribute('href', `tel:${D.contacts.phoneTel}`); });
    $$('.js-phone-text').forEach(el => { el.textContent = D.contacts.phone; });
    $$('.js-email').forEach(el => { el.textContent = D.contacts.email; el.setAttribute('href', `mailto:${D.contacts.email}`); });
    $$('.js-address').forEach(el => { el.textContent = D.contacts.address; });
    $$('.js-schedule').forEach(el => { el.textContent = D.contacts.schedule; });
    $$('.js-city').forEach(el => { el.textContent = D.brand.city; });
    $$('.js-tg').forEach(el => { el.setAttribute('href', D.contacts.telegram); el.textContent = D.contacts.telegramLabel || 'Telegram'; });
    $$('.js-wa').forEach(el => { el.setAttribute('href', D.contacts.whatsapp); el.textContent = D.contacts.whatsappLabel || 'WhatsApp'; });
    $$('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

    // Mobile menu
    const toggle = $('.menu-toggle');
    const nav = $('#site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
      });
      nav.addEventListener('click', (e) => {
        const a = e.target.closest('a');
        if (a) {
          toggle.setAttribute('aria-expanded', 'false');
          nav.classList.remove('is-open');
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
          toggle.setAttribute('aria-expanded', 'false');
          nav.classList.remove('is-open');
          toggle.focus();
        }
      });
    }

    // Active nav
    const path = location.pathname.replace(/\/$/, '') || '/index.html';
    $$('.nav-links a[href]').forEach(a => {
      const href = a.getAttribute('href');
      if (!href) return;
      const normalized = href.replace(/^\.\//, '').replace(/\/$/, '');
      const current = path.split('/').pop() || 'index.html';
      const isHome = (current === '' || current === 'index.html') && (normalized === 'index.html' || normalized === './index.html' || normalized === '/');
      const match = normalized === current || (normalized !== 'index.html' && current === normalized);
      if (match || isHome && (normalized === 'index.html')) a.setAttribute('aria-current', 'page');
    });

    // Contact links in footer/header
    const tel = `tel:${D.contacts.phoneTel}`;
    $$('.js-tel-href').forEach(el => el.setAttribute('href', tel));
    $$('.js-mail-href').forEach(el => el.setAttribute('href', `mailto:${D.contacts.email}`));

    // Analytics hooks (data attributes)
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'phone_click' } }));
      if (href.includes('t.me') || href.includes('wa.me') || href.includes('whatsapp')) {
        window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'messenger_click' } }));
      }
    });
  }
  /* Home rendering */
  function renderHome() {
    if (!document.body.dataset.page || document.body.dataset.page !== 'home') return;

    setText('hero-eyebrow', `${D.brand.role} · ${D.brand.city} · ${D.brand.experience}`);
    setText('hero-title', D.brand.heroTitle);
    setText('hero-lead', D.brand.heroLead);
    const photo = $('#hero-photo');
    if (photo) { photo.src = D.brand.photo; photo.alt = D.brand.photoAlt; }
    setText('hero-badge-strong', D.brand.experience);
    setText('hero-badge-text', D.brand.statusNote);

    // Trust
    const trust = $('#trust-grid');
    if (trust) {
      trust.innerHTML = D.trustPoints.map(t => `
        <div class="trust-item">
          <strong>${esc(t.title)}</strong>
          <p>${esc(t.text)}</p>
        </div>`).join('');
    }

    // Services
    const services = $('#services-grid');
    if (services) {
      services.innerHTML = D.services.map(s => `
        <article class="card service-card">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.short)}</p>
          <p class="price-tag">${esc(s.priceFrom)}</p>
          <a class="card-link" href="services/${esc(s.slug)}.html">Подробнее об услуге</a>
        </article>`).join('');
    }

    // Prices preview
    const pricePreview = $('#price-preview');
    if (pricePreview) {
      const items = D.prices.groups.flatMap(g => g.items).slice(0, 6);
      pricePreview.innerHTML = items.map(item => `
        <div class="price-row">
          <div class="price-name">${esc(item.name)}</div>
          <div class="price-value">${esc(item.price)}</div>
          <div class="price-includes">${esc(item.includes)}</div>
        </div>`).join('');
    }

    // Process
    const process = $('#process-grid');
    if (process) {
      process.innerHTML = D.process.map((p, i) => `
        <div class="step">
          <span class="step-num">0${i + 1}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.text)}</p>
        </div>`).join('');
    }

    // About
    setText('about-name', D.brand.name);
    setText('about-spec', D.brand.specialization);
    setText('about-status', D.brand.statusNote);
    const aboutPhoto = $('#about-photo');
    if (aboutPhoto) { aboutPhoto.src = D.brand.photo; aboutPhoto.alt = D.brand.photoAlt; }
    const aboutList = $('#about-list');
    if (aboutList) {
      const items = [
        `${D.brand.experience} практики`,
        `Город: ${D.brand.city}`,
        `Специализация: ${D.brand.specialization}`,
        'Работа по договору с фиксацией объёма и стоимости',
        'Конфиденциальность и понятная коммуникация',
        'TODO: добавить образование, членство в палате/партнёрстве, публикации (если есть)'
      ];
      aboutList.innerHTML = items.map(i => `<li>${esc(i)}</li>`).join('');
    }

    // Cases
    const cases = $('#cases-grid');
    if (cases) {
      cases.innerHTML = D.cases.map(c => `
        <article class="card case-card">
          <span class="case-label">Пример из практики</span>
          <h3>${esc(c.title)}</h3>
          <dl>
            <div class="case-block"><dt>Ситуация</dt><dd>${esc(c.situation)}</dd></div>
            <div class="case-block"><dt>Что сделали</dt><dd>${esc(c.action)}</dd></div>
            <div class="case-block"><dt>Результат</dt><dd>${esc(c.result)}</dd></div>
          </dl>
        </article>`).join('');
    }

    // Reviews
    const reviewsSection = $('#reviews');
    const reviewsGrid = $('#reviews-grid');
    if (reviewsSection && reviewsGrid) {
      if (!D.reviews || D.reviews.length === 0) {
        reviewsSection.style.display = 'none';
      } else {
        reviewsGrid.innerHTML = D.reviews.map(r => `
          <figure class="card">
            <blockquote><p>${esc(r.text)}</p></blockquote>
            <figcaption class="card-meta"><strong>${esc(r.name)}</strong> · ${esc(r.source)}</figcaption>
          </figure>`).join('');
      }
    }

    // FAQ
    const faq = $('#faq-list');
    if (faq) {
      faq.innerHTML = D.faq.map(item => `
        <details class="faq-item">
          <summary>${esc(item.q)}</summary>
          <div class="faq-answer"><p>${esc(item.a)}</p></div>
        </details>`).join('');
    }

    // Contact block
    renderContactBlock('');
  }
  function renderContactBlock(prefix) {
    const p = prefix ? prefix + '-' : '';
    const phoneEls = $$(`[data-bind="phone"]`);
    phoneEls.forEach(el => { el.textContent = D.contacts.phone; if (el.tagName === 'A') el.href = `tel:${D.contacts.phoneTel}`; });
    const emailEls = $$(`[data-bind="email"]`);
    emailEls.forEach(el => { el.textContent = D.contacts.email; if (el.tagName === 'A') el.href = `mailto:${D.contacts.email}`; });
    const addr = $$(`[data-bind="address"]`);
    addr.forEach(el => el.textContent = D.contacts.address);
    const sched = $$(`[data-bind="schedule"]`);
    sched.forEach(el => el.textContent = D.contacts.schedule);
    const note = $$(`[data-bind="address-note"]`);
    note.forEach(el => el.textContent = D.contacts.addressNote);
    const tg = $$(`[data-bind="telegram"]`);
    tg.forEach(el => { el.href = D.contacts.telegram; });
    const wa = $$(`[data-bind="whatsapp"]`);
    wa.forEach(el => { el.href = D.contacts.whatsapp; });

    // Requisites
    const req = $('#requisites-list');
    if (req && D.contacts.requisites) {
      req.innerHTML = D.contacts.requisites.map(r => `<li>${esc(r)}</li>`).join('');
    }
  }

  /* Prices page */
  function renderPricesPage() {
    if (document.body.dataset.page !== 'prices') return;
    const root = $('#prices-root');
    if (!root) return;
    root.innerHTML = D.prices.groups.map(g => `
      <section class="price-group">
        <h3>${esc(g.title)}</h3>
        ${g.items.map(item => `
          <div class="price-row">
            <div class="price-name">${esc(item.name)}</div>
            <div class="price-value">${esc(item.price)}</div>
            <div class="price-includes">${esc(item.includes)}</div>
          </div>`).join('')}
      </section>`).join('') + `
      <div class="price-note-box">
        <p><strong>Как формируется цена:</strong> ${esc(D.prices.note)}</p>
        <p><strong>Оплачивается отдельно:</strong> ${esc(D.prices.extra)}</p>
      </div>`;
  }

  /* Service page */
  function renderServicePage() {
    if (document.body.dataset.page !== 'service') return;
    const slug = document.body.dataset.service;
    const s = D.services.find(x => x.slug === slug);
    if (!s) {
      const main = $('#service-main');
      if (main) main.innerHTML = '<p>Услуга не найдена. <a class="text-link" href="../index.html#services">Вернуться к услугам</a>.</p>';
      return;
    }
    document.title = s.metaTitle;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', s.metaDescription);
    const canonical = $('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', `${D.contacts.siteUrl}/services/${s.slug}.html`);

    setText('service-title', s.title);
    setText('service-lead', s.short);
    setText('service-audience', s.audience);
    setText('service-price', s.priceFrom);
    setText('service-price-note', s.priceNote);
    setText('service-timeline', s.timeline);
    setText('bc-service', s.title);

    const includes = $('#service-includes');
    if (includes) includes.innerHTML = s.includes.map(i => `<li>${esc(i)}</li>`).join('');
    const process = $('#service-process');
    if (process) process.innerHTML = s.process.map((p, i) => `
      <div class="step">
        <span class="step-num">0${i + 1}</span>
        <h3>${esc(p)}</h3>
      </div>`).join('');
    const faq = $('#service-faq');
    if (faq) faq.innerHTML = s.faq.map(item => `
      <details class="faq-item">
        <summary>${esc(item.q)}</summary>
        <div class="faq-answer"><p>${esc(item.a)}</p></div>
      </details>`).join('');

    // Service nav
    const nav = $('#service-nav');
    if (nav) {
      nav.innerHTML = D.services.map(x => `
        <li><a class="text-link" href="${esc(x.slug)}.html" ${x.slug === slug ? 'aria-current="page" style="font-weight:700;color:var(--ink);"' : ''}>${esc(x.title)}</a></li>
      `).join('');
    }

    // JSON-LD service
    const ld = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": s.title,
      "description": s.short,
      "provider": { "@type": "LegalService", "name": D.brand.name, "areaServed": D.brand.city },
      "areaServed": D.brand.city,
      "offers": { "@type": "Offer", "priceCurrency": "RUB", "description": s.priceNote }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  /* Contact page */
  function renderContactsPage() {
    if (document.body.dataset.page !== 'contacts') return;
    renderContactBlock('');
  }
  /* Form */
  function initForm() {
    const form = document.getElementById('lead-form');
    if (!form) return;
    const status = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    function showStatus(msg, type) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + (type === 'error' ? 'is-error' : 'is-success');
    }
    function clearStatus() {
      if (!status) return;
      status.textContent = '';
      status.className = 'form-status';
    }
    function setError(input, msg) {
      const field = input.closest('.field') || input.closest('.checkbox-field');
      if (field) field.classList.toggle('has-error', !!msg);
      let err = field ? field.querySelector('.field-error') : null;
      if (err) err.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }

    function validate() {
      let ok = true;
      const name = form.querySelector('[name="name"]');
      const phone = form.querySelector('[name="phone"]');
      const message = form.querySelector('[name="message"]');
      const consent = form.querySelector('[name="consent"]');

      const nameVal = name.value.trim();
      if (nameVal.length < 2) { setError(name, 'Укажите имя.'); ok = false; } else setError(name, '');

      const phoneVal = phone.value.trim();
      const digits = phoneVal.replace(/\D/g, '');
      if (digits.length < 7 && !/@/.test(phoneVal)) {
        setError(phone, 'Укажите телефон или мессенджер для связи.');
        ok = false;
      } else setError(phone, '');

      const msgVal = message.value.trim();
      if (msgVal.length < 10) { setError(message, 'Коротко опишите вопрос (хотя бы пару слов).'); ok = false; } else setError(message, '');

      if (!consent.checked) {
        setError(consent, 'Нужно согласие на обработку данных, чтобы отправить заявку.');
        ok = false;
      } else setError(consent, '');

      return ok;
    }

    form.addEventListener('input', (e) => {
      const t = e.target;
      if (t.name) {
        const field = t.closest('.field') || t.closest('.checkbox-field');
        if (field) field.classList.remove('has-error');
        const err = field ? field.querySelector('.field-error') : null;
        if (err) err.textContent = '';
        t.removeAttribute('aria-invalid');
        clearStatus();
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearStatus();
      if (!validate()) {
        showStatus('Проверьте поля формы — нужно исправить отмеченные пункты.', 'error');
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const endpoint = D.contacts.formEndpoint || '';
      const isPlaceholder = !endpoint || endpoint.includes('XXXXXXXX');

      if (isPlaceholder) {
        // Fallback: mailto
        const name = form.querySelector('[name="name"]').value.trim();
        const phone = form.querySelector('[name="phone"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();
        const subject = `Заявка с сайта — ${name}`;
        const body = `Имя: ${name}\nКонтакт: ${phone}\n\nВопрос:\n${message}\n\n— Отправлено с сайта`;
        const mailto = `mailto:${D.contacts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        showStatus('Открываю почту для отправки заявки. Если не открылось — напишите напрямую по email или в мессенджер.', 'success');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';
      try {
        const formData = new FormData(form);
        formData.append('_subject', 'Заявка на консультацию с сайта');
        const res = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name: 'form_submit' } }));
          window.location.href = form.dataset.thanks || 'thanks.html';
          return;
        }
        const data = await res.json().catch(() => ({}));
        const msg = data && data.errors ? data.errors.map(x => x.message).join(', ') : 'Не удалось отправить форму. Попробуйте ещё раз или напишите в мессенджер.';
        showStatus(msg, 'error');
      } catch (err) {
        showStatus('Ошибка соединения. Проверьте интернет или свяжитесь по телефону/в мессенджере.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';
      }
    });
  }

  function init() {
    initCommon();
    renderHome();
    renderPricesPage();
    renderServicePage();
    renderContactsPage();
    renderContactBlock('');
    initForm();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
