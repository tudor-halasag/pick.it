/**
 * ╔══════════════════════════════════════════════════════╗
 * ║              SITE CONFIGURATION                     ║
 * ║  All content lives here. Never touch the HTML/CSS.  ║
 * ╚══════════════════════════════════════════════════════╝
 *
 * PickIt — concept academic / demonstrativ (UNITBV, Robotică).
 * Nu introduce aici cifre care nu apar în materialele sursă
 * (poster, flyer, PDF de seminar).
 */
const SITE_CONFIG = {

  /* ─── Identity ──────────────────────────────────────── */
  identity: {
    name:        'Pick',
    nameAccent:  'It',                  // rendered inline, in accent colour → "PickIt"
    initials:    'PI',                  // Fallback when the logo fails to load
    tagline:     'De la deșeu plastic la filament 3D — printr-o linie robotizată de sortare și extrudare.',
    role:        'Sistem robotizat de reciclare a plasticului în filament 3D',
    logo:        'pickit-logo.svg',     // Path relative to root (no leading slash!)
  },

  /* ─── Concept / disclaimer (shown in hero, KPI, footer) ─ */
  disclaimer: {
    short: 'Concept fictiv / academic — nu este un produs comercial.',
    long:  'PickIt este un concept academic și demonstrativ realizat la UNITBV. Ilustrațiile sunt conceptuale, iar indicatorii sunt valori orientative din materialul de seminar — nu rezultate măsurate pe un prototip real.',
  },

  /* ─── Navigation ────────────────────────────────────── */
  nav: {
    links: [
      { label: 'Flux',       href: '#flux'    },
      { label: 'Indicatori', href: '#kpi'     },
      { label: 'Galerie',    href: '#galerie' },
      { label: 'Resurse',    href: '#context' },
      { label: 'Contact',    href: '#contact' },
    ],
    // Optional external link shown with a distinct colour (set to null to hide)
    externalLink: {
      label: 'Portofoliu',
      href:  'https://tudor-halasag.github.io/',
    },
  },

  /* ─── Hero ──────────────────────────────────────────── */
  hero: {
    eyebrow: 'Concept academic · UNITBV · Robotică',
    cta: [
      { label: 'Vezi fluxul', action: 'scroll:#flux',    style: 'primary' },
      { label: 'Galerie',     action: 'scroll:#galerie', style: 'outline' },
      { label: 'Resurse',     action: 'scroll:#context', style: 'outline' },
    ],
  },

  /* ─── Flow (engineering steps) ──────────────────────── */
  /* Ordinea urmează poster + flyer + PDF: scanarea NIR are loc pe bandă,
     înainte de tocare. Pentru altă ordine, mută obiectele din listă. */
  flow: {
    label:   '01 / Flux',
    heading: 'Fluxul ingineresc, pas cu pas',
    intro:   'Cinci etape, de la alimentarea cu deșeuri plastice până la bobina de filament de 1.75 mm.',
    more: 'Detalii', less: 'Ascunde',
    steps: [
      {
        icon:   'conveyor',
        title:  'Alimentare pe bandă',
        desc:   'Deșeurile plastice sunt dozate uniform pe banda rulantă.',
        detail: 'Banda rulantă transportă ambalajele spre stația de scanare; dozarea uniformă a fluxului pregătește etapele următoare.',
        tags:   ['Bandă rulantă'],
      },
      {
        icon:   'scan',
        title:  'Scanare NIR + AI',
        desc:   'Identificarea spectrală a tipului de polimer, cu clasificare asistată de AI.',
        detail: 'Un senzor în infraroșu apropiat (NIR) citește semnătura spectrală a fiecărui obiect, iar un model AI o asociază cu tipul de polimer. Rezultatul stă la baza sortării din etapa următoare.',
        tags:   ['NIR', 'AI'],
      },
      {
        icon:   'shred',
        title:  'Tocare & compactare',
        desc:   'Materialul este mărunțit și compactat într-un tocător / compactor.',
        detail: 'Rezultă fragmente mărunțite, pregătite pentru alimentarea extruderului.',
        tags:   ['Tocător', 'Compactor'],
      },
      {
        icon:   'robot',
        title:  'Sortare & transfer robotizat',
        desc:   'Pick & place robotizat: materialul identificat este separat și transferat spre alimentarea extruderului.',
        detail: 'În concept: roboți Delta cu ventuze vacuumatice, potriviți pentru ambalaje deformate, cu urmărire dinamică pe banda în mișcare, sincronizată prin encoder.',
        tags:   ['Pick & place', 'Roboți Delta', 'Encoder'],
      },
      {
        icon:   'extruder',
        title:  'Extrudare & bobinare filament 3D',
        desc:   'Extruder cu melc: topire controlată și tragere în filament de 1.75 mm, bobinat pe mosor.',
        detail: 'Parametri-țintă ai conceptului: control termic PID, topire între 190 °C și 260 °C, calibrare laser a diametrului la 1.75 mm ± 0.03 mm. Filamentul revine în prototiparea industrială — economie circulară.',
        tags:   ['190–260 °C', '1.75 mm'],
      },
    ],
  },

  /* ─── KPI (valori din prezentarea de seminar / poster / flyer) ─ */
  kpi: {
    label:   '02 / Indicatori',
    heading: 'Indicatori de referință',
    items: [
      { value: '99.2%', label: 'Puritate sortare NIR + AI',                 tone: 'teal' },
      { value: '3×',    label: 'Mai rapid',    sub: 'Cadență față de operator uman', tone: 'ink'  },
      { value: '24/7',  label: 'Operare continuă', sub: 'fără oboseală',            tone: 'red'  },
    ],
    note: 'Valori orientative din prezentarea de seminar UNITBV. Sunt indicatori ai conceptului, nu măsurători pe un prototip PickIt.',
  },

  /* ─── Gallery ───────────────────────────────────────── */
  gallery: {
    label:   '03 / Galerie',
    heading: 'Poster & flyer',
    intro:   'Ilustrații conceptuale ale liniei PickIt. Apasă pe imagine pentru a o mări.',
    open: 'Mărește', download: 'Descarcă', close: 'Închide',
    items: [
      {
        kind:    'Poster',
        src:     'assets/poster.jpg',
        width:   864,  height: 1152,
        title:   'Sisteme robotizate pentru reciclarea polimerilor',
        alt:     'Poster PickIt: schema liniei — bandă rulantă, scanare NIR + AI, tocător/compactor, pick & place robotizat, extruder cu melc și bobinare de filament 3D de 1.75 mm; indicatori 99.2%, 3× mai rapid, 24/7.',
        caption: 'Schema liniei, de la alimentare la bobina de filament.',
      },
      {
        kind:    'Flyer',
        src:     'assets/flyer.jpg',
        width:   756,  height: 1344,
        title:   'PickIt UNITBV Robotică',
        alt:     'Flyer PickIt, tema închisă: cinci pași numerotați — alimentare și scanare, tocător și compactare, sortare și transfer robotizat, extrudare cu melc, bobinare filament — plus indicatorii 99.2%, 3× mai rapid, 24/7.',
        caption: 'Cei cinci pași ai sistemului, într-o singură privire.',
      },
    ],
  },

  /* ─── Context & resurse ─────────────────────────────── */
  context: {
    label:   '04 / Context & resurse',
    heading: 'Context & resurse',
    intro:   'De ce contează sortarea automată: reciclarea mecanică depinde de puritatea loturilor.',
    cards: [
      { stat: '9%',        title: 'Reciclare efectivă',      text: 'Din polimeri sunt reciclați efectiv la nivel mondial.', ref: '[1]' },
      { stat: '460 mil. t', title: 'Producție anuală',        text: 'Materiale plastice produse global într-un an.',          ref: '[1]' },
      { title: 'Contaminare încrucișată', text: 'Sortarea manuală compromite puritatea loturilor.' },
      { title: 'Soluția industrială',     text: 'Automatizare cu senzori NIR și roboți Delta.' },
    ],
    /* Polimeri — doar rezumat compact, din slide-ul „Codurile standardizate (01–07)” */
    polymers: {
      title: 'Ce polimeri țintește conceptul',
      more: 'Vezi polimerii', less: 'Ascunde',
      groups: [
        { label: 'Potențial ridicat', tone: 'good', items: ['PET', 'HDPE', 'PP'] },
        { label: 'Mediu',             tone: 'mid',  items: ['LDPE (folii curate)'] },
        { label: 'Dificil / de evitat', tone: 'bad', items: ['PVC (emană clor)', 'PS · PC · ABS (necesită NIR)'] },
      ],
    },
    /* URL-urile nu apar în PDF — completează `url` când le ai. */
    resourcesTitle: 'Referințe bibliografice',
    resources: [
      { id: '[1]', title: 'OECD — Global Plastics Outlook (9% rată globală)',                 type: 'Date statistice',   url: null },
      { id: '[2]', title: 'PlasticsEurope — Chimia polimerilor și coduri 01–07',              type: 'Bibliografie chimie', url: null },
      { id: '[3]', title: 'Frontiers in Environmental Science — Microplastice & BPA',         type: 'Articol',           url: null },
      { id: '[4]', title: 'Frontiers in Robotics and AI — Roboți Delta de sortare',           type: 'Articol',           url: null },
      { id: '[5]', title: 'SolidScanner — Arhitectura liniei optice de sortare NIR + AI',     type: 'Documentație NIR',  url: null },
      { id: '[6]', title: 'Linie extrudare filament 3D din polimeri reciclați',               type: 'Sursă vizuală',     url: null },
    ],
    pdf: { label: 'Prezentarea de seminar (PDF)', href: 'assets/seminar-reciclarea-polimerilor.pdf' },   // null → ascunde
  },

  /* ─── Team & contact ────────────────────────────────── */
  contact: {
    label:   '05 / Echipă & contact',
    heading: 'Echipă & contact',
    blurb:   'Proiect de cercetare — Specializarea Robotică, la disciplina Comunicare și Etică Profesională.',
    institution: [
      'Universitatea Transilvania din Brașov',
      'Facultatea de Inginerie Electrică și Știința Calculatoarelor',
      'Robotică · Grupa 4LF861 · Anul I',
    ],
    teamTitle: 'Echipa',
    team: [
      'CORCODEL Roberto',
      'DUMITRESCU Ioan Adrian',
      'GAVRILOIU Alexei Luca',
      'HĂLĂȘAG Tudor Andrei',
    ],
  },

  /* ─── Social / Contact links (null → hidden) ────────── */
  social: {
    portfolio: 'https://tudor-halasag.github.io/',
    github:    'https://github.com/tudor-halasag/pick.it',
    linkedin:  null,
    email:     null,
  },

  /* ─── Footer ────────────────────────────────────────── */
  footer: {
    year:  new Date().getFullYear(),
    motto: 'Concept fictiv / academic',
  },

  /* ─── Section visibility (set false to hide) ────────── */
  sections: {
    hero:    true,
    flow:    true,
    kpi:     true,
    gallery: true,
    context: true,
    contact: true,
  },

};
