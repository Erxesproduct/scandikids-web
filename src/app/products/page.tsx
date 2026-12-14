'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

function ProductsCatalogView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSale = searchParams.get('sale') === 'true';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [onlySale, setOnlySale] = useState(initialSale);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setOnlySale(searchParams.get('sale') === 'true');
  }, [searchParams]);

  const brands = useMemo(
    () => [...new Set(PRODUCTS.map((p) => p.brand))],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && !p.categorySlugs.includes(selectedCategory)) {
        return false;
      }
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
        return false;
      }
      if (onlySale && !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt)) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.description} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [selectedCategory, selectedBrand, onlySale, query, sortBy]);

  return (
    <main className="mx-auto max-w-[1560px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#e5ddd0] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#c86d51] uppercase">
            Scandi Kids Каталог
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#1e2421]">
            Бүх бүтээгдэхүүн ({filtered.length})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7a827d]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Бараа хайх..."
              className="w-56 rounded-full border border-[#d8cfc0] bg-white py-2 pr-4 pl-10 text-sm text-[#1e2421] outline-none focus:border-[#274038]"
            />
          </div>

          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="rounded-full border border-[#d8cfc0] bg-white px-4 py-2 text-sm text-[#1e2421] outline-none focus:border-[#274038]"
            aria-label="Брэндээр шүүх"
          >
            <option value="all">Бүх брэнд</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
            className="rounded-full border border-[#d8cfc0] bg-white px-4 py-2 text-sm text-[#1e2421] outline-none focus:border-[#274038]"
            aria-label="Эрэмбэлэх"
          >
            <option value="featured">Онцлох</option>
            <option value="price-asc">Үнэ: Багаас их рүү</option>
            <option value="price-desc">Үнэ: Ихээс бага руу</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5d6661]">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Ангилал:
        </span>
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            selectedCategory === 'all'
              ? 'bg-[#274038] text-white'
              : 'border border-[#e5ddd0] bg-white text-[#1e2421] hover:border-[#274038]'
          }`}
        >
          Бүгд ({PRODUCTS.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategory === cat.slug
                ? 'bg-[#274038] text-white'
                : 'border border-[#e5ddd0] bg-white text-[#1e2421] hover:border-[#274038]'
            }`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOnlySale((v) => !v)}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            onlySale
              ? 'bg-[#c86d51] text-white'
              : 'border border-[#e5ddd0] bg-white text-[#c86d51] hover:border-[#c86d51]'
          }`}
        >
          Хямдралтай
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#e5ddd0] bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-[#1e2421]">
            Тохирох бүтээгдэхүүн олдсонгүй
          </p>
          <p className="mt-2 text-sm text-[#5d6661]">
            Хайлтын үг эсвэл шүүлтүүрээ өөрчлөөд дахин оролдоно уу.
          </p>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1560px] px-6 py-16 text-sm">Ачаалж байна...</div>}>
      <ProductsCatalogView />
    </Suspense>
  );
}
