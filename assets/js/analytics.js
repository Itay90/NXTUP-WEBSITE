// ─────────────────────────────────────────────────────────────
//  NXTUP — Google Analytics with a cookie-consent banner
//
//  GA_ID: your Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX).
//  While it's empty, nothing is loaded and no banner is shown.
//
//  Google Analytics only loads after a visitor clicks "Accept".
//  The choice is remembered in their browser; "Cookie settings" in the
//  footer lets them change it.
// ─────────────────────────────────────────────────────────────
(function () {
  var GA_ID = 'G-HJ1KCKXJ6S';

  var KEY = 'nxtup-cookie-consent';
  var loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded || !GA_ID) return;
    loaded = true;
    window.gtag = gtag;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  function clearGaCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^_ga/.test(name)) {
        var host = location.hostname.replace(/^www\./, '');
        ['', '; domain=' + location.hostname, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  // Lets the site report things like newsletter sign-ups (only if accepted).
  window.nxtupTrack = function (name, params) { if (loaded) gtag('event', name, params || {}); };

  var CSS =
    '.nx-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin-left:auto;background:#141618;color:#F5F0E8;border:1px solid rgba(155,232,180,.28);border-radius:22px;padding:20px 22px;box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:Archivo,system-ui,sans-serif;animation:nxCcIn .45s cubic-bezier(.2,.7,.2,1) both}' +
    '.nx-cc p{margin:0 0 16px;font-size:15px;line-height:1.45;color:rgba(245,240,232,.85)}' +
    '.nx-cc b{display:block;font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.16em;color:#9BE8B4;margin-bottom:8px;font-weight:700}' +
    '.nx-cc-row{display:flex;gap:10px;flex-wrap:wrap}' +
    '.nx-cc button{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-size:15px;border-radius:999px;padding:12px 22px;cursor:pointer;border:1.5px solid transparent}' +
    '.nx-cc .ok{background:#9BE8B4;color:#0A0B0C}.nx-cc .ok:hover{background:#F5F0E8}' +
    '.nx-cc .no{background:transparent;color:#F5F0E8;border-color:rgba(245,240,232,.45)}.nx-cc .no:hover{border-color:#9BE8B4;color:#9BE8B4}' +
    '@keyframes nxCcIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
    '@media (max-width:520px){.nx-cc{left:10px;right:10px;bottom:10px;padding:18px}.nx-cc button{flex:1}}' +
    '@media (prefers-reduced-motion:reduce){.nx-cc{animation:none}}';

  function showBanner() {
    if (!GA_ID || document.querySelector('.nx-cc')) return;
    if (!document.getElementById('nx-cc-css')) {
      var st = document.createElement('style'); st.id = 'nx-cc-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.className = 'nx-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML =
      '<b>COOKIES</b>' +
      '<p>We use Google Analytics cookies to understand how people find and use our site. Nothing is tracked unless you accept.</p>' +
      '<div class="nx-cc-row"><button type="button" class="ok">Accept</button><button type="button" class="no">Decline</button></div>';
    box.querySelector('.ok').onclick = function () { setChoice('granted'); box.remove(); load(); };
    box.querySelector('.no').onclick = function () {
      var wasOn = loaded; setChoice('denied'); box.remove(); clearGaCookies();
      if (wasOn) location.reload();
    };
    document.body.appendChild(box);
  }

  window.nxtupCookieSettings = function (e) { if (e && e.preventDefault) e.preventDefault(); showBanner(); };

  // "Cookie settings" links in the footer
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) window.nxtupCookieSettings(e);
  });

  // No ID yet: hide the footer 'Cookie settings' link and do nothing else.
  if (!GA_ID) {
    var hide = document.createElement('style'); hide.textContent = '[data-cookie-wrap]{display:none !important}';
    document.head.appendChild(hide);
    return;
  }

  var choice = getChoice();
  if (choice === 'granted') load();
  else if (!choice && GA_ID) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(showBanner, 900); });
    else setTimeout(showBanner, 900);
  }
})();
