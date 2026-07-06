export interface Advantage {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    id: 'guarantee',
    icon: 'shield',
    title: 'Гарантия',
    description: 'На каждую модель кроссовок есть гарантия 30 дней.',
  },
  {
    id: 'delivery',
    icon: 'truck',
    title: 'Доставка',
    description:
      'Доставка в любую точку РФ. Почта России, СДЭК, Boxberry, а также бесплатная доставка в пункт выдачи заказов Wildberries в г. Изобильный.',
  },
  {
    id: 'return',
    icon: 'rotate-ccw',
    title: 'Возврат',
    description: '14 дней на возврат, если товар вам не подойдет.',
  },
];
