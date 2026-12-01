import privacy from './privacy.js';
import icon from '../assets/block9/smiley.svg?raw';

export default {
  id: 'ask',
  form: {
    endpoint: '/.netlify/functions/contact',
    name: 'Ваше ім’я',
    phone: 'Телефон +380 50 123 45 67',
    email: 'Email',
    hint: 'Залиште телефон або email: щось одне обов’язково.',
    errors: {
      title: 'У вас помилка! Будьте уважні.',
      name: 'Вкажіть ім’я літерами.',
      contact: 'Вкажіть телефон або email, щоб я могла відповісти.',
      phone: 'Перевірте номер: після +380 потрібно 9 цифр, наприклад +380 50 123 45 67.',
      email: 'Перевірте email. Приклад: name@gmail.com.',
      message: 'Напишіть ваше повідомлення.',
    },
    message: 'Ваше запитання',
    submit: 'Надіслати',
    sending: 'Надсилаю…',
    ok: 'Дякую! Я отримала ваше повідомлення і скоро відповім 💌',
    error: 'Не вдалося надіслати. Напишіть мені, будь ласка, у Telegram.',
    consent: 'Надсилаючи, ви погоджуєтесь з',
    consentLink: 'політикою конфіденційності',
    consentHref: privacy.href,
  },
  title: 'Я відкрита для ваших запитань!',
  lead: 'Не соромтеся писати мені',
  icon,
};
