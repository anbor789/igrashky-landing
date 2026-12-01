const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  let data;
  try {
    data = await req.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  if (data.website) return Response.json({ ok: true });

  const name = clean(data.name, 80);
  const phone = clean(data.phone, 20);
  const email = clean(data.email, 120);
  const message = clean(data.message, 2000);
  const toy = clean(data.toy, 120);
  const phoneOk = !phone || (/^\+?[\d\s()-]+$/.test(phone) && /^(?:380|0)[1-9]\d{8}$/.test(phone.replace(/\D/g, '')));
  const emailOk = !email || /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email);
  if (!name || !message || !(phone || email) || !phoneOk || !emailOk) return new Response('Bad request', { status: 400 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return new Response('Not configured', { status: 500 });

  const head = toy ? `🧸 Нове замовлення з сайту\n\nІграшка: ${toy}\n` : '🧸 Нове повідомлення з сайту\n\n';
  const text = `${head}Ім’я: ${name}\n${phone ? `Телефон: ${phone}\n` : ''}${email ? `Email: ${email}\n` : ''}\n${message}`;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  });

  return res.ok ? Response.json({ ok: true }) : new Response('Telegram error', { status: 502 });
};
