// ─────────────────────────────────────────────────────────────
//  NXTUP — The NXTUP Journal (blog)
//
//  One entry per article, newest first. Each article also has its own
//  page at journal/<slug>.html (served at /journal/<slug>).
//
//  slug        – URL slug of the article
//  title       – headline shown on the card and the article page
//  kicker      – small label above the title
//  date        – ISO date (YYYY-MM-DD) · dateLabel – how it's shown
//  readTime    – e.g. '5 min read'
//  excerpt     – one or two sentences for the card
//  cover/pos   – card image and its focal point
// ─────────────────────────────────────────────────────────────
window.NXTUP_JOURNAL = [
  {
    slug: 'why-attend-networking-events-zurich-switzerland',
    title: 'Why Networking Events in Zurich and Switzerland Matter More Than Ever',
    kicker: 'COMMUNITY',
    date: '2026-12-30',
    dateLabel: '30 December 2026',
    readTime: '5 min read',
    excerpt: 'Being a builder is great. But building alone? Not so much. Why founders, freelancers and anyone building something should get out of their bubble and into the room.',
    cover: 'assets/img/guests-networking.jpg',
    pos: '50% 45%',
  },
  {
    slug: 'how-we-create-networking-events-zurich',
    title: 'Behind the Scenes: How We Create Networking Events in Zurich That People Actually Want to Attend',
    kicker: 'BEHIND THE SCENES',
    date: '2026-12-30',
    dateLabel: '30 December 2026',
    readTime: '5 min read',
    excerpt: 'We’re not here to create another event where everyone just exchanges LinkedIn profiles. Here’s how we build NXTUP — from finding the right founders to the room, the content and the community around it.',
    cover: 'assets/img/nxtup-stage.jpg',
    pos: '50% 40%',
  },
];

window.nxtupJournal = function () {
  return (window.NXTUP_JOURNAL || []).map(function (a, i) {
    return Object.assign({}, a, {
      href: '/journal/' + a.slug,
      num: String((window.NXTUP_JOURNAL.length - i)).padStart(2, '0'),
      metaUpper: (a.dateLabel + ' · ' + a.readTime).toUpperCase(),
    });
  });
};
