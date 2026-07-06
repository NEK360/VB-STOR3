export interface Review {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  date: string;
  productId?: string;
  productName?: string;
  text: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Александр К.',
    rating: 5,
    date: '15.01.2025',
    productId: '179547019',
    productName: 'Columbia Кроссовки утепленные',
    text: 'Отличные кроссовки! Очень тёплые, удобные. Заказал 44 размер — подошёл идеально. Доставка быстрая, упаковка аккуратная. Буду заказывать ещё!',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Михаил С.',
    rating: 5,
    date: '10.01.2025',
    productId: '179904960',
    productName: 'Adidas Кроссовки утепленные',
    text: 'Брал Адидас зимние — очень доволен. Качество отличное, ноги не мёрзнут даже при -15. Рекомендую всем!',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Дмитрий П.',
    rating: 5,
    date: '05.01.2025',
    productId: '179547625',
    productName: 'Columbia Кроссовки',
    text: 'Магазин VB STORE — лучший выбор. Помогли с выбором размера, ответили быстро в телеграм. Доставили быстро. Буду заказывать ещё.',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Сергей В.',
    rating: 4,
    date: '28.12.2024',
    productId: '179547368',
    productName: 'Columbia Кроссовки утепленные',
    text: 'Хорошие кроссовки за свою цену. Качество материала на уровне. Подошва не скользит зимой. Советую брать по таблице размеров.',
    verified: true,
  },
  {
    id: 'r5',
    name: 'Андрей Н.',
    rating: 5,
    date: '20.12.2024',
    productId: '179548048',
    productName: 'Columbia утепленные (синий)',
    text: 'Заказывал через пункт выдачи Wildberries в г. Изобильный. Получил быстро. Размерная сетка соответствует описанию.',
    verified: true,
  },
  {
    id: 'r6',
    name: 'Виталий Р.',
    rating: 5,
    date: '15.12.2024',
    productId: '179904960',
    productName: 'Adidas Кроссовки',
    text: 'Третий заказ в VB STORE. Всегда отличный сервис и качественный товар. Спасибо магазину за честность и скорость доставки!',
    verified: true,
  },
  {
    id: 'r7',
    name: 'Роман Д.',
    rating: 5,
    date: '10.12.2024',
    productId: '179548279',
    productName: 'Columbia (серый/оранжевый)',
    text: 'Взял серые с оранжевым. Смотрятся отлично, качество материала хорошее. Рекомендую магазин!',
    verified: true,
  },
  {
    id: 'r8',
    name: 'Игорь М.',
    rating: 5,
    date: '05.12.2024',
    productId: '179547019',
    productName: 'Columbia утепленные',
    text: 'Ношу уже месяц — полёт нормальный! Очень тёплые и удобные. Материал качественный, подошва не скользит.',
    verified: true,
  },
];
