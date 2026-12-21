// ─────────────────────────────────────────────────────────────
//  NXTUP — analytics & ad tracking, behind a cookie-consent banner
//
//  GA_ID        Google Analytics 4 Measurement ID (G-XXXXXXXXXX)
//  LINKEDIN_ID  LinkedIn Insight Tag Partner ID (digits)
//  META_ID      Meta (Facebook/Instagram) Pixel ID (digits)
//
//  Leave an ID empty to switch that service off. Nothing loads until a
//  visitor clicks "Accept"; the choice is remembered in their browser and
//  "Cookie settings" in the footer lets them change it.
// ─────────────────────────────────────────────────────────────
(function () {
  var GA_ID = 'G-HJ1KCKXJ6S';
  var LINKEDIN_ID = '10358874';
  var META_ID = '';

  // Bump when the list of services changes, so earlier visitors are asked again.
  var SERVICES = [GA_ID && 'ga', LINKEDIN_ID && 'li', META_ID && 'meta'].filter(Boolean).join('+');
  var KEY = 'nxtup-cookie-consent';
  var on = { ga: false, li: false, meta: false };
  var any = !!SERVICES;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function addScript(src) {
    var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
  }

  function loadGA() {
    if (on.ga || !GA_ID) return; on.ga = true;
    window.gtag = gtag;
    addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID));
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  function loadLinkedIn() {
    if (on.li || !LINKEDIN_ID) return; on.li = true;
    window._linkedin_partner_id = LINKEDIN_ID;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(LINKEDIN_ID);
    if (!window.lintrk) { window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); }; window.lintrk.q = []; }
    addScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
  }

  function loadMeta() {
    if (on.meta || !META_ID) return; on.meta = true;
    if (!window.fbq) {
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      addScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    window.fbq('init', META_ID);
    window.fbq('track', 'PageView');
  }

  function loadAll() { loadGA(); loadLinkedIn(); loadMeta(); }

  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_fbp|_fbc|li_|lidc|bcookie|UserMatchHistory|AnalyticsSyncHistory)/.test(name)) {
        ['', '; domain=' + location.hostname, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  // The site reports newsletter sign-ups and contact messages (only if accepted).
  window.nxtupTrack = function (name, params) {
    if (on.ga) gtag('event', name, params || {});
    if (on.meta && window.fbq) {
      if (name === 'sign_up') window.fbq('track', 'CompleteRegistration');
      if (name === 'generate_lead') window.fbq('track', 'Lead');
    }
  };

  function bannerText() {
    var names = [];
    if (GA_ID) names.push('Google Analytics');
    if (LINKEDIN_ID) names.push('LinkedIn');
    if (META_ID) names.push('Meta');
    var list = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    var where = [];
    if (LINKEDIN_ID) where.push('LinkedIn');
    if (META_ID) where.push('Instagram', 'Facebook');
    var whereList = where.length > 1 ? where.slice(0, -1).join(', ') + ' and ' + where[where.length - 1] : where[0];
    return 'We use cookies from ' + list + ' to understand how people find and use our site' +
      (where.length ? ', and to show relevant NXTUP updates on ' + whereList : '') +
      '. Nothing is tracked unless you accept.';
  }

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
    if (!any || document.querySelector('.nx-cc')) return;
    if (!document.getElementById('nx-cc-css')) {
      var st = document.createElement('style'); st.id = 'nx-cc-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.className = 'nx-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML =
      '<b>COOKIES</b><p></p>' +
      '<div class="nx-cc-row"><button type="button" class="ok">Accept</button><button type="button" class="no">Decline</button></div>';
    box.querySelector('p').textContent = bannerText();
    box.querySelector('.ok').onclick = function () { setChoice('granted:' + SERVICES); box.remove(); loadAll(); };
    box.querySelector('.no').onclick = function () {
      var wasOn = on.ga || on.li || on.meta;
      setChoice('denied'); box.remove(); clearCookies();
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

  // No services configured: hide the footer link and do nothing else.
  if (!any) {
    var hide = document.createElement('style'); hide.textContent = '[data-cookie-wrap]{display:none !important}';
    document.head.appendChild(hide);
    return;
  }

  var choice = getChoice();
  if (choice === 'granted') choice = 'granted:ga'; // saved before LinkedIn/Meta existed
  function later(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(fn, 900); });
    else setTimeout(fn, 900);
  }
  if (choice === 'granted:' + SERVICES) {
    loadAll();
  } else if (choice && choice.indexOf('granted') === 0) {
    // Accepted an earlier, shorter list: keep Google Analytics going, ask again for the new services.
    if (/(:|\+)ga(\+|$)/.test(choice)) loadGA();
    later(showBanner);
  } else if (!choice) {
    later(showBanner);
  }
})();
