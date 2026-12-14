'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

interface ProductCarouselSectionProps {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel: string;
  products: Product[];
  variant?: 'default' | 'sale';
}

export function ProductCarouselSection({
  eyebrow,
  title,
  href,
  linkLabel,
  products,
  variant = 'default',
}: ProductCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const isSale = variant === 'sale';

  return (
    <section className="mx-auto max-w-[1560px] px-4 py-7 sm:px-6 lg:px-8">
      <div
        className={
          isSale
            ? 'rounded-[2rem] border border-[#ebd7c5] bg-gradient-to-br from-[#fff3ea] via-[#fdf7f0] to-[#f4ece2] p-5 shadow-xs sm:p-7'
            : ''
        }
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            {isSale ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d16847] px-3 py-1 text-[11px] font-bold text-white">
                <Sparkles className="h-3 w-3" />
                {eyebrow}
              </span>
            ) : (
              <p className="text-xs font-semibold tracking-wider text-[#d16847] uppercase">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display mt-1.5 text-xl font-bold text-[#1c2320] sm:text-2xl">
              {title}
            </h2>
          </div>

          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#244037] transition hover:text-[#d16847]"
          >
            {linkLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative mt-5">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Өмнөх бараанууд"
            className="absolute top-1/2 -left-2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#244037] shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#244037] hover:text-white sm:-left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Single-row horizontal product rail */}
          <div
            ref={scrollRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-1"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="w-[215px] shrink-0 snap-start sm:w-[235px] lg:w-[252px]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Дараагийн бараанууд"
            className="absolute top-1/2 -right-2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#244037] shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#244037] hover:text-white sm:-right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
