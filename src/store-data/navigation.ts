export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export const navigation: NavItem[] = [
  { label: 'Главная', href: '/', icon: 'home' },
  { label: 'Каталог', href: '/catalog', icon: 'grid' },
  { label: 'Распродажа', href: '/sale', icon: 'tag' },
  { label: 'Отзывы', href: '/reviews', icon: 'star' },
  { label: 'Контакты', href: '/contacts', icon: 'phone' },
  { label: 'FAQ', href: '/faq', icon: 'help-circle' },
];

export const mobileNavigation: NavItem[] = [
  { label: 'Главная', href: '/', icon: 'home' },
  { label: 'Каталог', href: '/catalog', icon: 'grid' },
  { label: 'Распродажа', href: '/sale', icon: 'tag' },
  { label: 'Отзывы', href: '/reviews', icon: 'star' },
  { label: 'Контакты', href: '/contacts', icon: 'phone' },
];
