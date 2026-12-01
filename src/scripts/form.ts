const NAME = /^[\p{L}'’ʼ. -]{2,80}$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;
const UA_PHONE = /^(?:380|0)[1-9]\d{8}$/;

const field = (form: HTMLFormElement, n: string) => form.elements.namedItem(n) as HTMLInputElement;
const v = (el: HTMLInputElement) => el.value.trim();

export const phoneOk = (s: string) => PHONE_CHARS.test(s) && UA_PHONE.test(s.replace(/\D/g, ''));
export const emailOk = (s: string) => EMAIL.test(s);

const errorOf = (el: HTMLInputElement) => {
  const s = v(el);
  if (el.name === 'name') return NAME.test(s) ? '' : 'errName';
  if (el.name === 'phone') return s && !phoneOk(s) ? 'errPhone' : '';
  if (el.name === 'email') return s && !emailOk(s) ? 'errEmail' : '';
  if (el.name === 'message') return s.length < 3 ? 'errMessage' : '';
  return '';
};

const mark = (el: HTMLInputElement, bad: boolean) =>
  bad ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid');

export const check = (form: HTMLFormElement) => {
  const els = ['name', 'phone', 'email', 'message'].map((n) => field(form, n));
  const [, phone, email] = els;
  const bad: [HTMLInputElement, string][] = [];
  for (const el of els) {
    const err = errorOf(el);
    if (err) bad.push([el, err]);
  }
  if (!v(phone) && !v(email)) bad.push([phone, 'errContact'], [email, 'errContact']);
  bad.sort((a, b) => els.indexOf(a[0]) - els.indexOf(b[0]));
  for (const el of els) mark(el, bad.some(([b]) => b === el));
  if (bad.length) bad[0][0].focus();
  return bad.length ? form.dataset[bad[0][1]]! : '';
};

export const report = (form: HTMLFormElement, status: HTMLElement, err: string) => {
  status.dataset.state = err ? 'error' : '';
  if (!err) return (status.textContent = '');
  const b = document.createElement('b');
  b.textContent = form.dataset.errTitle!;
  status.replaceChildren(b, ' ', err);
};

export const watch = (form: HTMLFormElement, status: HTMLElement) => {
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name === 'phone') el.value = el.value.replace(/[^\d+\s()-]/g, '');
    if (el.name === 'email') el.value = el.value.replace(/\s/g, '');
    const pair = el.name === 'phone' || el.name === 'email' ? ['phone', 'email'] : [el.name];
    pair.forEach((n) => field(form, n)?.removeAttribute('aria-invalid'));
  });
  form.addEventListener('focusout', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name !== 'phone' && el.name !== 'email') return;
    const err = errorOf(el);
    mark(el, !!err);
    status.textContent = err ? form.dataset[err]! : '';
    status.dataset.state = err ? 'error' : '';
  });
};
