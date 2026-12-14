'use client';

import { Eye, Plus } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, setActiveProduct } = useStore();
  const discountPct =
    product.originalPriceMnt && product.originalPriceMnt > product.priceMnt
      ? Math.round(
          ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
        )
      : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#e5ddd0] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div
        onClick={() => setActiveProduct(product)}
        className="relative aspect-[4/4.6] cursor-pointer overflow-hidden bg-[#f4efe7]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#274038] backdrop-blur-xs">
            {product.brand}
          </span>
          {discountPct > 0 && (
            <span className="rounded-full bg-[#c86d51] px-2.5 py-1 text-[11px] font-bold text-white">
              -{discountPct}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveProduct(product);
          }}
          className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#274038] opacity-0 shadow-sm backdrop-blur-xs transition group-hover:opacity-100 hover:bg-[#274038] hover:text-white"
          aria-label="Дэлгэрэнгүй харах"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        {product.subcategory && (
          <p className="text-[11px] font-semibold tracking-wide text-[#7a827d] uppercase">
            {product.subcategory}
          </p>
        )}
        <h3
          onClick={() => setActiveProduct(product)}
          className="mt-1 line-clamp-2 cursor-pointer text-sm font-semibold text-[#1e2421] transition group-hover:text-[#274038]"
        >
          {product.name}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="font-display text-base font-bold text-[#274038]">
              {formatMNT(product.priceMnt)}
            </p>
            {product.originalPriceMnt && (
              <p className="text-xs text-[#8c948f] line-through">
                {formatMNT(product.originalPriceMnt)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1, product.sizes?.[0])}
            className="inline-flex items-center gap-1 rounded-full bg-[#f2ece2] px-3 py-2 text-xs font-semibold text-[#274038] transition hover:bg-[#274038] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Сагслах
          </button>
        </div>
      </div>
    </article>
  );
}
