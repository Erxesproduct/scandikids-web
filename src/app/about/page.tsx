import { Leaf, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1560px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-[#e5ddd0] bg-white p-8 shadow-xs sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#e6efe9] px-3.5 py-1 text-xs font-semibold text-[#274038]">
          <Leaf className="h-3.5 w-3.5" />
          Бидний тухай
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold text-[#1e2421] sm:text-4xl">
          Scandi Kids — Хүүхдэд ээлтэй, байгальд ээлтэй сонголт
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#4b544f]">{BRAND.description}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {BRAND.ecoPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#e5ddd0] bg-[#faf7f2] p-5"
            >
              <ShieldCheck className="h-5 w-5 text-[#274038]" />
              <h2 className="font-display mt-3 text-base font-bold text-[#1e2421]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5d6661]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 border-t border-[#e5ddd0] pt-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1e2421]">
              Хүргэлт &amp; Буцаалтын нөхцөл
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5d6661]">
              {BRAND.deliverySummary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5d6661]">{BRAND.returnPolicy}</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#1e2421]">Дэлгүүрийн хаяг</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4b544f]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#c86d51]" />
                {BRAND.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#c86d51]" />
                <a href={BRAND.phoneHref} className="hover:underline">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#c86d51]" />
                <a href={`mailto:${BRAND.email}`} className="hover:underline">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
