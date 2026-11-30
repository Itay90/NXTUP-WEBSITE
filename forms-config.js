// ─────────────────────────────────────────────────────────────
//  NXTUP — where the site's forms send their data
//
//  kitFormId     – the number of your Kit form (from its embed code,
//                  e.g. https://app.kit.com/forms/1234567/subscriptions).
//                  Newsletter sign-ups and "keep me in the loop" ticks
//                  from the contact form are added to this form in Kit.
//  web3formsKey  – Web3Forms access key. Contact-form messages are sent
//                  to the email address the key was created for.
//                  (This key is meant to be public — it's safe here.)
// ─────────────────────────────────────────────────────────────
window.NXTUP_FORMS = {
  kitFormId: '10262749',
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
  }).then(() => true, () => false);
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
      Newsletter: d.newsletter ? 'Yes' : 'No',
    }),
  }).then(r => r.json()).then(j => !!(j && j.success), () => false);
};
