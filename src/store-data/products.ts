// ============================================================
// CATALOG — ВСТАВЬТЕ ТОВАРЫ ТОЛЬКО СЮДА
// Компоненты автоматически построят каталог из этих данных
// ============================================================

export interface ProductSize {
  size: string;
  insole?: string;
  barcode?: string;
  stock: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface Product {
  id: string;
  article: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  images: string[];
  sizes: ProductSize[];
  colors: string[];
  season?: string;
  gender: string;
  material?: string;
  isNew: boolean;
  isFeatured: boolean;
  isSale: boolean;
  rating: number;
  reviewsCount: number;
  available: boolean;
  wbUrl?: string;
  tags: string[];
}

export const products: Product[] = [
  // ─── Columbia 179547019 (черный вариант) ───────────────────
  {
    id: '179547019',
    article: '179547019',
    name: 'Кроссовки утепленные Columbia',
    brand: 'Columbia',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Columbia — идеальный выбор для зимнего сезона. Эти мужские кроссовки идеально подходят для зимних условий. Они обеспечат надежную защиту от холода и влаги, благодаря своей утепленной конструкции. Плотная подошва обеспечивает максимальное сцепление с поверхностью и надежную поддержку ноги. Благодаря широкой и комфортной посадке, эти утепленные кроссовки Columbia идеально подойдут не только подросткам, но и взрослым мужчинам.\n\nМатериал, из которого изготовлены кроссовки, обеспечивает дополнительное тепло и комфорт в холодные дни. Их мягкая и уютная подкладка делает их особенно приятными для носки.\n\nПри выборе размера руководствуйтесь следующими параметрами: Размер 41 — длина стопы 26 см, 42 — 27 см, 43 — 27,5 см, 44 — 28 см, 45 — 28,5 см, 46 — 29,5 см.',
    price: 4290,
    oldPrice: 5490,
    discount: 22,
    images: [
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/5.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038705054736', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038705054743', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038705054750', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038705054767', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038705054774', stock: 'low_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038705065640', stock: 'in_stock' },
    ],
    colors: ['черный', 'темно-серый', 'черный меланж', 'серый меланж', 'красный'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина',
    isNew: false,
    isFeatured: true,
    isSale: true,
    rating: 4.8,
    reviewsCount: 24,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179547019/detail.aspx',
    tags: ['зима', 'утепленные', 'columbia', 'мужские'],
  },

  // ─── Columbia 179547368 (темный вариант) ──────────────────
  {
    id: '179547368',
    article: '179547368',
    name: 'Кроссовки утепленные Columbia Termo',
    brand: 'Columbia',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Columbia — идеальный выбор для зимнего сезона. Эти мужские теплые кроссовки идеально подходят для зимних условий. Они обеспечат надежную защиту от холода и влаги, благодаря своей утепленной конструкции. Плотная подошва обеспечивает максимальное сцепление с поверхностью и надежную поддержку ноги.\n\nМягкая и уютная термо подкладка делает их особенно приятными для носки. Сочетание прочных материалов с качественной резиновой подошвой гарантирует долговечность и высокую износостойкость.\n\nПри выборе размера: 41 — 26 см, 42 — 27 см, 43 — 27,5 см, 44 — 28 см, 45 — 28,5 см, 46 — 29,5 см.',
    price: 4670,
    oldPrice: 5490,
    discount: 15,
    images: [
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/5.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/6.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547368/images/big/7.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038705064261', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038705064278', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038705064285', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038705064292', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038705064308', stock: 'in_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038705064315', stock: 'low_stock' },
    ],
    colors: ['черный', 'светло-серый', 'яркий оранжевый', 'темно-серый', 'темно-серый меланж'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина, термоподкладка',
    isNew: false,
    isFeatured: true,
    isSale: true,
    rating: 4.9,
    reviewsCount: 18,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179547368/detail.aspx',
    tags: ['зима', 'утепленные', 'columbia', 'термо', 'мужские'],
  },

  // ─── Columbia 179547625 (красный акцент) ──────────────────
  {
    id: '179547625',
    article: '179547625',
    name: 'Кроссовки утепленные Columbia Sport',
    brand: 'Columbia',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Columbia — стильный и функциональный выбор для зимнего сезона. Эти мужские кроссовки идеально подходят для зимних условий. Они обеспечат надежную защиту от холода и влаги, благодаря своей утепленной конструкции.\n\nМатериал обеспечивает дополнительное тепло и комфорт в холодные дни. Их мягкая и уютная подкладка делает их особенно приятными для носки. Удобные шнурки позволяют легко регулировать посадку, а эргономичный дизайн идеально подходит для ходьбы и занятий спортом.\n\nПри выборе размера: 41 — 26 см, 42 — 27 см, 43 — 27,5 см, 44 — 28 см, 45 — 28,5 см, 46 — 29,5 см.',
    price: 4490,
    images: [
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/5.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/6.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179547/179547625/images/big/7.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038705074109', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038705074116', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038705074123', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038705074130', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038705074147', stock: 'in_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038705074154', stock: 'in_stock' },
    ],
    colors: ['черный', 'темно-серый', 'светло-серый', 'красный'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина',
    isNew: true,
    isFeatured: false,
    isSale: false,
    rating: 4.7,
    reviewsCount: 12,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179547625/detail.aspx',
    tags: ['зима', 'утепленные', 'columbia', 'новинка', 'мужские'],
  },

  // ─── Columbia 179548048 (синий) ───────────────────────────
  {
    id: '179548048',
    article: '179548048',
    name: 'Кроссовки утепленные Columbia Blue',
    brand: 'Columbia',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Columbia — идеальный выбор для зимнего сезона. Стильная синяя расцветка в сочетании с надежной защитой от холода и влаги. Плотная подошва обеспечивает максимальное сцепление с поверхностью.\n\nМатериал обеспечивает дополнительное тепло и комфорт в холодные дни. Columbia — известный бренд, который изготавливает качественные и стильные виды обуви.\n\nПри выборе размера: 41 — 26 см, 42 — 27 см, 43 — 27,5 см, 44 — 28 см, 45 — 28,5 см, 46 — 29,5 см.',
    price: 4590,
    images: [
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/5.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/6.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548048/images/big/7.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038705105476', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038705105483', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038705105490', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038705105506', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038705105513', stock: 'low_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038705105520', stock: 'in_stock' },
    ],
    colors: ['синий', 'темно-синий джинсовый', 'черный меланж', 'темно-серый', 'светло-серый'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина',
    isNew: true,
    isFeatured: false,
    isSale: false,
    rating: 4.6,
    reviewsCount: 9,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179548048/detail.aspx',
    tags: ['зима', 'утепленные', 'columbia', 'синий', 'мужские'],
  },

  // ─── Columbia 179548279 (серый/оранжевый неон) ────────────
  {
    id: '179548279',
    article: '179548279',
    name: 'Кроссовки утепленные Columbia Neon',
    brand: 'Columbia',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Columbia с ярким оранжевым акцентом — для тех, кто ценит стиль и функциональность. Эти мужские кроссовки идеально подходят для зимних условий. Надежная защита от холода и влаги благодаря утепленной конструкции.\n\nСочетание прочных материалов с качественной резиновой подошвой гарантирует долговечность и высокую износостойкость.\n\nПри выборе размера: 41 — 26 см, 42 — 27 см, 43 — 27,5 см, 44 — 28 см, 45 — 28,5 см, 46 — 29,5 см.',
    price: 4490,
    images: [
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/5.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/6.webp',
      'https://basket-12.wbbasket.ru/vol1795/part179548/179548279/images/big/7.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038705110203', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038705110210', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038705110227', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038705110234', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038705110241', stock: 'in_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038705110258', stock: 'in_stock' },
    ],
    colors: ['серый', 'светло-серый', 'темно-серый', 'черный', 'оранжевый неон'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина',
    isNew: false,
    isFeatured: false,
    isSale: false,
    rating: 4.7,
    reviewsCount: 7,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179548279/detail.aspx',
    tags: ['зима', 'утепленные', 'columbia', 'неон', 'мужские'],
  },

  // ─── Adidas 179904960 ─────────────────────────────────────
  {
    id: '179904960',
    article: '179904960',
    name: 'Кроссовки утепленные Adidas Winter',
    brand: 'adidas',
    category: 'Кроссовки',
    description:
      'Кроссовки утепленные Adidas — идеальный выбор для зимнего сезона. Эти мужские кроссовки идеально подходят для зимних условий. Надежная защита от холода и влаги. Плотная подошва обеспечивает максимальное сцепление с поверхностью и надежную поддержку ноги.\n\nМатериал обеспечивает дополнительное тепло и комфорт в холодные дни. Мягкая и уютная подкладка делает их особенно приятными для носки. Удобные шнурки позволяют легко регулировать посадку, а эргономичный дизайн идеально подходит для ходьбы и занятий спортом.\n\nПри выборе размера: 41 — 26 см (40), 42 — 27 см (41), 43 — 27,5 см (42), 44 — 28 см (43), 45 — 28,5 см (44), 46 — 29,5 см (45).',
    price: 4490,
    oldPrice: 5990,
    discount: 25,
    images: [
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/1.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/2.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/3.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/4.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/5.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/6.webp',
      'https://basket-12.wbbasket.ru/vol1799/part179904/179904960/images/big/7.webp',
    ],
    sizes: [
      { size: '41', insole: '26 см', barcode: '2038718266058', stock: 'in_stock' },
      { size: '42', insole: '27 см', barcode: '2038718266065', stock: 'in_stock' },
      { size: '43', insole: '27,5 см', barcode: '2038718266072', stock: 'in_stock' },
      { size: '44', insole: '28 см', barcode: '2038718266089', stock: 'in_stock' },
      { size: '45', insole: '28,5 см', barcode: '2038718266096', stock: 'in_stock' },
      { size: '46', insole: '29,5 см', barcode: '2038718266102', stock: 'low_stock' },
    ],
    colors: ['черный', 'серый', 'темно-серый', 'графит', 'черный графит'],
    season: 'Зима',
    gender: 'Мужской',
    material: 'Текстиль, резина',
    isNew: false,
    isFeatured: true,
    isSale: true,
    rating: 4.9,
    reviewsCount: 31,
    available: true,
    wbUrl: 'https://www.wildberries.ru/catalog/179904960/detail.aspx',
    tags: ['зима', 'утепленные', 'adidas', 'мужские', 'хит'],
  },
];

// Утилиты для работы с каталогом
export const getFeaturedProducts = () => products.filter((p) => p.isFeatured);
export const getSaleProducts = () => products.filter((p) => p.isSale);
export const getNewProducts = () => products.filter((p) => p.isNew);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByBrand = (brand: string) =>
  products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
export const getAllBrands = () => [...new Set(products.map((p) => p.brand))];
export const getAllCategories = () => [...new Set(products.map((p) => p.category))];
export const getAllSizes = () =>
  [...new Set(products.flatMap((p) => p.sizes.map((s) => s.size)))].sort(
    (a, b) => Number(a) - Number(b)
  );
