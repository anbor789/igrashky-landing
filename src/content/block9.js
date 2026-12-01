import privacy from './privacy.js';
import icon from '../assets/block9/smiley.svg?raw';

export default {
  id: 'ask',
  form: {
    endpoint: '/.netlify/functions/contact',
    name: 'Ваше ім’я',
    contact: 'Telegram, Instagram або email для відповіді',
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
