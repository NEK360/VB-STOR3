import { useState, useMemo } from 'react';
import { products } from '../store-data/products';
import type { Product } from '../store-data/products';

export function useSearch() {
  const [query, setQuery] = useState('');

  const results = useMemo<Product[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return { query, setQuery, results, hasResults: results.length > 0 };
}
