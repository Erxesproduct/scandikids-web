'use client';

import { Printer, ReceiptText } from 'lucide-react';
import type { EBarimtReceipt } from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';

export function EBarimtReceiptCard({ receipt }: { receipt: EBarimtReceipt }) {
  return (
    <div className="rounded-2xl border border-[#e5ddd0] bg-white p-5">
      <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#d8cfc0] pb-3">
        <div className="flex items-center gap-2">
          <ReceiptText className="h-5 w-5 text-[#274038]" />
          <div>
            <p className="font-display text-sm font-bold text-[#1e2421]">eBarimt баримт</p>
            <p className="text-[11px] text-[#6d7570]">{receipt.issuedAt}</p>
          </div>
        </div>
        <span className="rounded-full bg-[#e6efe9] px-2.5 py-0.5 text-[11px] font-semibold text-[#274038]">
          {receipt.mode === 'live' ? 'PosAPI Live' : 'Sandbox'}
        </span>
      </div>

      <dl className="mt-3 space-y-2 text-xs">
        <div className="flex justify-between gap-2">
          <dt className="text-[#5d6661]">ДДТД:</dt>
          <dd className="font-mono font-semibold text-[#1e2421]">{receipt.ddtd}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#5d6661]">Төрөл:</dt>
          <dd className="font-semibold text-[#1e2421]">
            {receipt.recipientType === 'individual' ? 'Хувь хүн' : 'Байгууллага'}
          </dd>
        </div>
        {receipt.lottery && (
          <div className="flex justify-between gap-2">
            <dt className="text-[#5d6661]">Сугалааны дугаар:</dt>
            <dd className="font-mono font-bold text-[#c86d51]">{receipt.lottery}</dd>
          </div>
        )}
        {receipt.orgTin && (
          <div className="flex justify-between gap-2">
            <dt className="text-[#5d6661]">ТТД / Нэр:</dt>
            <dd className="font-semibold text-[#1e2421]">
              {receipt.orgTin} · {receipt.orgName}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-4 space-y-1.5 border-t border-dashed border-[#d8cfc0] pt-3 text-xs">
        <div className="flex justify-between">
          <span className="text-[#5d6661]">Барааны дүн:</span>
          <span>{formatMNT(receipt.subtotalMnt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#5d6661]">Хүргэлт:</span>
          <span>{formatMNT(receipt.deliveryFeeMnt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#5d6661]">НӨАТ (10%):</span>
          <span>{formatMNT(receipt.vatMnt)}</span>
        </div>
        <div className="flex justify-between border-t border-[#e5ddd0] pt-2 text-sm font-bold text-[#274038]">
          <span>Нийт дүн:</span>
          <span>{formatMNT(receipt.totalMnt)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d8cfc0] bg-[#faf7f2] py-2.5 text-xs font-semibold text-[#1e2421] transition hover:border-[#274038] hover:bg-white"
      >
        <Printer className="h-3.5 w-3.5" />
        Баримт хэвлэх / Хадгалах
      </button>
    </div>
  );
}
