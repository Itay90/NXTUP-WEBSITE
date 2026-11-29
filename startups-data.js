// ─────────────────────────────────────────────────────────────
//  NXTUP startups — the ONE place to edit startup content.
//  Used by the homepage, startups.html and each startup page
//  (startup.html?s=<slug>).
//
//  EVENTS: one entry per NXTUP night. Startups point to one by id.
//
//  STARTUPS (order = display order; the FIRST 4 are on the homepage):
//  slug      – page address, e.g. startup.html?s=clino
//  name      – startup name
//  line      – one-sentence summary (cards + page headline)
//  about     – paragraphs about the startup. [] hides the section.
//  founders  – [{ name, role }]
//  event     – id of the NXTUP event they pitched at
//  website   – optional link ("Visit website" button)
//  img/pos   – optional photo + which part stays in frame.
//              Without a photo the card shows a designed letter tile.
//  video     – any YouTube link. '' shows "Video coming soon".
// ─────────────────────────────────────────────────────────────
window.NXTUP_EVENTS = [
  { id: 'nxtup-3', title: 'NXTUP #3', venue: 'Flux Bar, Zurich', url: 'https://luma.com/e3rb2o7l' },
  { id: 'nxtup-2', title: 'NXTUP #2', venue: 'Flux Bar, Zurich', url: 'https://luma.com/infyv4cj' },
  { id: 'nxtup-1', title: 'NXTUP #1', venue: 'The Spot Bar, Zurich', url: 'https://luma.com/y89e8tc1' }
];

window.NXTUP_STARTUPS = [
  // ── NXTUP #3 ──────────────────────────────────────────────
  {
    slug: 'augo-training',
    name: 'augo training',
    line: 'AI training plans that adapt to every endurance athlete.',
    about: [
      'As endurance athletes themselves, Fabienne and Bruna Maia know how hard it is to get truly personalised training.',
      'augo training uses AI to bridge that gap, with adaptive, data-driven training plans for athletes and their coaches.'
    ],
    founders: [{ name: 'Bruna Maia', role: 'Co-Founder & CEO' }, { name: 'Fabienne Maia', role: 'Co-Founder & CPO' }],
    event: 'nxtup-3',
    website: 'https://www.augotraining.com/en',
    img: '', pos: '50% 50%',
    video: ''
  },
  {
    slug: 'madvoxel',
    name: 'MadVoxel',
    line: 'High-quality 3D content, fast and affordable.',
    about: [
      'Creating high-quality 3D content is slow and expensive.',
      'Petra Kerner and her team built MadVoxel, a platform for producing 3D visuals at scale for marketing, design and immersive experiences.'
    ],
    founders: [{ name: 'Petra Kerner', role: 'Co-Founder, CPO & Co-CEO' }],
    event: 'nxtup-3',
    website: 'https://madvoxel.com/',
    img: '', pos: '50% 50%',
    video: ''
  },
  {
    slug: 'marqea',
    name: 'Marqea',
    line: 'Consistent leads, without the marketing busywork.',
    about: [
      'Sandra Kadler-Kobel knows how hard it is for marketers to generate consistent leads.',
      'Marqea streamlines campaign management and automates marketing workflows, so teams can spend their time on growth.'
    ],
    founders: [{ name: 'Sandra Kadler-Kobel', role: 'Co-Founder & CEO' }],
    event: 'nxtup-3',
    website: 'https://marqea.com/',
    img: '', pos: '50% 50%',
    video: ''
  },
  {
    slug: 'twiliner',
    name: 'Twiliner',
    line: 'Night buses with sleeping seats: crossing Europe without flying.',
    about: [
      'Night trains across Europe are limited by rail infrastructure, and flying is a climate disaster.',
      'Twiliner runs night buses with patented sleeping seats, with up to 90% fewer emissions than flying.'
    ],
    founders: [{ name: 'Mudeer Khwaja', role: 'Founder Associate' }],
    event: 'nxtup-3',
    website: 'https://www.twiliner.com/',
    img: '', pos: '50% 50%',
    video: ''
  },
  // ── NXTUP #2 ──────────────────────────────────────────────
  {
    slug: 'clino',
    name: 'Clino',
    line: 'Hiring household help legally, without the paperwork.',
    about: [
      'Europe’s aging fast. By 2050, nearly 30% will be 65+, and more people than ever are caring for elderly relatives at home.',
      'But hiring household help legally? It’s a paperwork nightmare. Salva built Clino to handle the mess: payroll, contracts, and social insurance, all sorted. So you can focus on what matters.'
    ],
    founders: [{ name: 'Salva Jovells', role: 'Founder' }],
    event: 'nxtup-2',
    website: '',
    img: 'assets/img/salva-jovells.jpg', pos: '50% 8%',
    video: ''
  },
  {
    slug: 'beyond-bot',
    name: 'beyond-bot.ai',
    line: 'AI-powered virtual experts, on demand.',
    about: [
      'Can’t find the expert you need, or can’t afford one? Janina and Lucas built B-Bot to solve the expert shortage with AI-powered virtual experts on demand, so you get the expertise without the hiring headache.'
    ],
    founders: [{ name: 'Janina Glavaš', role: 'Founder' }, { name: 'Lucas Glavaš', role: 'Founder' }],
    event: 'nxtup-2',
    website: 'https://beyond-bot.ai',
    img: '', pos: '50% 50%',
    video: ''
  },
  {
    slug: 'herencia',
    name: 'HERENCIA',
    line: 'PUPILYX: a low-cost digital test for early brain changes.',
    about: [],
    founders: [{ name: 'Luca Ceccarelli', role: 'GM' }],
    event: 'nxtup-2',
    website: '',
    img: 'assets/img/luca-ceccarelli.jpg', pos: '50% 30%',
    video: ''
  },
  // ── NXTUP #1 ──────────────────────────────────────────────
  {
    slug: 'papiria',
    name: 'Papiria',
    line: 'Ending document chaos and missed deadlines.',
    about: [
      'Drowning in documents, missing deadlines, can’t find anything? Viktor Redecker built Papiria to fix that chaos.'
    ],
    founders: [{ name: 'Viktor Redecker', role: 'Founder' }],
    event: 'nxtup-1',
    website: '',
    img: 'assets/img/viktor-redecker.jpg', pos: '50% 20%',
    video: ''
  },
  {
    slug: 'hlthy',
    name: 'HLTHY',
    line: 'Turning smartwatch data into real preventive care.',
    about: [
      'Your smartwatch tracks everything, but what does it actually mean for your health?',
      'Dr. Rebekka Hofmann and her team bridge the gap between health data and real preventive care.'
    ],
    founders: [{ name: 'Dr. Rebekka Hofmann', role: 'CEO' }],
    event: 'nxtup-1',
    website: '',
    img: 'assets/img/dr-rebekka-hofmann.jpg', pos: '50% 20%',
    video: ''
  },
  {
    slug: 'closewise',
    name: 'Closewise',
    line: 'AI reconciliation for hospitality venues.',
    about: [],
    founders: [{ name: 'Giulio Novelli', role: 'Founder' }],
    event: 'nxtup-1',
    website: '',
    img: 'assets/img/giulio-novelli.jpg', pos: '50% 20%',
    video: ''
  },
  {
    slug: 'farorisk',
    name: 'FaroRisk',
    line: 'Fast supply-chain risk intelligence for mid-market companies.',
    about: [],
    founders: [{ name: 'Edoardo D’Arpa', role: 'Founder' }],
    event: 'nxtup-1',
    website: '',
    img: 'assets/img/edoardo-darpa.jpg', pos: '50% 20%',
    video: ''
  }
];

// ── No need to edit below: prepares the data for the pages ──
window.nxtupStartups = function () {
  const events = window.NXTUP_EVENTS || [];
  const tones = [
    { bg: '#9BE8B4', fg: '#0A0B0C' },
    { bg: '#F5F0E8', fg: '#0A0B0C' },
    { bg: '#1E2022', fg: '#9BE8B4' }
  ];
  return (window.NXTUP_STARTUPS || []).map((s, i) => {
    const ev = events.find(e => e.id === s.event) || {};
    const founders = s.founders || [];
    const names = founders.map(f => f.name);
    const tone = tones[i % tones.length];
    return {
      ...s,
      href: 'startup.html?s=' + s.slug,
      ev,
      evLabel: ev.title ? (ev.title + ' · ' + (ev.venue || '').split(',')[0]).toUpperCase() : '',
      byline: names.length > 1 ? names.slice(0, -1).join(', ') + ' & ' + names[names.length - 1] : (names[0] || ''),
      founders,
      about: (s.about || []).filter(p => p && String(p).trim()),
      hasImg: !!s.img,
      noImg: !s.img,
      letter: (s.name || '?').trim().charAt(0).toUpperCase(),
      tileBg: tone.bg,
      tileFg: tone.fg
    };
  });
};
