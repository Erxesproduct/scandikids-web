import Link from 'next/link';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';
import { ProductCarouselSection } from '@/components/ProductCarouselSection';

export default function HomePage() {
  const heroProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const showcaseHero = heroProducts.length >= 3 ? heroProducts : PRODUCTS.slice(0, 3);

  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  );
  const featuredProducts = PRODUCTS.filter(
    (p) => !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  ).slice(0, 14);

  return (
    <main>
      {/* Wide Editorial Nordic Hero */}
      <section className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-[#e6dac9] bg-gradient-to-br from-[#244037] via-[#203931] to-[#172b25] p-6 text-[#faf7f2] shadow-xl sm:p-9 lg:grid-cols-12 lg:p-11">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#f4d6be]">
              <Leaf className="h-3.5 w-3.5" />
              Албан ёсны дистрибьютор · Wheat · Mikk-Line · Fabelab
            </span>

            <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
              Байгальд ээлтэй Скандинав дулаан &amp; тав тух
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#d7e3dd] sm:text-base">
              {BRAND.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#d16847] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b65234]"
              >
                Бүх бараа үзэх ({PRODUCTS.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Хямдралтай бараа ({discountedProducts.length})
              </Link>
            </div>

            <div className="grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-5 text-xs">
              <div>
                <p className="font-display text-xl font-bold text-white">{PRODUCTS.length}+</p>
                <p className="mt-0.5 text-[#b9c9c2]">Бэлэн бараа</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-[#b9c9c2]">Эко &amp; Органик</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">24–48ц</p>
                <p className="mt-0.5 text-[#b9c9c2]">Хот доторх хүргэлт</p>
              </div>
            </div>
          </div>

          {/* Bento photo collage of real Scandi Kids products */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            {showcaseHero[0] && (
              <Link
                href="/products?category=outerwear"
                className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl bg-[#f4ebe0] sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:h-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={showcaseHero[0].image}
                  alt={showcaseHero[0].name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4">
                  <p className="text-[11px] font-semibold text-[#f4d6be]">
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
                className="group relative aspect-[4/3.1] overflow-hidden rounded-3xl bg-[#f4ebe0]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3">
                  <p className="line-clamp-1 text-xs font-bold text-white">{item.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Categories Strip */}
      <section className="mx-auto max-w-[1560px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-lg font-bold text-[#1c2320] sm:text-xl">
              Ангиллаар сонгох
            </h2>
            <span className="hidden text-xs text-[#58635e] sm:inline">
              Бүх улирлын Скандинав цуглуулга
            </span>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#244037] hover:text-[#d16847] sm:text-sm"
          >
            Бүгдийг үзэх <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-[#e6dac9] bg-white/90 p-2 shadow-xs backdrop-blur-xs transition hover:-translate-y-0.5 hover:border-[#244037]/40 hover:bg-white hover:shadow-sm"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#f4ebe0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.coverImage}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display truncate text-xs font-bold text-[#1c2320] group-hover:text-[#244037]">
                  {cat.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#68736d]">{cat.count} бараа</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 1-Row Featured Products Carousel with 2-side arrows */}
      <ProductCarouselSection
        eyebrow="Онцлох бараа"
        title="Эцэг эхчүүдийн хамгийн их сонгодог"
        href="/products"
        linkLabel={`Бүх ${PRODUCTS.length} бараа`}
        products={featuredProducts}
        variant="default"
      />

      {/* Separate 1-Row Discounted Products Carousel with 2-side arrows */}
      <ProductCarouselSection
        eyebrow="Хямдралтай санал"
        title="Улирлын онцгой хямдралтай бараанууд"
        href="/products?sale=true"
        linkLabel={`Бүх хямдрал (${discountedProducts.length})`}
        products={discountedProducts}
        variant="sale"
      />

      {/* Official Scandinavian Brands & Eco Promises */}
      <section className="mx-auto max-w-[1560px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {BRAND.partnerBrands.map((b) => (
            <div
              key={b.name}
              className="rounded-3xl border border-[#e6dac9] bg-white/90 p-6 shadow-xs backdrop-blur-xs"
            >
              <p className="text-xs font-semibold tracking-wider text-[#d16847] uppercase">
                {b.origin}
              </p>
              <h3 className="font-display mt-1 text-xl font-bold text-[#244037]">{b.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#58635e]">{b.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 rounded-3xl border border-[#d6e4db] bg-[#e4f0e9]/85 p-6 sm:grid-cols-3 sm:p-7">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#244037]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1c2320]">Шуурхай хүргэлт</p>
              <p className="mt-1 text-xs leading-relaxed text-[#46534d]">
                {BRAND.deliverySummary}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#244037]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1c2320]">Буцаалт &amp; Солилт</p>
              <p className="mt-1 text-xs leading-relaxed text-[#46534d]">
                {BRAND.returnPolicy}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-[#244037]" />
            <div>
              <p className="font-display text-sm font-bold text-[#1c2320]">Зайсан дэлгүүр</p>
              <p className="mt-1 text-xs leading-relaxed text-[#46534d]">
                {BRAND.address} · Утас: {BRAND.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
