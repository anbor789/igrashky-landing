import ideia from '../assets/block5/ideia.svg?raw';
import nytky from '../assets/block5/nytky.svg?raw';
import hachok from '../assets/block5/hachok.svg?raw';
import zbyrannia from '../assets/block5/zbyrannia.svg?raw';
import vantazhivka from '../assets/block5/vantazhivka.svg?raw';
import vedmedyk from '../assets/block5/vedmedyk.svg?raw';
import zaichyk from '../assets/block5/zaichyk.svg?raw';
import house from '../assets/block5/budynochok.svg?raw';

export default {
  id: 'workshop',
  title: 'Як народжуються іграшки',
  steps: [
    { icon: ideia, text: 'Кожна іграшка починається з ідеї: персонажа, малюнка чи вашого фото.' },
    { icon: nytky, text: 'Підбираю м’які нитки, приємні на дотик, і потрібні кольори.' },
    { icon: hachok, text: 'В’яжу спицями і гачком, деталь за деталлю: голівка, лапки, вушка.' },
    { icon: zbyrannia, text: 'Збираю, надійно кріплю очі, за потреби шию одяг. Іграшка міцна й безпечна для дітей.' },
  ],
  house,
  benefits: [
    { icon: vantazhivka, title: 'Термінові замовлення', text: 'Виконую термінові замовлення нескладних іграшок від 3-х днів.' },
    { icon: vedmedyk, title: 'Безпечні для дітей', text: 'Гіпоалергенна пряжа, надійно закріплені очі й деталі.' },
    { icon: zaichyk, title: 'Багато задоволених клієнтів', text: 'Мої іграшки вже живуть у багатьох родинах і радують дітей і дорослих.' },
  ],
};
