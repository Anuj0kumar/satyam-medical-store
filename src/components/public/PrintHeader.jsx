import React from 'react';
import { formatDisplayDate } from '../../utils/format';

export function PrintHeader({ shop, licence, pharmacist, stockMeta, totalShown }) {
  return (
    <div className="print-only mb-5 hidden border-b-2 border-slate-900 pb-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">{shop.name}</h1>
          <p className="mt-0.5 text-xs text-slate-700">{shop.address}</p>
          <p className="tabular-mono mt-0.5 text-xs font-semibold text-slate-800">
            Phone / WhatsApp: {shop.phone}
          </p>
        </div>
        <div className="text-right text-xs">
          <p className="font-bold uppercase tracking-wider text-slate-900">
            Weekly Allopathy Stock List
          </p>
          <p className="mt-0.5 text-slate-700">{stockMeta.weekLabel}</p>
          <p className="tabular-mono mt-0.5 font-semibold text-slate-800">
            Last Updated: {formatDisplayDate(stockMeta.lastUpdated)} • Items: {totalShown}
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300 pt-2 text-[11px] text-slate-700">
        <span>
          <strong>Licence No.:</strong>{' '}
          <span className="tabular-mono">{licence?.licenceNumber || '—'}</span>
        </span>
        <span>
          <strong>Registered Pharmacist:</strong> {pharmacist?.name || '—'} (
          <span className="tabular-mono">Reg: {pharmacist?.registrationNumber || '—'}</span>)
        </span>
      </div>
    </div>
  );
}
