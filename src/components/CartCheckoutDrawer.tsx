'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';
import {
  DELIVERY_ZONES,
  ORDER_STATUS_STEPS,
  calculateDeliveryFee,
  type DeliveryZoneId,
  type OrderStatusId,
} from '@/data/delivery';
import { createQPayInvoice, type QPayInvoice } from '@/lib/qpay';
import {
  buildEBarimtReceipt,
  isValidMongolianTin,
  type EBarimtReceipt,
  type EBarimtSelection,
} from '@/lib/ebarimt';
import { QPayPanel } from '@/components/QPayPanel';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';

type CheckoutStep = 'cart' | 'checkout' | 'payment' | 'receipt';

export function CartCheckoutDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [zoneId, setZoneId] = useState<DeliveryZoneId>('ub-standard');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [ebarimt, setEbarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [orderNumber, setOrderNumber] = useState('');
  const [invoice, setInvoice] = useState<QPayInvoice | null>(null);
  const [receipt, setReceipt] = useState<EBarimtReceipt | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatusId>('created');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isCartOpen) return null;

  const deliveryFee = cart.length > 0 ? calculateDeliveryFee(zoneId) : 0;
  const grandTotal = cartSubtotal + deliveryFee;

  const handleClose = () => {
    setCartOpen(false);
    if (step === 'receipt') {
      setStep('cart');
      setInvoice(null);
      setReceipt(null);
      setOrderStatus('created');
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim() || customerPhone.trim().length < 8) {
      setErrorMsg('Нэр болон 8 оронтой утасны дугаараа оруулна уу.');
      return;
    }
    if (zoneId !== 'pickup-zaisan' && !customerAddress.trim()) {
      setErrorMsg('Хүргэлтийн хаягаа оруулна уу.');
      return;
    }
    if (ebarimt.type === 'organization' && !isValidMongolianTin(ebarimt.orgTin)) {
      setErrorMsg('Байгууллагын 7 оронтой регистр (ТТД) зөв оруулна уу.');
      return;
    }

    const num = `SK-${String(Date.now()).slice(-6)}`;
    setOrderNumber(num);
    setInvoice(createQPayInvoice({ orderNumber: num, amountMnt: grandTotal }));
    setOrderStatus('created');
    setStep('payment');
  };

  const handleConfirmQPay = () => {
    const built = buildEBarimtReceipt({
      orderNumber,
      selection: ebarimt,
      subtotalMnt: cartSubtotal,
      deliveryFeeMnt: deliveryFee,
    });
    setReceipt(built);
    setOrderStatus('paid');
    clearCart();
    setStep('receipt');
  };

  const handleAdvanceStatus = () => {
    const idx = ORDER_STATUS_STEPS.findIndex((s) => s.id === orderStatus);
    if (idx >= 0 && idx < ORDER_STATUS_STEPS.length - 1) {
      setOrderStatus(ORDER_STATUS_STEPS[idx + 1].id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e5ddd0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="rounded-full p-1 text-[#274038] hover:bg-[#f2ece2]"
                aria-label="Буцах"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <ShoppingBag className="h-5 w-5 text-[#274038]" />
            <h2 className="font-display text-base font-bold text-[#1e2421]">
              {step === 'cart' && 'Таны сагс'}
              {step === 'checkout' && 'Хүргэлт & eBarimt'}
              {step === 'payment' && `Төлбөр төлөх (${orderNumber})`}
              {step === 'receipt' && `Захиалга баталгаажлаа (${orderNumber})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5d6661] hover:bg-[#f2ece2]"
            aria-label="Хаах"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e6efe9] text-[#274038]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display mt-4 text-base font-bold text-[#1e2421]">
                    Таны сагс хоосон байна
                  </p>
                  <p className="mt-1 text-xs text-[#5d6661]">
                    Скандинавын эко хувцас, гутал, хоолны хэрэгслээс сонгон сагсална уу.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedSize ?? ''}`}
                      className="flex gap-3 rounded-2xl border border-[#e5ddd0] bg-white p-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <p className="line-clamp-2 text-xs font-semibold text-[#1e2421]">
                          {item.product.name}
                        </p>
                        {item.selectedSize && (
                          <p className="mt-0.5 text-[11px] text-[#6d7570]">
                            Сонголт: {item.selectedSize}
                          </p>
                        )}
                        <p className="font-display mt-1 text-sm font-bold text-[#274038]">
                          {formatMNT(item.product.priceMnt)}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#e5ddd0] bg-[#faf7f2] px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, -1, item.selectedSize)
                              }
                              className="p-0.5 text-[#274038]"
                              aria-label="Хасах"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-4 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, 1, item.selectedSize)
                              }
                              className="p-0.5 text-[#274038]"
                              aria-label="Нэмэх"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.selectedSize)
                            }
                            className="text-[#8c948f] hover:text-[#c86d51]"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="scandi-checkout-form" onSubmit={handleCreateOrder} className="space-y-4">
              <div className="rounded-2xl border border-[#e5ddd0] bg-white p-4">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#274038]" />
                  <p className="font-display text-sm font-bold text-[#1e2421]">
                    Хүргэлтийн бүс сонгох
                  </p>
                </div>
                <div className="mt-3 space-y-2">
                  {DELIVERY_ZONES.map((zone) => (
                    <label
                      key={zone.id}
                      className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition ${
                        zoneId === zone.id
                          ? 'border-[#274038] bg-[#e6efe9]/60'
                          : 'border-[#e5ddd0] bg-[#faf7f2] hover:border-[#274038]/50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={zoneId === zone.id}
                          onChange={() => setZoneId(zone.id)}
                          className="mt-1 accent-[#274038]"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#1e2421]">{zone.name}</p>
                          <p className="text-[11px] text-[#5d6661]">{zone.eta}</p>
                          <p className="mt-0.5 text-[11px] text-[#6d7570]">{zone.description}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#274038]">
                        {zone.feeMnt === 0 ? 'Үнэгүй' : formatMNT(zone.feeMnt)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#e5ddd0] bg-white p-4">
                <p className="font-display text-sm font-bold text-[#1e2421]">
                  Захиалагчийн мэдээлэл
                </p>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Хүлээн авагчийн нэр"
                  className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf7f2] px-3 py-2.5 text-sm outline-none focus:border-[#274038]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Утасны дугаар (жишээ: 99112233)"
                  className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf7f2] px-3 py-2.5 text-sm outline-none focus:border-[#274038]"
                />
                {zoneId !== 'pickup-zaisan' && (
                  <textarea
                    rows={2}
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Дүүрэг, хороо, байр, тоот эсвэл аймгийн хаяг"
                    className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf7f2] px-3 py-2.5 text-sm outline-none focus:border-[#274038]"
                  />
                )}
              </div>

              <EBarimtSelector value={ebarimt} onChange={setEbarimt} />

              {errorMsg && (
                <p className="rounded-xl bg-[#f7ece5] px-3 py-2 text-xs font-semibold text-[#c86d51]">
                  {errorMsg}
                </p>
              )}
            </form>
          )}

          {step === 'payment' && invoice && (
            <div className="space-y-4">
              <QPayPanel
                invoice={invoice}
                isPaid={false}
                onConfirmPayment={handleConfirmQPay}
              />
              <OrderStatusTracker currentStatus={orderStatus} />
            </div>
          )}

          {step === 'receipt' && receipt && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl bg-[#e6efe9] p-4 text-[#274038]">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <div>
                  <p className="font-display text-sm font-bold">
                    Захиалга {orderNumber} амжилттай баталгаажлаа!
                  </p>
                  <p className="text-xs text-[#3b574d]">
                    Баярлалаа. Хүргэлтийн мэдээллийг {customerPhone} дугаарт илгээнэ.
                  </p>
                </div>
              </div>
              <OrderStatusTracker
                currentStatus={orderStatus}
                onAdvance={handleAdvanceStatus}
              />
              <EBarimtReceiptCard receipt={receipt} />
            </div>
          )}
        </div>

        {(step === 'cart' || step === 'checkout') && cart.length > 0 && (
          <div className="border-t border-[#e5ddd0] bg-white p-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5d6661]">
                <span>Барааны дүн:</span>
                <span>{formatMNT(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5d6661]">
                <span>Хүргэлт:</span>
                <span>{deliveryFee === 0 ? 'Үнэгүй' : formatMNT(deliveryFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#e5ddd0] pt-2 text-base font-bold text-[#274038]">
                <span>Нийт төлөх:</span>
                <span>{formatMNT(grandTotal)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full rounded-full bg-[#274038] py-3.5 text-sm font-semibold text-white transition hover:bg-[#1b2f29]"
              >
                Захиалга үргэлжлүүлэх →
              </button>
            ) : (
              <button
                type="submit"
                form="scandi-checkout-form"
                className="mt-4 w-full rounded-full bg-[#c86d51] py-3.5 text-sm font-semibold text-white transition hover:bg-[#ae573d]"
              >
                QPay нэхэмжлэх үүсгэх ({formatMNT(grandTotal)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
