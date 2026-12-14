'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүх бараа' },
  { href: '/products?category=outerwear', label: 'Гадуур хувцас' },
  { href: '/products?category=footwear', label: 'Гутал' },
  { href: '/products?category=feeding', label: 'Хоолны хэрэгсэл' },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5ddd0]/90 bg-[#faf7f2]/92 backdrop-blur-md">
      <div className="bg-[#274038] text-[#f5efe6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <p className="truncate">
            Wheat · Mikk-Line · Fabelab — Скандинавын албан ёсны эко хүүхдийн дэлгүүр
          </p>
          <a
            href={BRAND.phoneHref}
            className="hidden items-center gap-1.5 font-medium text-[#f5efe6] hover:text-[#e6c3a5] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {BRAND.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="h-10 w-10 rounded-full border border-[#e5ddd0] object-cover shadow-xs"
          />
          <div>
            <span className="font-display block text-lg font-bold tracking-tight text-[#274038]">
              {BRAND.name}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#5d6661]">
              NORDIC ECO KIDS · MONGOLIA
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href.split('?')[0] && !item.href.includes('?');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#274038] text-white'
                    : 'text-[#1e2421] hover:bg-[#ede5d8] hover:text-[#274038]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#274038] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1b2f29]"
            aria-label="Сагс нээх"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Сагс</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c86d51] px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5ddd0] bg-white text-[#274038] lg:hidden"
            aria-label="Цэс"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e5ddd0] bg-[#faf7f2] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1e2421] hover:bg-[#ede5d8]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
