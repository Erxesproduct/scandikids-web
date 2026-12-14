'use client';

import { CheckCircle2, Clock, QrCode, Smartphone } from 'lucide-react';
import type { QPayInvoice } from '@/lib/qpay';
import { formatMNT } from '@/lib/erxes';

interface QPayPanelProps {
  invoice: QPayInvoice;
  isPaid: boolean;
  onConfirmPayment: () => void;
}

export function QPayPanel({ invoice, isPaid, onConfirmPayment }: QPayPanelProps) {
  return (
    <div className="rounded-2xl border border-[#e5ddd0] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <QrCode className="h-5 w-5 text-[#274038]" />
          <h3 className="font-display text-sm font-bold text-[#1e2421]">QPay төлбөр</h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            invoice.mode === 'live'
              ? 'bg-[#e6efe9] text-[#274038]'
              : 'bg-[#f7ece5] text-[#c86d51]'
          }`}
        >
          {invoice.mode === 'live' ? 'erxes Live QPay' : 'QPay Sandbox горим'}
        </span>
      </div>

      <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-[#d8cfc0] bg-[#faf7f2] p-5 text-center">
        {/* Stylized deterministic QR matrix */}
        <div className="grid grid-cols-7 gap-1 rounded-xl border border-[#e5ddd0] bg-white p-3 shadow-xs">
          {Array.from({ length: 49 }).map((_, idx) => {
            const row = Math.floor(idx / 7);
            const col = idx % 7;
            const corner =
              (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
            const hash =
              (invoice.invoiceId.charCodeAt(idx % invoice.invoiceId.length) + idx * 7) % 3 === 0;
            const filled = corner || hash;
            return (
              <span
                key={idx}
                className={`h-3 w-3 rounded-[2px] ${filled ? 'bg-[#1e2421]' : 'bg-transparent'}`}
              />
            );
          })}
        </div>

        <p className="font-display mt-3 text-lg font-extrabold text-[#274038]">
          {formatMNT(invoice.amountMnt)}
        </p>
        <p className="mt-0.5 text-xs text-[#5d6661]">Нэхэмжлэх: {invoice.invoiceId}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#7a827d]">
          <Clock className="h-3 w-3" />
          Хүчинтэй хугацаа: {invoice.expiresAt} хүртэл
        </p>
      </div>

      <div className="mt-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5d6661]">
          <Smartphone className="h-3.5 w-3.5" />
          Банкны апп-аар төлөх:
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {invoice.bankApps.map((bank) => (
            <a
              key={bank.id}
              href={`${bank.deepLinkScheme}?qPay_QRcode=${encodeURIComponent(invoice.qrPayload)}`}
              className="rounded-xl border border-[#e5ddd0] bg-[#faf7f2] px-2.5 py-2 text-center text-xs font-semibold text-[#1e2421] transition hover:border-[#274038] hover:bg-white"
            >
              {bank.shortName}
            </a>
          ))}
        </div>
      </div>

      {isPaid ? (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#e6efe9] py-3 text-sm font-semibold text-[#274038]">
          <CheckCircle2 className="h-4 w-4" />
          QPay төлбөр баталгаажлаа
        </div>
      ) : (
        <button
          type="button"
          onClick={onConfirmPayment}
          className="mt-4 w-full rounded-full bg-[#274038] py-3 text-sm font-semibold text-white transition hover:bg-[#1b2f29]"
        >
          Төлбөр шалгах / Баталгаажуулах
        </button>
      )}
    </div>
  );
}
