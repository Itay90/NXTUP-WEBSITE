// NXTUP — headings fade and rise in gently the first time they scroll into view.
// Used on every page. The homepage hero title has its own animation and is skipped.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var style = document.createElement('style');
  style.textContent =
    '.nx-rv { opacity: 0; transform: translateY(22px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }' +
    '.nx-rv.nx-rv-in { opacity: 1; transform: none; }';
  document.head.appendChild(style);

  var pending = new Set();
  var tagged = new WeakSet();

  // Show every waiting heading whose top has entered the screen.
  function check() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    pending.forEach(function (h) {
      if (!h.isConnected) { pending.delete(h); return; }
      var r = h.getBoundingClientRect();
      if (r.height && r.top < vh * 0.94 && r.bottom > 0) { h.classList.add('nx-rv-in'); pending.delete(h); }
    });
  }

  // Pages are rendered after load, so look for new headings whenever the page changes.
  function scan() {
    var found = false;
    document.querySelectorAll('h1, h2').forEach(function (h) {
      if (tagged.has(h)) return;
      tagged.add(h);
      if (h.classList.contains('nx-h-title') || h.closest('header, x-dc')) return;
      h.classList.add('nx-rv');
      pending.add(h);
      found = true;
    });
    if (found) setTimeout(check, 40); // let the hidden state paint first, so the fade plays
  }

  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  window.addEventListener('load', function () { scan(); check(); });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  // Safety net for the first seconds while the page builds itself.
  var n = 0, t = setInterval(function () { scan(); check(); if (++n > 25) clearInterval(t); }, 400);
  scan();
})();
