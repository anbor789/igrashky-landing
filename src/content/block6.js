import zaichyk from '../assets/block6/zaichyk.jpg';
import umka from '../assets/block6/umka.jpg';
import keks from '../assets/block6/keks.jpg';
import olia from '../assets/block6/olia.jpg';
import olesia from '../assets/block6/olesia.jpg';
import stepan from '../assets/block6/stepan.jpg';
import ukrainka from '../assets/block6/ukrainka.jpg';
import kravets from '../assets/block6/kravets.jpg';
import mavpochka from '../assets/block6/mavpochka.jpg';
import korova from '../assets/block6/korova.jpg';
import rukozhop from '../assets/block6/rukozhop.jpg';
import mykolai from '../assets/block6/mykolai.jpg';
import toia from '../assets/block6/toia.jpg';
import svitlana from '../assets/block6/svitlana.jpg';

export default {
  id: 'popular',
  title: 'Найпопулярніші іграшки',
  hint: 'Наведіть курсор, і іграшки сповільняться. Натисніть на іграшку, щоб побачити опис і ціну.',
  hintTouch: 'Гортайте іграшки пальцем. Торкніться іграшки, щоб побачити опис і ціну.',
  button: 'Замовити в Telegram',
  close: 'Закрити',
  toys: [
    { name: 'Брязкальце «Зайчик»', price: '100 грн', category: 'Найменшим', text: 'Для найменших. З екологічно чистих матеріалів.', photo: zaichyk },
    { name: 'Ведмежа Умка', price: '500 грн', category: 'Найменшим', text: 'Чудовий подарунок для малюків.', photo: umka },
    { name: 'Зайка «Кекс»', price: '1500 грн', category: 'Допитливим', text: 'Іграшка-трансформер.', photo: keks },
    { name: 'Лялька Оля', price: '1000 грн', category: 'Допитливим', text: 'Лялька висотою 20 см.', photo: olia },
    { name: 'Мишеня Олеся', price: '200 грн', category: 'Допитливим', text: 'Маленька іграшка для маленького серця.', photo: olesia },
    { name: 'Заєць Степан', price: '500 грн', category: 'Допитливим', text: 'Іграшка 25 см. Зі знімним одягом.', photo: stepan },
    { name: 'Українка', price: '2000 грн', category: 'Естетам', text: 'Інтер’єрна іграшка, зв’язана гачком. Висота 25 см. Стоїть на підставці.', photo: ukrainka },
    { name: 'Кравець Хаим', price: '2000 грн', category: 'Естетам', text: 'Інтер’єрна лялька.', photo: kravets },
    { name: 'Мавпочка на шторі', price: '350 грн', category: 'Естетам', text: 'Іграшка для оздоблення дитячої кімнати.', photo: mavpochka },
    { name: 'Корова Ух', price: '500 грн', category: 'Естетам', text: 'Гумористична іграшка для інтер’єру. Підійде як подарунок дорослому.', photo: korova },
    { name: 'Рукожоп', price: '700 грн', category: 'Естетам', text: 'Гумористична іграшка, декор, подарунок.', photo: rukozhop },
    // TODO: категорію дасть власниця
    { name: 'Святий Миколай', price: '500 грн', category: '', text: 'Інтер’єрна лялька для душі.', photo: mykolai },
    { name: 'Собачка Тоя', price: '500 грн', category: '', text: 'Інтер’єрна лялька для душі.', photo: toia },
    { name: 'Лялька Світлана', price: '500 грн', category: '', text: 'Інтер’єрна лялька для душі.', photo: svitlana },
  ],
};
