// ─────────────────────────────────────────────────────────────
//  NXTUP investors — the ONE place to edit investor content.
//  Used by the homepage, investors.html and each investor page
//  (investor.html?i=<slug>). Events live in startups-data.js.
//
//  Order = display order; the FIRST 4 are on the homepage.
//  slug      – page address, e.g. investor.html?i=ivo-ronner
//  headline  – short title under the name
//  about     – paragraphs of background
//  session   – what they shared on the NXTUP stage
//  event     – id of the NXTUP event they spoke at
//  linkedin / website – optional buttons
//  photo     – square photo (shown as a circle); without one the card
//              shows initials
// ─────────────────────────────────────────────────────────────
window.NXTUP_INVESTORS = [
  // ── NXTUP #3 ──────────────────────────────────────────────
  {
    slug: 'ivo-ronner',
    name: 'Ivo Ronner',
    headline: 'VC investor, board member & advisor',
    about: [
      'Ivo is a seasoned venture capital investor with more than 12 years of experience in Silicon Valley and Europe.',
      'As Principal at Swiss Post Ventures, he leads early-stage investments in AI, cybersecurity and agentic commerce, and supports founders from pre-seed to scale-up, combining hands-on growth strategy with corporate venture expertise.'
    ],
    session: 'Investor insights at NXTUP #3: how a corporate venture investor looks at early-stage startups, and what it takes to grow from pre-seed to scale-up.',
    event: 'nxtup-3',
    linkedin: 'https://www.linkedin.com/in/ivoronner/', website: '',
    photo: 'assets/img/investors/ivo-ronner.jpg', pos: '50% 50%'
  },
  {
    slug: 'guillaume-beauverd',
    name: 'Guillaume Beauverd',
    headline: 'Serial entrepreneur & investor',
    about: [
      'Guillaume is a serial entrepreneur with three successful exits behind him.',
      'Today he focuses on acquiring and growing companies through BlueCap, and shares his experience with founders who want to scale.'
    ],
    session: 'Investor insights at NXTUP #3: his experience and hands-on feedback to help businesses scale effectively.',
    event: 'nxtup-3',
    linkedin: 'https://www.linkedin.com/in/beauverd/', website: '',
    photo: 'assets/img/investors/guillaume-beauverd.jpg', pos: '50% 50%'
  },
  // ── NXTUP #2 ──────────────────────────────────────────────
  {
    slug: 'alexander-fromm',
    name: 'Alexander Fromm',
    headline: 'Entrepreneur & investor, ex-RTL (Bertelsmann) top executive',
    about: [
      'Alexander is an entrepreneur and investor, and a former top executive at RTL (Bertelsmann).',
      'With years of experience scaling businesses and investing in startups, he brings a unique perspective on what it takes to build and fund successful ventures.'
    ],
    session: 'Investor insights at NXTUP #2: lessons from someone who has been on both sides of the table, as an operator and as an investor.',
    event: 'nxtup-2',
    linkedin: 'https://www.linkedin.com/in/alexander-fromm-4517875a/', website: '',
    photo: 'assets/img/investors/alexander-fromm.jpg', pos: '50% 50%'
  },
  // ── NXTUP #1 ──────────────────────────────────────────────
  {
    slug: 'vitaly-podoplelov',
    name: 'Vitaly Podoplelov',
    headline: 'Founder, entrepreneur & investor in multiple companies',
    about: [
      'Vitaly is a founder and entrepreneur who invests in multiple companies.'
    ],
    session: 'Investor insights at NXTUP #1: a look into investor decision-making through side-by-side startup comparisons, analysing business models, USPs and market positioning, followed by a Q&A on investment criteria and investor priorities.',
    event: 'nxtup-1',
    linkedin: 'https://www.linkedin.com/in/vitaly-podoplelov/', website: '',
    photo: 'assets/img/investors/vitaly-podoplelov.jpg', pos: '50% 50%'
  },
  {
    slug: 'maurice-staeheli',
    name: 'Maurice Staeheli',
    headline: 'Founder, entrepreneur & investor',
    about: [
      'As former program manager at Venturelab, one of Switzerland’s largest startup incubators, Maurice has seen thousands of pitch decks and gained deep insight into what institutional investors look for.',
      'Combined with his experience as a private investor, he offers a unique perspective on startup success and investment.'
    ],
    session: 'Investor insights at NXTUP #1: what institutional and private investors really look for in a startup.',
    event: 'nxtup-1',
    linkedin: 'https://www.linkedin.com/in/mauricestaeheli/', website: '',
    photo: 'assets/img/investors/maurice-staeheli.jpg', pos: '50% 50%'
  }
];

// ── No need to edit below: prepares the data for the pages ──
window.nxtupInvestors = function () {
  const events = window.NXTUP_EVENTS || [];
  const tones = [
    { bg: '#9BE8B4', fg: '#0A0B0C' },
    { bg: '#F5F0E8', fg: '#0A0B0C' },
    { bg: '#1E2022', fg: '#9BE8B4' }
  ];
  return (window.NXTUP_INVESTORS || []).map((p, i) => {
    const ev = events.find(e => e.id === p.event) || {};
    const tone = tones[(i + 1) % tones.length];
    return {
      ...p,
      href: 'investor.html?i=' + p.slug,
      ev,
      evLabel: ev.title ? (ev.title + ' · ' + (ev.venue || '').split(',')[0]).toUpperCase() : '',
      about: (p.about || []).filter(x => x && String(x).trim()),
      initials: (p.name || '?').split(/\s+/).map(w => w.charAt(0)).join('').slice(0, 2).toUpperCase(),
      hasPhoto: !!p.photo,
      noPhoto: !p.photo,
      tileBg: tone.bg,
      tileFg: tone.fg
    };
  });
};
