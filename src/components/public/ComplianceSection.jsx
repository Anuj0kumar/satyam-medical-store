import React, { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Eye,
  FileCheck2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { PharmacistAvatar, SampleLicenceDocument } from '../ui/PlaceholderArtwork';
import { formatDisplayDate } from '../../utils/format';

export function ComplianceSection({ shop, licence, pharmacist }) {
  const [licenceModalOpen, setLicenceModalOpen] = useState(false);

  return (
    <section className="no-print border-b border-stone-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#15803D]">
              Official Regulatory &amp; Clinical Verification
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Pharmacy Licence &amp; Registered Pharmacist
            </h2>
          </div>
          <p className="text-sm font-medium text-stone-600">
            Compliant with Drugs &amp; Cosmetics Act, 1940 &amp; Pharmacy Act, 1948
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Card: Pharmacy Licence Details */}
          <div
            id="licence"
            className="scroll-mt-28 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-stone-200 bg-white shadow-elevated transition-shadow hover:shadow-xl"
          >
            <div>
              {/* Authoritative Dark-Navy & Emerald Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F172A] px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669] text-white shadow-sm">
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-white">
                      Pharmacy Licence Details
                    </h3>
                    <p className="text-xs text-slate-300">
                      Retail Drug Licence (Form 20 &amp; Form 21)
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {licence.status || 'Active & Verified'}
                </span>
              </div>

              <div className="p-6">
                <dl className="grid gap-3.5 sm:grid-cols-2">
                  {/* Prominently Highlighted Licence Number */}
                  <div className="rounded-xl border-2 border-emerald-600/30 bg-emerald-50/80 p-4 shadow-bento sm:col-span-2">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                      Drug Licence Number (Form 20 / 21)
                    </dt>
                    <dd className="tabular-mono mt-1 text-base font-extrabold text-slate-900 sm:text-lg">
                      {licence.licenceNumber}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-3.5 shadow-sm">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Licence Type
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {licence.licenceType}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-3.5 shadow-sm">
                    <dt className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      <CalendarCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      Valid From / To
                    </dt>
                    <dd className="tabular-mono mt-1 text-sm font-bold text-slate-900">
                      {formatDisplayDate(licence.validFrom)} &ndash;{' '}
                      {formatDisplayDate(licence.validTo)}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-3.5 shadow-sm sm:col-span-2">
                    <dt className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      <Building2 className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
                      Issuing Authority
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {licence.issuingAuthority}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-[#FAF9F6] px-6 py-4">
              <p className="text-xs font-medium text-stone-600">
                Inspect official retail drug licence copy
              </p>
              <button
                type="button"
                onClick={() => setLicenceModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-card transition hover:bg-[#166534]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>View Licence Copy</span>
              </button>
            </div>
          </div>

          {/* Right Card: Registered Pharmacist Information */}
          <div
            id="pharmacist"
            className="scroll-mt-28 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-stone-200 bg-white shadow-elevated transition-shadow hover:shadow-xl"
          >
            <div>
              {/* Authoritative Forest-Green Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14532D] px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669] text-white shadow-sm">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-white">
                      Registered Pharmacist
                    </h3>
                    <p className="text-xs text-green-100">
                      Qualified Supervision &amp; Rx Verification
                    </p>
                  </div>
                </div>
                {pharmacist.verified !== false && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-500/25 px-3 py-1 text-xs font-bold text-white">
                    <BadgeCheck className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    Verified Pharmacist
                  </span>
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-green-200 bg-stone-100 shadow-card sm:h-44 sm:w-44">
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
                      <h4 className="text-2xl font-extrabold text-slate-900">
                        {pharmacist.name}
                      </h4>
                      <p className="text-sm font-bold text-[#15803D]">
                        {pharmacist.qualification}
                      </p>
                    </div>

                    <div className="rounded-xl border-2 border-emerald-600/30 bg-emerald-50/80 px-4 py-3 shadow-bento">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                        State Pharmacy Council Reg. No.
                      </p>
                      <p className="tabular-mono mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">
                        {pharmacist.registrationNumber}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] px-3 py-2.5 shadow-sm">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          Specialization
                        </span>
                        <span className="font-bold text-slate-900">
                          Rx &amp; Dosage Counseling
                        </span>
                      </div>
                      <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] px-3 py-2.5 shadow-sm">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          Storage Care
                        </span>
                        <span className="font-bold text-slate-900">
                          Cold-Chain &amp; Genuine Stock
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-5 rounded-xl border border-stone-200 bg-[#F7F5F0] p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
                  {pharmacist.bio}
                </p>
              </div>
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
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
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
