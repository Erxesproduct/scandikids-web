'use client';

import { Check } from 'lucide-react';
import { ORDER_STATUS_STEPS, type OrderStatusId } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusId;
  onAdvance?: () => void;
}

export function OrderStatusTracker({ currentStatus, onAdvance }: OrderStatusTrackerProps) {
  const activeIdx = ORDER_STATUS_STEPS.findIndex((s) => s.id === currentStatus);
  const canAdvance = activeIdx >= 0 && activeIdx < ORDER_STATUS_STEPS.length - 1;

  return (
    <div className="rounded-2xl border border-[#e5ddd0] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-sm font-bold text-[#1e2421]">Захиалгын төлөв</p>
        {onAdvance && canAdvance && (
          <button
            type="button"
            onClick={onAdvance}
            className="rounded-full bg-[#e6efe9] px-3 py-1 text-[11px] font-semibold text-[#274038] transition hover:bg-[#274038] hover:text-white"
          >
            Дараагийн шат →
          </button>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const isCompleted = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <li key={step.id} className="flex items-start gap-3">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isCompleted
                    ? 'bg-[#274038] text-white'
                    : 'border border-[#d8cfc0] bg-[#faf7f2] text-[#8c948f]'
                }`}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
              </span>
              <div>
                <p
                  className={`text-xs font-bold ${
                    isCurrent
                      ? 'text-[#c86d51]'
                      : isCompleted
                        ? 'text-[#1e2421]'
                        : 'text-[#8c948f]'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-[11px] text-[#5d6661]">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
