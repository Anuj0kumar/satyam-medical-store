import React, { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  Calendar,
  Eye,
  FileBadge2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { PharmacistAvatar, SampleLicenceDocument } from '../ui/PlaceholderArtwork';
import { formatDisplayDate } from '../../utils/format';

export function ComplianceSection({ shop, licence, pharmacist }) {
  const [licenceModalOpen, setLicenceModalOpen] = useState(false);

  return (
    <section className="no-print border-y border-slate-200/80 bg-slate-100 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Regulatory Transparency
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Pharmacy Licence &amp; Registered Pharmacist
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Official compliance details and supervising pharmacist credentials for{' '}
            <span className="font-semibold text-slate-800">{shop.name}</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Pharmacy Licence Details Card */}
          <div
            id="licence"
            className="scroll-mt-28 flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50/80 to-white px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <FileBadge2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    Pharmacy Licence Details
                  </h3>
                  <p className="text-xs font-medium text-emerald-700">
                    Retail Drug Licence (Form 20 &amp; Form 21)
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {licence.status || 'Active & Verified'}
              </span>
            </div>

            <div className="flex-1 space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    Drug Licence Number (Form 20 / 21)
                  </p>
                  <p className="tabular-mono mt-1.5 break-words text-base font-bold text-slate-900 sm:text-lg">
                    {licence.licenceNumber}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Licence Type
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-slate-900">
                    {licence.licenceType}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Valid From / To
                  </p>
                  <p className="tabular-mono mt-1.5 text-sm font-bold text-slate-900">
                    {formatDisplayDate(licence.validFrom)} &ndash;{' '}
                    {formatDisplayDate(licence.validTo)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:col-span-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Building2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Issuing Authority
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
                    {licence.issuingAuthority}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setLicenceModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Licence Copy</span>
                </button>
                <span className="text-xs text-slate-500">
                  {licence.imageDataUrl
                    ? 'Uploaded document copy ready to view'
                    : 'Pending official scan upload'}
                </span>
              </div>
            </div>
          </div>

          {/* Registered Pharmacist Information Card */}
          <div
            id="pharmacist"
            className="scroll-mt-28 flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50/80 to-white px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    Registered Pharmacist
                  </h3>
                  <p className="text-xs font-medium text-teal-700">
                    Qualified Supervision &amp; Rx Verification
                  </p>
                </div>
              </div>
              {pharmacist.verified !== false && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Pharmacist
                </span>
              )}
            </div>

            <div className="flex-1 space-y-5 p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm sm:h-40 sm:w-40">
                  {pharmacist.photoDataUrl ? (
                    <img
                      src={pharmacist.photoDataUrl}
                      alt={pharmacist.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <PharmacistAvatar />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-3">
                  <div>
                    <h4 className="text-xl font-extrabold text-slate-900">
                      {pharmacist.name}
                    </h4>
                    <p className="text-sm font-semibold text-emerald-700">
                      {pharmacist.qualification}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      State Pharmacy Council Reg. No.
                    </p>
                    <p className="tabular-mono mt-1 text-base font-bold text-slate-900">
                      {pharmacist.registrationNumber}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Specialization
                      </span>
                      <span className="font-semibold text-slate-800">
                        Rx &amp; Dosage Counseling
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Storage Care
                      </span>
                      <span className="font-semibold text-slate-800">
                        Cold-Chain &amp; Genuine Stock
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-700">
                {pharmacist.bio}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Licence Copy Preview Modal */}
      <Modal
        open={licenceModalOpen}
        onClose={() => setLicenceModalOpen(false)}
        title="Pharmacy Drug Licence Copy"
        subtitle={`${shop.name} • ${licence.licenceNumber}`}
        maxWidth="max-w-3xl"
      >
        {licence.imageDataUrl ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img
              src={licence.imageDataUrl}
              alt="Pharmacy Drug Licence"
              className="max-h-[70vh] w-full object-contain"
            />
          </div>
        ) : (
          <SampleLicenceDocument licence={licence} shop={shop} />
        )}
      </Modal>
    </section>
  );
}
