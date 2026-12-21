/**
 * ╔══════════════════════════════════════════════════════╗
 * ║              MAIN SCRIPT                            ║
 * ║  Reads SITE_CONFIG and renders the entire page.     ║
 * ║  Do not put content here — edit config/site.config  ║
 * ╚══════════════════════════════════════════════════════╝
 */

/* ─── Safe storage (private mode / blocked storage) ──── */
const store = {
  get(k)    { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch { /* ignore */ } },
}

/* ─── Expand / collapse hook ─────────────────────────── */
function makeExpandable(card) {
  const btn  = card.querySelector('.expand-btn')
  const body = card.querySelector('.expand-body')
  if (!btn || !body) return
  const label = btn.querySelector('.expand-label')

  btn.setAttribute('aria-expanded', 'false')
  body.inert = true

  btn.addEventListener('click', () => {
    const open = card.classList.toggle('expanded')
    btn.setAttribute('aria-expanded', String(open))
    body.inert = !open
    if (label) label.textContent = open ? btn.dataset.less : btn.dataset.more
    body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px'
    body.style.opacity   = open ? '1' : '0'
  })
}
/* keep open panels the right height when the viewport changes */
function initExpandResize() {
  window.addEventListener('resize', () => {
    document.querySelectorAll('.expanded .expand-body').forEach(b => {
      b.style.maxHeight = b.scrollHeight + 'px'
    })
  }, { passive: true })
}

/* ─── Scroll-fade observer ───────────────────────────── */
function initScrollFade() {
  const items = document.querySelectorAll('.sf')
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'))
    return
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.sf:not(.in)'))
        const idx = siblings.indexOf(entry.target)
        setTimeout(() => entry.target.classList.add('in'), Math.min(idx * 80, 400))
        io.unobserve(entry.target)
      }
    })
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
  items.forEach(el => io.observe(el))
}

/* ─── Active nav observer ────────────────────────────── */
function initActiveNav() {
  if (!('IntersectionObserver' in window)) return
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'))
        document.querySelectorAll(`.nav-link[data-section="${e.target.id}"]`)
                .forEach(l => l.classList.add('active'))
      }
    }),
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  )
  document.querySelectorAll('section[id]').forEach(s => io.observe(s))
}

/* ─── Smooth scroll helper ───────────────────────────────
   NB: must NOT be named `scrollTo` — a global function with that
   name replaces window.scrollTo and the call below would recurse
   into itself instead of scrolling.                           */
function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}

/* ─── Icons ──────────────────────────────────────────── */
const svg = (inner, size = 16, extra = '') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`

const ICONS = {
  sun:   svg('<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'),
  moon:  svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
  linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.27c-.97 0-1.75-.79-1.75-1.77s.78-1.77 1.75-1.77 1.75.79 1.75 1.77-.78 1.77-1.75 1.77zm13.5 11.27h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.7h-3v-10h2.88v1.36h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59v5.61z"/></svg>`,
  github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
  chevron:  svg('<polyline points="6 9 12 15 18 9"/>', 14, 'class="chevron-icon"'),
  email:    svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
  externalLink: svg('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>', 13),
  expand:   svg('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>'),
  info:     svg('<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>', 15),
  /* flow-step icons (24 px grid, drawn by hand) */
  conveyor: svg('<rect x="2" y="14" width="20" height="5" rx="2.5"/><circle cx="6" cy="16.5" r=".8"/><circle cx="18" cy="16.5" r=".8"/><path d="M6 14v-4h4v4M13 14v-6h4v6"/>', 28),
  scan:     svg('<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><line x1="3" y1="12" x2="21" y2="12"/>', 28),
  shred:    svg('<path d="M4 4h16l-6 8v7l-4 2v-9z"/>', 28),
  robot:    svg('<path d="M4 21h8"/><path d="M8 21v-6l5-5"/><path d="M13 10l4-5"/><path d="M17 5l3 1M17 5l1 3"/><circle cx="13" cy="10" r="1.2"/>', 28),
  extruder: svg('<rect x="2" y="7" width="11" height="9" rx="2"/><path d="M13 11.5h4"/><circle cx="19.5" cy="11.5" r="2.5"/><path d="M5 16v3M10 16v3"/>', 28),
}

/* ─── Render helpers ─────────────────────────────────── */
const fullName = () => SITE_CONFIG.identity.name + (SITE_CONFIG.identity.nameAccent || '')
const brandHtml = () => {
  const { name, nameAccent } = SITE_CONFIG.identity
  return nameAccent ? `${name}<span class="accent">${nameAccent}</span>` : name
}
function logoImg(cls) {
  const { logo, initials } = SITE_CONFIG.identity
  return `<img src="./${logo}" alt="" class="${cls}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
          <span class="nav-logo-fb" style="display:none">${initials}</span>`
}
const secHead = (cfg, intro = cfg.intro) => `
  <p class="sec-label sf">${cfg.label}</p>
  <h2 class="sec-heading sf${intro ? ' has-intro' : ''}">${cfg.heading}</h2>
  ${intro ? `<p class="sec-intro sf">${intro}</p>` : ''}`

/* ─── NAVBAR ─────────────────────────────────────────── */
function renderNav() {
  const { nav } = SITE_CONFIG
  const id = l => l.href.replace('#', '')
  const links = nav.links.map((l, i) =>
    `<li><button class="nav-link" data-section="${id(l)}" style="--i:${i}" onclick="goTo('${id(l)}')">${l.label}</button></li>`
  ).join('')
  const extLink = nav.externalLink
    ? `<li><a href="${nav.externalLink.href}" class="nav-link nav-link-external" target="_blank" rel="noopener">${nav.externalLink.label}</a></li>`
    : ''
  const mobileLinks = nav.links.map((l, i) =>
    `<button class="mobile-link" style="--i:${i}" onclick="goTo('${id(l)}');closeMobileMenu()">${l.label}</button>`
  ).join('')
  const mobileExtLink = nav.externalLink
    ? `<a href="${nav.externalLink.href}" class="mobile-link nav-link-external" style="--i:${nav.links.length}" target="_blank" rel="noopener">${nav.externalLink.label}</a>`
    : ''

  return `
  <nav class="navbar" id="navbar" aria-label="Navigare principală">
    <div class="nav-inner">
      <div class="nav-logo-wrap">
        <a href="./" class="nav-logo-link" aria-label="${fullName()} — început">
          ${logoImg('nav-logo-img')}
          <span class="nav-brand">${brandHtml()}</span>
        </a>
      </div>
      <ul class="nav-links">${links}${extLink}</ul>
      <div class="nav-right">
        <button class="theme-btn" id="theme-btn" aria-label="Schimbă tema"></button>
        <button class="hamburger" id="hamburger" aria-label="Meniu" onclick="toggleMobileMenu()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      <div class="mobile-menu-backdrop" onclick="closeMobileMenu()"></div>
      <div class="mobile-menu-inner">
        ${mobileLinks}
        ${mobileExtLink}
      </div>
    </div>
  </nav>`
}

/* ─── HERO ───────────────────────────────────────────── */
function renderHero() {
  if (!SITE_CONFIG.sections.hero) return ''
  const { identity, hero, disclaimer } = SITE_CONFIG

  const ctaBtns = hero.cta.map(c => {
    const icon = c.icon ? ICONS[c.icon] : ''
    if (c.action?.startsWith('scroll:')) {
      const id = c.action.replace('scroll:', '').replace('#', '')
      return `<button class="btn btn-${c.style}" onclick="goTo('${id}')">${icon} ${c.label}</button>`
    }
    const dl = c.download ? 'download' : ''
    return `<a href="${c.href}" class="btn btn-${c.style}" target="_blank" rel="noopener" ${dl}>${icon} ${c.label}</a>`
  }).join('')

  return `
  <section id="hero" class="hero">
    <div class="hero-inner">
      <div class="photo-wrap photo-mark anim" style="--d:0s">
        <div class="photo" data-initials="${identity.initials}">
          <img src="./${identity.logo}" alt=""
            onerror="this.style.display='none';this.parentElement.classList.add('photo-ph')">
        </div>
        <div class="photo-ring"></div>
      </div>
      <p class="hero-eyebrow anim" style="--d:0.1s">${hero.eyebrow}</p>
      <h1 class="hero-name anim" style="--d:0.2s">${brandHtml()}</h1>
      <p class="hero-role anim" style="--d:0.35s">${identity.role}</p>
      <p class="hero-tagline anim" style="--d:0.5s">${identity.tagline}</p>
      <div class="hero-btns anim" style="--d:0.65s">${ctaBtns}</div>
      <p class="hero-notice anim" style="--d:0.8s">${ICONS.info}<span>${disclaimer.short}</span></p>
    </div>
  </section>`
}

/* ─── FLOW ───────────────────────────────────────────── */
function renderFlow() {
  if (!SITE_CONFIG.sections.flow) return ''
  const { flow } = SITE_CONFIG
  const steps = flow.steps.map((s, i) => {
    const n = String(i + 1).padStart(2, '0')
    const tags = (s.tags || []).map(t => `<span class="badge">${t}</span>`).join('')
    return `
    <li class="step-card sf" style="position:relative">
      <div class="tl-dot"></div>
      <div class="step-head">
        <span class="step-icon">${ICONS[s.icon] || ''}</span>
        <div class="step-titles">
          <span class="step-n">Etapa ${n}</span>
          <h3 class="step-title">${s.title}</h3>
        </div>
      </div>
      <p class="step-desc">${s.desc}</p>
      ${tags ? `<div class="step-tags">${tags}</div>` : ''}
      ${s.detail ? `
      <div class="expand-body"><p class="expand-text">${s.detail}</p></div>
      <button class="expand-btn" data-more="${flow.more}" data-less="${flow.less}">${ICONS.chevron}<span class="expand-label">${flow.more}</span></button>` : ''}
    </li>`
  }).join('')

  return `
  <section id="flux" class="section">
    <div class="container">
      ${secHead(flow)}
      <ol class="timeline step-list">${steps}</ol>
    </div>
  </section>`
}

/* ─── KPI ────────────────────────────────────────────── */
function renderKpi() {
  if (!SITE_CONFIG.sections.kpi) return ''
  const { kpi } = SITE_CONFIG
  const cards = kpi.items.map(k => `
    <div class="kpi-card sf kpi-${k.tone || 'ink'}">
      <span class="kpi-value">${k.value}</span>
      <span class="kpi-label">${k.label}</span>
      ${k.sub ? `<span class="kpi-sub">${k.sub}</span>` : ''}
    </div>`).join('')
  return `
  <section id="kpi" class="section">
    <div class="container">
      ${secHead(kpi, '')}
      <div class="kpi-grid">${cards}</div>
      <p class="note sf">${ICONS.info}<span>${kpi.note}</span></p>
    </div>
  </section>`
}

/* ─── GALLERY ────────────────────────────────────────── */
function renderGallery() {
  if (!SITE_CONFIG.sections.gallery) return ''
  const { gallery } = SITE_CONFIG
  const items = gallery.items.map((g, i) => `
    <figure class="gal-item sf">
      <a class="gal-link" href="./${g.src}" target="_blank" rel="noopener" data-lightbox="${i}" aria-label="${gallery.open}: ${g.kind} — ${g.title}">
        <img src="./${g.src}" width="${g.width}" height="${g.height}" alt="${g.alt}" loading="lazy" decoding="async">
        <span class="gal-zoom">${ICONS.expand} ${gallery.open}</span>
      </a>
      <figcaption class="gal-cap">
        <div>
          <span class="badge">${g.kind}</span>
          <h3 class="gal-title">${g.title}</h3>
          <p class="gal-text">${g.caption}</p>
        </div>
        <a class="pill-btn" href="./${g.src}" download>${ICONS.download} ${gallery.download}</a>
      </figcaption>
    </figure>`).join('')
  return `
  <section id="galerie" class="section">
    <div class="container">
      ${secHead(gallery)}
      <div class="gallery-grid">${items}</div>
    </div>
  </section>
  <dialog id="lightbox" class="lightbox" aria-label="Imagine mărită">
    <button class="lightbox-close" type="button" aria-label="${gallery.close}">&times;</button>
    <img id="lightbox-img" src="" alt="">
  </dialog>`
}

function initLightbox() {
  const dlg = document.getElementById('lightbox')
  if (!dlg || typeof dlg.showModal !== 'function') return   // fallback: link opens the image in a new tab
  const img = document.getElementById('lightbox-img')
  const items = SITE_CONFIG.gallery.items
  document.querySelectorAll('[data-lightbox]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault()
      const g = items[Number(a.dataset.lightbox)]
      img.src = `./${g.src}`
      img.alt = g.alt
      dlg.showModal()
    })
  })
  dlg.addEventListener('click', e => { if (e.target !== img) dlg.close() })   // backdrop / close button
  dlg.addEventListener('close', () => { img.src = '' })
}

/* ─── CONTEXT & RESURSE ──────────────────────────────── */
function renderContext() {
  if (!SITE_CONFIG.sections.context) return ''
  const { context: c } = SITE_CONFIG

  const cards = c.cards.map(k => `
    <div class="ctx-card sf">
      ${k.stat ? `<span class="ctx-stat">${k.stat}</span>` : ''}
      <h3 class="ctx-title">${k.title}${k.ref ? ` <span class="ref">${k.ref}</span>` : ''}</h3>
      <p class="ctx-text">${k.text}</p>
    </div>`).join('')

  const poly = c.polymers
  const polyGroups = poly.groups.map(g => `
    <div class="poly-group">
      <span class="poly-label poly-${g.tone}">${g.label}</span>
      <div class="poly-chips">${g.items.map(i => `<span class="skill-tag">${i}</span>`).join('')}</div>
    </div>`).join('')

  const resources = c.resources.map(r => `
    <li class="res-item">
      <span class="res-id">${r.id}</span>
      <span class="res-title">${r.url
        ? `<a href="${r.url}" target="_blank" rel="noopener">${r.title} ${ICONS.externalLink}</a>`
        : r.title}</span>
      <span class="res-type">${r.type}</span>
    </li>`).join('')

  const pdfBtn = c.pdf
    ? `<a class="btn btn-outline" href="${c.pdf.href}" target="_blank" rel="noopener">${ICONS.download} ${c.pdf.label}</a>`
    : ''

  return `
  <section id="context" class="section">
    <div class="container">
      ${secHead(c)}
      <div class="ctx-grid">${cards}</div>

      <div class="poly-card sf">
        <h3 class="ctx-title">${poly.title}</h3>
        <div class="expand-body"><div class="poly-groups">${polyGroups}</div></div>
        <button class="expand-btn" data-more="${poly.more}" data-less="${poly.less}">${ICONS.chevron}<span class="expand-label">${poly.more}</span></button>
      </div>

      <div class="res-card sf">
        <div class="res-head">
          <h3 class="ctx-title">${c.resourcesTitle}</h3>
          ${pdfBtn}
        </div>
        <ul class="res-list">${resources}</ul>
      </div>
    </div>
  </section>`
}

/* ─── CONTACT / TEAM ─────────────────────────────────── */
function renderContact() {
  if (!SITE_CONFIG.sections.contact) return ''
  const { contact, social } = SITE_CONFIG
  const links = [
    social.portfolio && `<a href="${social.portfolio}" target="_blank" rel="noopener" class="contact-link">${ICONS.externalLink} Portofoliu — Tudor Andrei Hălășag</a>`,
    social.github    && `<a href="${social.github}" target="_blank" rel="noopener" class="contact-link">${ICONS.github} Cod sursă pe GitHub</a>`,
    social.linkedin  && `<a href="${social.linkedin}" target="_blank" rel="noopener" class="contact-link">${ICONS.linkedin} LinkedIn</a>`,
    social.email     && `<a href="mailto:${social.email}" class="contact-link">${ICONS.email} ${social.email}</a>`,
  ].filter(Boolean).join('')

  return `
  <section id="contact" class="section">
    <div class="container">
      ${secHead(contact, '')}
      <div class="contact-grid">
        <div class="contact-info sf">
          <p class="contact-blurb">${contact.blurb}</p>
          <div class="contact-links">${links}</div>
        </div>
        <div class="team-card sf">
          <p class="team-inst">${contact.institution.map(l => `<span>${l}</span>`).join('')}</p>
          <h3 class="team-title">${contact.teamTitle}</h3>
          <ul class="team-list">${contact.team.map(n => `<li>${n}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>`
}

/* ─── FOOTER ─────────────────────────────────────────── */
function renderFooter() {
  const { footer, social } = SITE_CONFIG
  return `
  <footer class="footer">
    <div class="container footer-inner">
      <a href="./" class="footer-logo-link" aria-label="${fullName()} — început">
        ${logoImg('footer-logo-img')}
      </a>
      <span class="footer-sep">·</span>
      <span>© ${footer.year} ${fullName()}</span>
      <span class="footer-sep">·</span>
      <span>${footer.motto}</span>
      ${social.github ? `<span class="footer-sep">·</span><a href="${social.github}" class="footer-github" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>` : ''}
    </div>
    <p class="container footer-note">${SITE_CONFIG.disclaimer.long}</p>
  </footer>`
}

/* ─── Mobile menu helpers ────────────────────────────── */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu')
  const hbg  = document.getElementById('hamburger')
  const open = menu.classList.toggle('open')
  hbg.classList.toggle('open', open)
  document.body.style.overflow = open ? 'hidden' : ''
}
function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open')
  document.getElementById('hamburger')?.classList.remove('open')
  document.body.style.overflow = ''
}

/* ─── Theme ──────────────────────────────────────────── */
function initTheme() {
  applyTheme(store.get('site-theme') || 'dark')
  const btn = document.getElementById('theme-btn')
  if (!btn) return
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme')
    applyTheme(current === 'dark' ? 'light' : 'dark')
  })
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  store.set('site-theme', theme)
  const btn = document.getElementById('theme-btn')
  if (btn) btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon
}

/* ─── Navbar scroll effect ───────────────────────────── */
function initNavScroll() {
  const nav = document.getElementById('navbar')
  const fn  = () => nav?.classList.toggle('scrolled', window.scrollY > 20)
  window.addEventListener('scroll', fn, { passive: true })
  fn()
}

/* ─── MOUNT ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app')
  if (!app) return

  app.innerHTML = [
    '<div class="bg-wrap"></div>',
    renderNav(),
    '<main>',
    renderHero(),
    renderFlow(),
    renderKpi(),
    renderGallery(),
    renderContext(),
    renderContact(),
    '</main>',
    renderFooter(),
  ].join('')

  // Wire up expand/collapse on all expandable cards
  document.querySelectorAll('.step-card, .poly-card').forEach(makeExpandable)

  initTheme()
  initNavScroll()
  initScrollFade()
  initActiveNav()
  initLightbox()
  initExpandResize()
})
