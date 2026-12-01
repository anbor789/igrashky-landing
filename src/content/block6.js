import data from './toys.json';

const photos = import.meta.glob('../assets/toys/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const photo = (path) => photos[`../assets/toys/${path.split('/').pop()}`];

export default {
  id: 'popular',
  title: 'Найпопулярніші іграшки',
  hint: 'Наведіть курсор, і іграшки сповільняться. Натисніть на іграшку, щоб побачити опис і ціну.',
  hintTouch: 'Гортайте іграшки пальцем. Торкніться іграшки, щоб побачити опис і ціну.',
  button: 'Замовити',
  close: 'Закрити',
  toys: data.toys
    .filter((t) => t.name && photo(t.photo))
    .map((t) => ({ ...t, price: `${t.price} грн`, photo: photo(t.photo) })),
};
