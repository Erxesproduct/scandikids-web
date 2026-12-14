'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

const HEADER_SHORTCUTS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүх бараа' },
  { href: '/products?category=outerwear', label: 'Гадуур хувцас' },
  { href: '/products?category=clothing', label: 'Өдөр тутмын' },
  { href: '/products?category=footwear', label: 'Гутал' },
  { href: '/products?category=wool', label: 'Мерино ноос' },
  { href: '/products?category=feeding', label: 'Хоолны хэрэгсэл' },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6dac9]/90 bg-[#fffaf2]/92 shadow-[0_2px_18px_rgba(36,64,55,0.06)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="h-10 w-10 rounded-full border border-[#e6dac9] object-cover shadow-xs"
          />
          <div>
            <span className="font-display block text-lg font-bold tracking-tight text-[#244037]">
              {BRAND.name}
            </span>
            <span className="block text-[10px] font-semibold tracking-widest text-[#68736d] uppercase">
              Wheat · Mikk-Line · Fabelab
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {HEADER_SHORTCUTS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href.split('?')[0] && !item.href.includes('?');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                  isActive
                    ? 'bg-[#244037] text-white'
                    : 'text-[#1c2320] hover:bg-[#f0e5d5] hover:text-[#244037]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/products?sale=true"
            className="ml-1 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#fdeae3] px-3 py-1.5 text-[13px] font-semibold text-[#c55939] transition hover:bg-[#d16847] hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Хямдрал
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={BRAND.phoneHref}
            className="hidden items-center gap-1.5 rounded-full border border-[#e6dac9] bg-white px-3.5 py-2 text-xs font-semibold text-[#244037] transition hover:border-[#244037] md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#d16847]" />
            {BRAND.phone}
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#244037] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#192e27]"
            aria-label="Сагс нээх"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Сагс</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d16847] px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dac9] bg-white text-[#244037] xl:hidden"
            aria-label="Цэс"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e6dac9] bg-[#fffaf2] px-4 py-3 xl:hidden">
          <nav className="flex flex-wrap gap-1.5">
            {HEADER_SHORTCUTS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#e6dac9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1c2320] hover:border-[#244037]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/products?sale=true"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 rounded-full bg-[#d16847] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Sparkles className="h-3 w-3" />
              Хямдрал
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
