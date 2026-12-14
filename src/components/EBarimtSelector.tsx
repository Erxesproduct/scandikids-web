'use client';

import { Building2, Receipt, User } from 'lucide-react';
import { isValidMongolianTin, type EBarimtSelection } from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ value, onChange }: EBarimtSelectorProps) {
  const tinValid = value.type === 'individual' || isValidMongolianTin(value.orgTin);

  return (
    <div className="rounded-2xl border border-[#e5ddd0] bg-white p-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#274038]" />
        <p className="font-display text-sm font-bold text-[#1e2421]">eBarimt баримт</p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
            value.type === 'individual'
              ? 'border-[#274038] bg-[#274038] text-white'
              : 'border-[#e5ddd0] bg-[#faf7f2] text-[#1e2421] hover:border-[#274038]'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          Хувь хүн
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
            value.type === 'organization'
              ? 'border-[#274038] bg-[#274038] text-white'
              : 'border-[#e5ddd0] bg-[#faf7f2] text-[#1e2421] hover:border-[#274038]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          Байгууллага
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="mt-3 space-y-2.5">
          <div>
            <label className="block text-xs font-medium text-[#5d6661]">
              Байгууллагын регистр (7 оронтой ТТД)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({ ...value, orgTin: e.target.value.replace(/\D/g, '') })
              }
              placeholder="Жишээ: 5421890"
              className="mt-1 w-full rounded-xl border border-[#d8cfc0] bg-[#faf7f2] px-3 py-2 text-sm text-[#1e2421] outline-none focus:border-[#274038]"
            />
            {value.orgTin.length > 0 && !tinValid && (
              <p className="mt-1 text-xs text-[#c86d51]">
                7 оронтой тоон регистр оруулна уу.
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5d6661]">
              Байгууллагын нэр
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder="Жишээ: Сканди Кидс ХХК"
              className="mt-1 w-full rounded-xl border border-[#d8cfc0] bg-[#faf7f2] px-3 py-2 text-sm text-[#1e2421] outline-none focus:border-[#274038]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
