import bear from '../assets/block10/vedmezha.svg?raw';
import thread from '../assets/block10/nytka.svg?raw';
import ball from '../assets/block10/klubok.svg?raw';
import telegram from '../assets/block10/telegram.svg?raw';
import email from '../assets/block10/email.svg?raw';
import instagram from '../assets/block10/instagram.svg?raw';
import site from './site.js';
import privacy from './privacy.js';

export default {
  id: 'contacts',
  bear,
  bearLabel: 'Ведмежа махає лапкою',
  thread,
  ball,
  title: 'Дякую, що зазирнули!',
  button: 'Замовити іграшку',
  contacts: [
    { label: 'Telegram', href: site.telegram, icon: telegram },
    { label: 'Написати мені', href: '#ask', icon: email, local: true },
    { label: 'Instagram', href: site.instagram, icon: instagram },
  ],
  copy: '© 2026 ·',
  privacy: { label: privacy.title, href: privacy.href },
};
