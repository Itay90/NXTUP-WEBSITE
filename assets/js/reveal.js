// NXTUP — headings fade and rise in gently the first time they scroll into view.
// Used on every page. The homepage hero title has its own animation and is skipped.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var style = document.createElement('style');
  style.textContent =
    '.nx-rv { opacity: 0; transform: translateY(22px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }' +
    '.nx-rv.nx-rv-in { opacity: 1; transform: none; }';
  document.head.appendChild(style);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('nx-rv-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.15 });

  var seen = new WeakSet();
  function scan() {
    document.querySelectorAll('h1, h2').forEach(function (h) {
      if (seen.has(h)) return;
      seen.add(h);
      if (h.classList.contains('nx-h-title') || h.closest('header')) return;
      h.classList.add('nx-rv');
      io.observe(h);
    });
  }
  // Pages are rendered after load, so watch for headings as they appear.
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
