const NAME = /^[\p{L}'’ʼ. -]{2,80}$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
const PHONE = /^\+?[\d\s()-]+$/;

const field = (form: HTMLFormElement, n: string) => form.elements.namedItem(n) as HTMLInputElement;

export const check = (form: HTMLFormElement) => {
  const [name, phone, email, text] = ['name', 'phone', 'email', 'message'].map((n) => field(form, n));
  const v = (el: HTMLInputElement) => el.value.trim();
  const digits = v(phone).replace(/\D/g, '').length;
  const bad: [HTMLInputElement, string][] = [];

  if (!NAME.test(v(name))) bad.push([name, 'errName']);
  if (!v(phone) && !v(email)) bad.push([phone, 'errContact'], [email, 'errContact']);
  if (v(phone) && (!PHONE.test(v(phone)) || digits < 10 || digits > 15)) bad.push([phone, 'errPhone']);
  if (v(email) && !EMAIL.test(v(email))) bad.push([email, 'errEmail']);
  if (v(text).length < 3) bad.push([text, 'errMessage']);

  for (const el of [name, phone, email, text]) {
    if (bad.some(([b]) => b === el)) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  }
  if (bad.length) bad[0][0].focus();
  return bad.length ? form.dataset[bad[0][1]]! : '';
};

export const watch = (form: HTMLFormElement) =>
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    const pair = el.name === 'phone' || el.name === 'email' ? ['phone', 'email'] : [el.name];
    pair.forEach((n) => field(form, n).removeAttribute('aria-invalid'));
  });
