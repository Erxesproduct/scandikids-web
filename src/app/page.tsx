import Link from 'next/link';
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const heroProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const showcaseHero = heroProducts.length >= 3 ? heroProducts : PRODUCTS.slice(0, 3);
  const featuredProducts = PRODUCTS.slice(0, 8);
  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  ).slice(0, 4);

  return (
    <main>
      {/* Editorial Nordic Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:pt-12">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-[#e5ddd0] bg-[#274038] p-6 text-[#faf7f2] shadow-xl sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#f0d9c5]">
              <Leaf className="h-3.5 w-3.5" />
              Албан ёсны дистрибьютор · Wheat · Mikk-Line · Fabelab
            </span>

            <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
              Байгальд ээлтэй Скандинав дулаан &amp; тав тух
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#d4dfd9] sm:text-base">
              {BRAND.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#c86d51] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ae573d]"
              >
                Бүх бараа үзэх ({PRODUCTS.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=outerwear"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Гадуур хувцас
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs">
              <div>
                <p className="font-display text-xl font-bold text-white">{PRODUCTS.length}+</p>
                <p className="mt-0.5 text-[#b9c7c0]">Бэлэн бараа</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-[#b9c7c0]">Эко &amp; Органик</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">24–48ц</p>
                <p className="mt-0.5 text-[#b9c7c0]">Хот доторх хүргэлт</p>
              </div>
            </div>
          </div>

          {/* Bento photo collage of real Scandi Kids products */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            {showcaseHero[0] && (
              <Link
                href="/products?category=outerwear"
                className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl bg-[#f2ece2] sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:h-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={showcaseHero[0].image}
                  alt={showcaseHero[0].name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4">
                  <p className="text-[11px] font-semibold text-[#f0d9c5]">
                    {showcaseHero[0].brand}
                  </p>
                  <p className="line-clamp-1 text-sm font-bold text-white">
                    {showcaseHero[0].name}
                  </p>
                </div>
              </Link>
            )}
            {showcaseHero.slice(1, 3).map((item) => (
              <Link
                key={item.id}
                href="/products"
                className="group relative aspect-[4/3.6] overflow-hidden rounded-3xl bg-[#f2ece2]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3.5">
                  <p className="line-clamp-1 text-xs font-bold text-white">{item.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#c86d51] uppercase">
              Ангиллаар сонгох
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#1e2421] sm:text-3xl">
              Бүх улирлын Скандинав цуглуулга
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-[#274038] hover:text-[#c86d51] sm:inline-flex"
          >
            Бүгдийг үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group overflow-hidden rounded-3xl border border-[#e5ddd0] bg-white p-2.5 shadow-xs transition hover:-translate-y-1 hover:border-[#274038]/40 hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#f2ece2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.coverImage}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-1.5 pt-3 pb-1">
                <p className="font-display text-sm font-bold text-[#1e2421] group-hover:text-[#274038]">
                  {cat.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6d7570]">{cat.count} бүтээгдэхүүн</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#c86d51] uppercase">
              Онцлох бараа
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#1e2421] sm:text-3xl">
              Эцэг эхчүүдийн хамгийн их сонгодог
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#274038] hover:text-[#c86d51]"
          >
            Бүх {PRODUCTS.length} бараа <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Discounted Highlights */}
      {discountedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="rounded-[2rem] border border-[#e5ddd0] bg-[#f2ece2]/80 p-6 sm:p-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c86d51] px-3 py-1 text-xs font-bold text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  Хямдралтай санал
                </span>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#1e2421] sm:text-3xl">
                  Улирлын онцгой хямдрал
                </h2>
              </div>
              <Link
                href="/products?sale=true"
                className="hidden items-center gap-1 text-sm font-semibold text-[#274038] hover:text-[#c86d51] sm:inline-flex"
              >
                Бүх хямдрал <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {discountedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Official Scandinavian Brands & Eco Promises */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {BRAND.partnerBrands.map((b) => (
            <div
              key={b.name}
              className="rounded-3xl border border-[#e5ddd0] bg-white p-7 shadow-xs"
            >
              <p className="text-xs font-semibold tracking-wider text-[#c86d51] uppercase">
                {b.origin}
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#274038]">{b.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5d6661]">{b.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-3xl border border-[#e5ddd0] bg-[#e6efe9]/70 p-6 sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#274038]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1e2421]">Шуурхай хүргэлт</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b544f]">
                {BRAND.deliverySummary}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#274038]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1e2421]">Буцаалт &amp; Солилт</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b544f]">
                {BRAND.returnPolicy}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-[#274038]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1e2421]">Зайсан дэлгүүр</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b544f]">
                {BRAND.address} · Утас: {BRAND.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
