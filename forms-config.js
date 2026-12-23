// ─────────────────────────────────────────────────────────────
//  NXTUP — where the site's forms send their data
//
//  kitFormId     – the number of your Kit form (from its embed code,
//                  e.g. https://app.kit.com/forms/1234567/subscriptions).
//                  Newsletter sign-ups (homepage) are added to this form
//                  in Kit, which emails them a link to confirm.
//  web3formsKey  – Web3Forms access key. Contact-form messages are sent
//                  to the email address the key was created for.
//                  (This key is meant to be public — it's safe here.)
// ─────────────────────────────────────────────────────────────
window.NXTUP_FORMS = {
  kitFormId: '10263282',
  web3formsKey: '15716db7-5491-44f6-bbfd-5f14a11a941a',
};

// Add someone to the Kit list. Resolves true when the request was sent.
window.nxtupSubscribe = function (email, firstName) {
  const id = String(window.NXTUP_FORMS.kitFormId || '').trim();
  if (!id) { console.warn('NXTUP: kitFormId is not set in forms-config.js'); return Promise.resolve(false); }
  const body = new URLSearchParams({ email_address: email });
  if (firstName) body.append('fields[first_name]', firstName);
  // Kit's public form endpoint (the same one its own embed posts to).
  return fetch('https://app.kit.com/forms/' + encodeURIComponent(id) + '/subscriptions', {
    method: 'POST', mode: 'no-cors', body,
  }).then(() => {
    if (window.nxtupTrack) window.nxtupTrack('sign_up', { method: 'newsletter' });
    window.nxtupNotifySignup(email);
    return true;
  }, () => false);
};

// Email the team about every newsletter sign-up (same inbox as the contact form).
window.nxtupNotifySignup = function (email) {
  const key = String(window.NXTUP_FORMS.web3formsKey || '').trim();
  if (!key) return;
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: key,
      subject: 'New NXTUP newsletter sign-up — ' + email,
      from_name: 'NXTUP website',
      Email: email,
      Page: location.pathname === '/' ? 'Homepage' : location.pathname,
      Status: 'Signed up on the website. Kit sends them a confirmation email; they appear as Confirmed once they click it.',
    }),
  }).catch(() => {});
};

// Send a contact-form message by email. Resolves true on success.
window.nxtupContact = function (d) {
  const key = String(window.NXTUP_FORMS.web3formsKey || '').trim();
  if (!key) { console.warn('NXTUP: web3formsKey is not set in forms-config.js'); return Promise.resolve(false); }
  return fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: key,
      subject: 'NXTUP website — ' + d.topicLabel + ' — ' + d.name,
      from_name: 'NXTUP website',
      replyto: d.email,
      Name: d.name,
      Email: d.email,
      Topic: d.topicLabel,
      Company: d.company || '—',
      Message: d.message,
    }),
  }).then(r => r.json()).then(j => {
    const ok = !!(j && j.success);
    if (ok && window.nxtupTrack) window.nxtupTrack('generate_lead', { form: 'contact', topic: d.topicLabel });
    return ok;
  }, () => false);
};
