import logo from '../assets/header/logo.svg?raw';
import telegram from '../assets/block10/telegram.svg?raw';

export default {
  logo: {
    svg: logo,
    alt: 'Гачкомрії — екоіграшки',
  },
  homeHref: '#top',
  telegramIcon: telegram,
  menu: [
    { label: 'Іграшки', href: '#toys' },
    { label: 'Популярні', href: '#popular' },
    { label: 'Майстерня', href: '#workshop' },
    { label: 'Про мене', href: '#about' },
    { label: 'Відгуки', href: '#reviews' },
    { label: 'На замовлення', href: '#order' },
    { label: 'Контакти', href: '#contacts' },
  ],
  button: 'Замовити в Telegram',
  burgerOpen: 'Відкрити меню',
  burgerClose: 'Закрити меню',
  fab: 'Написати в Telegram',
};
