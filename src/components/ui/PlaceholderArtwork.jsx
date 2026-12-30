import React from 'react';
import { FileCheck2, UserCheck } from 'lucide-react';

export function PharmacistAvatar() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-stone-100 p-3 text-center text-stone-500">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-400 shadow-sm">
        <UserCheck className="h-5 w-5" aria-hidden="true" />
      </div>
      <span className="mt-2 text-[11px] font-bold text-stone-600">
        Photo Pending Upload
      </span>
    </div>
  );
}

export function SampleLicenceDocument({ licence, shop }) {
  return (
    <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-6 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-emerald-700 shadow-sm">
        <FileCheck2 className="h-6 w-6" aria-hidden="true" />
      </div>
      <h4 className="mt-3 text-base font-bold text-slate-900">
        Licence Document Pending Upload
      </h4>
      <p className="mx-auto mt-1 max-w-md text-xs text-stone-600">
        No scanned Drug Licence image has been uploaded yet. Upload the official Form 20 / Form 21 copy in{' '}
        <strong>Admin Panel &rarr; Licence Details</strong> to display it here.
      </p>

      <dl className="mt-5 grid gap-3 text-left text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-stone-200 bg-white p-3">
          <dt className="font-semibold uppercase tracking-wider text-stone-500">
            Licensed Store
          </dt>
          <dd className="mt-1 font-bold text-slate-900">{shop.name}</dd>
          <dd className="mt-0.5 text-stone-600">{shop.address}</dd>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-3">
          <dt className="font-semibold uppercase tracking-wider text-stone-500">
            Licence Number
          </dt>
          <dd className="tabular-mono mt-1 font-bold text-slate-900">
            {licence.licenceNumber}
          </dd>
          <dd className="mt-0.5 text-stone-600">{licence.licenceType}</dd>
        </div>
      </dl>
    </div>
  );
}
