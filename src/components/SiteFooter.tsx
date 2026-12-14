import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES } from '@/data/catalog';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#e5ddd0] bg-[#1e2f29] text-[#e8e3da]">
      <div className="mx-auto grid max-w-[1560px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logo}
              alt={BRAND.name}
              className="h-11 w-11 rounded-full border border-white/20 object-cover"
            />
            <div>
              <p className="font-display text-lg font-bold text-white">{BRAND.name}</p>
              <p className="text-xs text-[#b9c7c0]">{BRAND.domain}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#c6d1cc]">
            Wheat, Mikk-Line, Fabelab брэндүүдийн байгальд ээлтэй, дахин боловсруулсан болон
            органик хөвөн хүүхдийн хувцас, гутал, хоолны хэрэгслийн албан ёсны дэлгүүр.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
            Ангилал
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#c6d1cc]">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="transition hover:text-white"
                >
                  {cat.name} ({cat.count})
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
            Хүргэлт & Буцаалт
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#c6d1cc]">
            <li>{BRAND.deliverySummary}</li>
            <li>{BRAND.returnPolicy}</li>
            <li>{BRAND.paymentSummary}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
            Холбоо барих
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#c6d1cc]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e09f83]" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#e09f83]" />
              <a href={BRAND.phoneHref} className="hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#e09f83]" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3 text-xs font-semibold">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-3 py-1.5 text-white transition hover:bg-white/10"
            >
              Facebook
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-3 py-1.5 text-white transition hover:bg-white/10"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1560px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#9cb0a7] sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Scandi Kids Mongolia. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>erxes 3.0 · QPay · eBarimt дэмжигдсэн онлайн дэлгүүр</p>
        </div>
      </div>
    </footer>
  );
}
