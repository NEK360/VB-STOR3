# VB STORE — Project Functions

## Hooks
- `useFavorites` — manage favorite products in localStorage
- `useSearch` — live search across products

## Utils
- `cn()` — merge Tailwind classes
- `formatPrice()` — format price in RUB
- `groupProducts()` — group product variants by article ID

## Components
- `Header` — navigation, logo, search, favorites count
- `Footer` — links, contacts, working hours
- `MobileNav` — bottom navigation for mobile
- `Hero` — full screen hero section
- `ProductCard` — product card with hover effects
- `ProductGallery` — image gallery with transitions
- `OrderModal` — order form modal (sends to vbshop456@gmail.com)
- `LoadingScreen` — animated loading screen
- `CustomCursor` — custom cursor for desktop

## Data Functions
- Products read from `src/store-data/products.ts`
- Reviews from `src/store-data/reviews.ts`
- Settings from `src/store-data/settings.ts`
- FAQ from `src/store-data/faq.ts`
- Advantages from `src/store-data/advantages.ts`
