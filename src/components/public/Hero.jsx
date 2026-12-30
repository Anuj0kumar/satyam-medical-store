import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { formatDisplayDate, getWhatsAppUrl } from '../../utils/format';
import { PharmacistAvatar } from '../ui/PlaceholderArtwork';

export function Hero({ shop, licence, pharmacist, stockMeta, medicines }) {
  const totalCount = medicines.length;
  const inStockCount = medicines.filter((m) => m.status === 'In Stock').length;

  const whatsappDirect = getWhatsAppUrl(shop);
  const whatsappInquiry = getWhatsAppUrl(
    shop,
    `Hello ${shop.name}, I would like to send my prescription and check medicine availability.`
  );

  return (
    <section className="no-print border-b border-stone-200 bg-[#EFECE6]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Warm Neighborhood Hero */}
          <div className="lg:col-span-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trusted Family Chemist in Bankata • Form 20 &amp; 21 Licensed</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[44px] lg:leading-[1.14]">
              Genuine Allopathy Medicines &amp; Trusted Pharmacy Care
            </h1>

            <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <span>
                <strong className="font-bold text-slate-900">{shop.name}</strong> —{' '}
                {shop.address}
              </span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#stock"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-elevated"
              >
                <span>Browse Weekly Stock</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-mono inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-bento transition hover:-translate-y-0.5 hover:border-[#15803D] hover:bg-green-50/50 hover:text-[#14532D] hover:shadow-card"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>Call / WhatsApp {shop.phone}</span>
              </a>
            </div>
          </div>

          {/* Right: Resident Pharmacist Spotlight + Store Status Bento */}
          <div className="space-y-4 lg:col-span-6">
            {/* Featured Pharmacist Card (Enlarged) */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-elevated sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-green-200 bg-stone-100 shadow-card sm:h-40 sm:w-40">
                  {pharmacist.photoDataUrl ? (
                    <img
                      src={pharmacist.photoDataUrl}
                      alt={pharmacist.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <PharmacistAvatar name={pharmacist.name} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-[#15803D]">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    Resident Pharmacist
                  </span>
                  <h2 className="mt-2 truncate text-2xl font-extrabold text-slate-900">
                    {pharmacist.name}
                  </h2>
                  <p className="text-sm font-semibold text-slate-600">
                    {pharmacist.qualification}
                  </p>
                  <p className="tabular-mono mt-1 text-sm font-bold text-[#15803D]">
                    Reg: {pharmacist.registrationNumber}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {pharmacist.bio}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5 border-t border-stone-100 pt-4">
                <div className="rounded-xl border border-stone-200/70 bg-[#F7F5F0] p-3.5 shadow-sm">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                    <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    Drug Licence
                  </p>
                  <p className="mt-1 truncate text-sm font-bold text-slate-900">
                    {licence.status || 'Active & Verified'}
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200/70 bg-[#F7F5F0] p-3.5 shadow-sm">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                    <PackageCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    Weekly Stock
                  </p>
                  <p className="tabular-mono mt-1 text-sm font-bold text-slate-900">
                    {inStockCount}/{totalCount} In Stock ({formatDisplayDate(stockMeta.lastUpdated)})
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Rx Inquiry CTA */}
            <a
              href={whatsappInquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-[#14532D] p-4 text-white shadow-elevated transition hover:-translate-y-0.5 hover:bg-[#166534]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-300">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold">Direct Prescription Inquiry</p>
                  <p className="text-xs text-green-100">
                    Send your doctor&apos;s Rx on WhatsApp ({shop.phone})
                  </p>
                </div>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
