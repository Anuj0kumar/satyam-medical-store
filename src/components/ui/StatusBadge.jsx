import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export function StatusBadge({ status }) {
  const normalized = (status || 'In Stock').toLowerCase();

  if (normalized === 'out of stock') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        Out of Stock
      </span>
    );
  }

  if (normalized === 'low stock') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        Low Stock
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      In Stock
    </span>
  );
}

export function RxBadge({ rxType }) {
  const isOtc = String(rxType || 'Rx').toUpperCase() === 'OTC';
  if (isOtc) {
    return (
      <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-700">
        OTC
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-600 px-2 py-0.5 text-[11px] font-bold tracking-wider text-white">
      Rx
    </span>
  );
}
