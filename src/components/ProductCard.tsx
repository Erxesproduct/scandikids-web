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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6dac9] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div
        onClick={() => setActiveProduct(product)}
        className="relative aspect-[4/3.5] cursor-pointer overflow-hidden bg-[#f4efe7]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          <span className="rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-semibold text-[#244037] backdrop-blur-xs">
            {product.brand}
          </span>
          {discountPct > 0 && (
            <span className="rounded-full bg-[#d16847] px-2 py-0.5 text-[10px] font-bold text-white">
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
          className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#244037] opacity-0 shadow-sm backdrop-blur-xs transition group-hover:opacity-100 hover:bg-[#244037] hover:text-white"
          aria-label="Дэлгэрэнгүй харах"
        >
          <Eye className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        {product.subcategory && (
          <p className="text-[10px] font-semibold tracking-wide text-[#7a827d] uppercase">
            {product.subcategory}
          </p>
        )}
        <h3
          onClick={() => setActiveProduct(product)}
          className="mt-0.5 line-clamp-2 cursor-pointer text-[13px] leading-snug font-semibold text-[#1c2320] transition group-hover:text-[#244037]"
        >
          {product.name}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="font-display text-sm font-bold text-[#244037]">
              {formatMNT(product.priceMnt)}
            </p>
            {product.originalPriceMnt && (
              <p className="text-[11px] text-[#8c948f] line-through">
                {formatMNT(product.originalPriceMnt)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1, product.sizes?.[0])}
            className="inline-flex items-center gap-1 rounded-full bg-[#f4ebe0] px-2.5 py-1.5 text-[11px] font-semibold text-[#244037] transition hover:bg-[#244037] hover:text-white"
          >
            <Plus className="h-3 w-3" />
            Сагслах
          </button>
        </div>
      </div>
    </article>
  );
}
