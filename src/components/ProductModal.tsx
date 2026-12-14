'use client';

import { useState } from 'react';
import { Check, Leaf, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

export function ProductModal() {
  const { activeProduct, setActiveProduct, addToCart } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  if (!activeProduct) return null;

  const images = activeProduct.images.length ? activeProduct.images : [activeProduct.image];
  const currentImg = images[selectedImageIdx] ?? images[0];
  const chosenSize = selectedSize ?? activeProduct.sizes?.[0];

  const handleClose = () => {
    setSelectedImageIdx(0);
    setSelectedSize(undefined);
    setActiveProduct(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#e5ddd0] bg-[#faf7f2] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1e2421] shadow-xs hover:bg-white"
          aria-label="Хаах"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-[#f2ece2] p-5">
          <div className="aspect-[4/4.5] overflow-hidden rounded-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentImg}
              alt={activeProduct.name}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.slice(0, 6).map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    idx === selectedImageIdx
                      ? 'border-[#274038]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#e6efe9] px-3 py-1 text-xs font-semibold text-[#274038]">
              {activeProduct.brand}
            </span>
            <span className="text-xs text-[#6d7570]">SKU: {activeProduct.sku}</span>
          </div>

          <h2 className="font-display mt-3 text-2xl font-bold text-[#1e2421]">
            {activeProduct.name}
          </h2>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-2xl font-extrabold text-[#274038]">
              {formatMNT(activeProduct.priceMnt)}
            </span>
            {activeProduct.originalPriceMnt && (
              <span className="text-sm text-[#8c948f] line-through">
                {formatMNT(activeProduct.originalPriceMnt)}
              </span>
            )}
          </div>

          {activeProduct.sizes && activeProduct.sizes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-[#5d6661] uppercase">
                Хэмжээ / Сонголт
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {activeProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      chosenSize === size
                        ? 'border-[#274038] bg-[#274038] text-white'
                        : 'border-[#d8cfc0] bg-white text-[#1e2421] hover:border-[#274038]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[#4b544f]">
            {activeProduct.description}
          </p>

          <div className="mt-6 space-y-2 rounded-2xl border border-[#e5ddd0] bg-white p-4 text-xs text-[#4b544f]">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-[#274038]" />
              <span>Байгальд ээлтэй, хүүхдийн арьсанд харшилгүй Скандинав стандарт</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#274038]" />
              <span>24 цагт буцаах, 48 цагт солих баталгаатай</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#274038]" />
              <span>QPay төлбөр + eBarimt цахим баримт шууд үүснэ</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(activeProduct, 1, chosenSize);
              handleClose();
            }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#274038] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1b2f29]"
          >
            <ShoppingBag className="h-4 w-4" />
            Сагсанд нэмэх — {formatMNT(activeProduct.priceMnt)}
          </button>
        </div>
      </div>
    </div>
  );
}
