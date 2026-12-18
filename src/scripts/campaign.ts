// Remembers which marketing campaign a visitor came from and adds it to the site's forms, so the CRM can
// credit the campaign. Campaign links end in ?c=code (short form) or ?utm_campaign=code. The code is kept
// only for this visit (sessionStorage, no cookie) and goes nowhere unless the visitor sends a form.
const KEY = 'campaign';
const clean = (v: string | null) => (v && /^[a-z0-9-]{2,60}$/i.test(v) ? v.toLowerCase() : '');

const params = new URLSearchParams(location.search);
let code = clean(params.get('utm_campaign')) || clean(params.get('c'));
try {
  if (code) sessionStorage.setItem(KEY, code);
  else code = clean(sessionStorage.getItem(KEY));
} catch { /* storage blocked: the code still works on the page the visitor landed on */ }

if (code) {
  document.querySelectorAll<HTMLFormElement>('#contact-form, [data-gate-form]').forEach((form) => {
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = 'campaign';
    field.value = code;
    form.append(field);
  });
}
