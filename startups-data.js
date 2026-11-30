// ─────────────────────────────────────────────────────────────
//  NXTUP startups — the ONE place to edit startup content.
//  Used by the homepage, startups.html and each startup page
//  (startup.html?s=<slug>).
//
//  EVENTS: one entry per NXTUP night. Startups and investors
//  (investors-data.js) point to one by id.
//
//  STARTUPS (order = display order; the FIRST 4 are on the homepage):
//  slug      – page address, e.g. startup.html?s=clino
//  name      – startup name
//  line      – one-sentence summary (cards + page headline)
//  about     – paragraphs about the startup. [] hides the section.
//  founders  – [{ name, role }] (shown as a small "Founded by" line)
//  event     – id of the NXTUP event they pitched at
//  website   – optional link ("Visit website" button)
//  logo      – logo image (a file in assets/logos/ or a link to the
//              startup's own site). '' or a broken link shows a
//              designed letter tile instead.
//  logoBg    – background colour behind the logo
//  logoFit   – 'contain' (logo with space around it) or 'cover'
//              (square app icons that should fill the tile)
// ─────────────────────────────────────────────────────────────
window.NXTUP_EVENTS = [
  { id: 'nxtup-3', title: 'NXTUP #3', date: 'Tue 24 Nov 2026', venue: 'Flux Bar, Zurich', url: 'https://luma.com/e3rb2o7l' },
  { id: 'nxtup-2', title: 'NXTUP #2', date: 'Tue 27 Oct 2026', venue: 'Flux Bar, Zurich', url: 'https://luma.com/infyv4cj' },
  { id: 'nxtup-1', title: 'NXTUP #1', date: 'Tue 29 Sep 2026', venue: 'The Spot Bar, Zurich', url: 'https://luma.com/y89e8tc1' }
];

window.NXTUP_STARTUPS = [
  // ── NXTUP #3 ──────────────────────────────────────────────
  {
    slug: 'augo-training',
    name: 'augo training',
    line: 'The intelligent coaching platform for endurance sports.',
    about: [
      'As endurance athletes themselves, Bruna and Fabienne Maia know how hard it is to get truly personalised training, and how much of a coach’s time disappears into scattered messages and spreadsheets.',
      'augo brings everything a coach needs into one place: workout and recovery data, how each athlete actually feels, and every coach–athlete conversation right next to the session it is about. A built-in AI assistant knows each athlete’s full context and turns it into analysis and insights in seconds.',
      'Built for running, cycling, swimming and triathlon coaches, augo connects with the apps and devices athletes already use, and is designed to empower coaches, not replace them.'
    ],
    founders: [{ name: 'Bruna Maia', role: 'Co-Founder & CEO' }, { name: 'Fabienne Maia', role: 'Co-Founder & CPO' }],
    event: 'nxtup-3',
    website: 'https://www.augotraining.com/en',
    logo: 'assets/logos/augo.svg', logoBg: '#090909', logoFit: 'contain'
  },
  {
    slug: 'madvoxel',
    name: 'MadVoxel',
    line: 'Professional 3D scanning on your iPhone or iPad.',
    about: [
      'Creating accurate 3D documentation of a building usually means expensive laser scanners and specialist teams. MadVoxel, a Swiss company, makes it fast and affordable.',
      'Its app MAVO 3D turns an iPhone Pro or iPad Pro into a professional reality-capture tool. Walk through a building once and capture precise point clouds, processed offline with full control over your data.',
      'Made for architecture, construction and renovation teams, the scans export in open formats to Archicad, Revit, AutoCAD, SketchUp and other CAD and BIM tools, at a fraction of the cost of traditional laser scanning.'
    ],
    founders: [{ name: 'Petra Kerner', role: 'Co-Founder, CPO & Co-CEO' }],
    event: 'nxtup-3',
    website: 'https://madvoxel.com/',
    logo: 'https://madvoxel.com/images/logos/logo_mv.svg', logoBg: '#0A0B0C', logoFit: 'contain'
  },
  {
    slug: 'marqea',
    name: 'Marqea',
    line: 'An AI CMO for small businesses.',
    about: [
      'Sandra Kadler-Kobel knows how hard it is for small businesses to generate consistent leads without a full marketing team behind them.',
      'Marqea gives them the power of a marketing team in one platform. It gets you found on Google and in AI answers like ChatGPT and Perplexity, writes and designs weekly social posts for your approval, audits and optimises your ads, and keeps an eye on your competitors.',
      'Every channel runs from one place, so you know exactly where to start and can see measurable growth.'
    ],
    founders: [{ name: 'Sandra Kadler-Kobel', role: 'Co-Founder & CEO' }],
    event: 'nxtup-3',
    website: 'https://marqea.com/',
    logo: 'assets/logos/marqea.svg', logoBg: '#F7F3EE', logoFit: 'contain'
  },
  {
    slug: 'twiliner',
    name: 'Twiliner',
    line: 'Sleep your way across Europe.',
    about: [
      'Night trains across Europe are limited by rail infrastructure, and flying is a climate disaster. Twiliner, a Swiss startup, found a third way.',
      'It runs Europe’s first night bus with real lie-flat seats: business-class seats that turn into a flat bed at the push of a button. Overnight routes connect cities such as Zurich, Amsterdam and Barcelona.',
      'Travel time becomes sleep time, with up to 91% less CO₂ than flying.'
    ],
    founders: [{ name: 'Mudeer Khwaja', role: 'Founder Associate' }],
    event: 'nxtup-3',
    website: 'https://www.twiliner.com/en',
    logo: 'https://cdn.prod.website-files.com/69c4efa2e3abd8be5aed0d53/69cbaf4e566014336997cb0a_Twiliner_Logo_White.svg', logoBg: '#46288C', logoFit: 'contain'
  },
  // ── NXTUP #2 ──────────────────────────────────────────────
  {
    slug: 'clino',
    name: 'Clino',
    line: 'Employ your household help legally, without the paperwork.',
    about: [
      'Europe’s aging fast. By 2050, nearly 30% will be 65+, and more people than ever are caring for elderly relatives at home. But hiring household help legally? It’s a paperwork nightmare.',
      'Salvador Jovells started Clino in Zurich to handle the mess. Clino prepares the employment contract, the monthly payslips and the social-security (AHV) registration for cleaners, nannies and carers, in all 26 cantons.',
      'Setting up takes about 20 minutes, then around two minutes a month, for CHF 19.90 a month. So you can focus on what matters.'
    ],
    founders: [{ name: 'Salvador Jovells', role: 'Founder' }],
    event: 'nxtup-2',
    website: 'https://clino.ch/en',
    logo: 'https://clino.ch/icon.svg', logoBg: '#F5F1E8', logoFit: 'contain'
  },
  {
    slug: 'beyond-bot',
    name: 'beyond-bot.ai',
    line: 'AI agents for businesses in Switzerland and the DACH region.',
    about: [
      'Can’t find the expert you need, or can’t afford one? Janina and Lucas built B-Bot to solve the expert shortage with AI-powered virtual experts on demand, so you get the expertise without the hiring headache.',
      'With B-Bot Hub, companies connect their CRM, documents and support tools and build their own AI agents for customer service, sales and internal knowledge, or have the Swiss team build the workflow for them.',
      'The platform runs in Swiss data centres, complies with the GDPR and the Swiss data-protection law, and never trains on your data without approval.'
    ],
    founders: [{ name: 'Janina Glavaš', role: 'Founder' }, { name: 'Lucas Glavaš', role: 'Founder' }],
    event: 'nxtup-2',
    website: 'https://beyond-bot.ai',
    logo: 'https://beyond-bot.ai/logo-schwarz.svg', logoBg: '#FFFFFF', logoFit: 'contain'
  },
  {
    slug: 'gaya-earth',
    name: 'GAYA Earth',
    line: 'Functional drinks for steady energy, without the coffee crash.',
    about: [
      'Coffee crashes and jitters slowing you down? Mark Essam Zahran and his team created GAYA, premium functional drinks and coffee alternatives that blend functional mushrooms and organic cacao for steady energy, sharper focus and better sleep.',
      'Natural theobromine from cacao gives calm, sustained energy without caffeine. GAYA is an ETH Zurich start-up, its products are made in Switzerland with organic ingredients you can trace: ancient wisdom with Swiss precision.'
    ],
    founders: [{ name: 'Mark Essam Zahran', role: 'Founder & CEO' }],
    event: 'nxtup-2',
    website: 'https://gaya.earth/',
    logo: 'https://gaya.earth/cdn/shop/files/gaya-white.svg?v=1781101765', logoBg: '#921700', logoFit: 'contain'
  },
  {
    slug: 'herencia',
    name: 'HERENCIA',
    line: 'Early detection of Alzheimer’s disease, at scale.',
    about: [
      'HERENCIA is an ETH Zurich spin-off that tackles Alzheimer’s disease by moving care and innovation upstream, long before the first symptoms.',
      'Its patented technology, PUPILYX, is a low-cost digital test for early brain changes that makes decentralised early detection possible on a global scale, and helps find the right participants for Alzheimer’s research.',
      'Together with institutions working on the first preventive therapies, HERENCIA is building a “screen-to-therapy” pathway that shortens clinical trials, lowers costs and widens access.'
    ],
    founders: [{ name: 'Luca Ceccarelli', role: 'General Manager' }],
    event: 'nxtup-2',
    website: 'https://herencia-global.org/',
    logo: 'https://herencia-global.org/wp-content/uploads/2024/02/HERENCIA_Bild_Wortmarke_Korrigiert.jpg', logoBg: '#FFFFFF', logoFit: 'contain'
  },
  // ── NXTUP #1 ──────────────────────────────────────────────
  {
    slug: 'papiria',
    name: 'Papiria',
    line: 'A document scanner that does the filing for you.',
    about: [
      'Drowning in documents, missing deadlines, can’t find anything? Viktor Redecker built Papiria to fix that chaos: finally, a home for your documents.',
      'Scan any paper or PDF with your phone. Papiria reads what the document is, who issued it, what it costs and which dates matter, then files a clean, searchable PDF straight into your own Google Drive.',
      'Bills, renewals and warranties surface themselves, with reminders before any deadline slips.'
    ],
    founders: [{ name: 'Viktor Redecker', role: 'Founder' }],
    event: 'nxtup-1',
    website: 'https://papiria.app/',
    logo: 'https://play-lh.googleusercontent.com/V8pA-bvGjTnq2dqga5SB1__aeiw-awiAf8LwzErqpySd1xDu_dRe4Q6BzAHFglTDVoGHBAYM4l7D8-bL90xg2A=w480-h960-rw', logoBg: '#F5F0E8', logoFit: 'cover'
  },
  {
    slug: 'myhlth',
    name: 'myHLTH',
    line: 'Preventive health, measured at home.',
    about: [
      'Your smartwatch tracks everything, but what does it actually mean for your health? Dr. Rebekka Hofmann and her team bridge the gap between health data and real preventive care.',
      'myHLTH, by the Swiss medtech company HLTHY Group, is a science-based health assessment you do from home. It covers eight core dimensions: physical fitness, muscle strength, mental health, brain health, sleep, body composition, nutrition and heart health.',
      'The result is a clear picture of where you stand, with personalised lifestyle recommendations to stay healthy for longer.'
    ],
    founders: [{ name: 'Dr. Rebekka Hofmann', role: 'CEO' }],
    event: 'nxtup-1',
    website: 'https://myhlth.info/',
    logo: 'https://myhlth.info/images/logo/dark.svg', logoBg: '#002858', logoFit: 'contain'
  },
  {
    slug: 'closewise',
    name: 'Closewise',
    line: 'Automated end-of-day reconciliation for hotels.',
    about: [
      'Every night, hotel staff spend an hour matching receipts against the card terminal and the till.',
      'Closewise checks every receipt of the evening automatically against both, cutting the daily close from around 65 minutes to 13. Built for hotel operators, starting with hotels in Berlin.'
    ],
    founders: [{ name: 'Giulio Novelli', role: 'Founder' }],
    event: 'nxtup-1',
    website: '',
    logo: '', logoBg: '', logoFit: 'contain'
  },
  {
    slug: 'farorisk',
    name: 'Faro Risk',
    line: 'Geopolitical risk intelligence for mid-market industry.',
    about: [
      'Enterprise risk intelligence stops at the Fortune 500, but the risk doesn’t. Faro Risk gives mid-market industrial companies in the DACH region the same kind of geopolitical intelligence, at a fraction of the cost.',
      'The Swiss platform monitors sanctions, conflicts and supply-chain disruption around the clock and delivers personalised briefs in under 60 seconds, so teams know before their board asks.'
    ],
    founders: [{ name: 'Edoardo D’Arpa', role: 'Founder' }],
    event: 'nxtup-1',
    website: 'https://farorisk.com/',
    logo: 'https://farorisk.com/logo.png', logoBg: '#FAFAF8', logoFit: 'cover'
  }
];

// ── No need to edit below: prepares the data for the pages ──
//  failed: { slug: true } for logos that did not load; onFail(slug) marks one.
window.nxtupStartups = function (failed, onFail) {
  failed = failed || {};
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
    const hasLogo = !!s.logo && !failed[s.slug];
    return {
      ...s,
      href: 'startup.html?s=' + s.slug,
      ev,
      evLabel: ev.title ? (ev.title + ' · ' + (ev.venue || '').split(',')[0]).toUpperCase() : '',
      byline: names.length > 1 ? names.slice(0, -1).join(', ') + ' & ' + names[names.length - 1] : (names[0] || ''),
      founders,
      about: (s.about || []).filter(p => p && String(p).trim()),
      hasLogo,
      noLogo: !hasLogo,
      logoBg: s.logoBg || '#FFFFFF',
      logoFit: s.logoFit || 'contain',
      logoPad: (s.logoFit || 'contain') === 'cover' ? '0' : '16%',
      onLogoError: () => { if (onFail) onFail(s.slug); },
      letter: (s.name || '?').trim().charAt(0).toUpperCase(),
      tileBg: tone.bg,
      tileFg: tone.fg
    };
  });
};
