# VB STORE — Project Structure

```
src/
├── store-data/
│   ├── products.ts       ← все товары каталога
│   ├── reviews.ts        ← отзывы
│   ├── faq.ts            ← вопросы и ответы
│   ├── settings.ts       ← настройки магазина
│   ├── advantages.ts     ← преимущества
│   └── navigation.ts     ← навигация
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── Advantages.tsx
│   │   ├── ReviewsSection.tsx
│   │   └── FAQSection.tsx
│   └── ui/
│       ├── ProductCard.tsx
│       ├── ProductGallery.tsx
│       ├── OrderModal.tsx
│       ├── LoadingScreen.tsx
│       ├── CustomCursor.tsx
│       └── Button.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── CatalogPage.tsx
│   ├── ProductPage.tsx
│   ├── SalePage.tsx
│   ├── ReviewsPage.tsx
│   ├── ContactsPage.tsx
│   └── FAQPage.tsx
├── hooks/
│   ├── useFavorites.ts
│   └── useSearch.ts
├── lib/
│   └── utils.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css

PROJECT_MEMORY/
├── PROJECT_CONTEXT.md
├── PROJECT_RULES.md
├── PROJECT_STRUCTURE.md
├── PROJECT_FUNCTIONS.md
├── README.md
├── CHANGELOG.md
├── CATALOG.md
├── SALE_PRODUCTS.md
└── REVIEWS.md

public/
├── images/
│   ├── products/
│   ├── brands/
│   ├── banners/
│   ├── categories/
│   ├── reviews/
│   ├── hero/
│   └── icons/
└── manifest.json
```
