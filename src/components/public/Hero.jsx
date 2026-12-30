import React from 'react';
import {
  ArrowDown,
  BadgeCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  ShieldCheck,
} from 'lucide-react';
import {
  formatDisplayDate,
  getGoogleMapsUrl,
  getTelHref,
  getWhatsAppUrl,
} from '../../utils/format';
import { PharmacistAvatar } from '../ui/PlaceholderArtwork';

export function Hero({ shop, licence, pharmacist, stockMeta, medicines }) {
  const totalCount = medicines.length;
  const inStockCount = medicines.filter((m) => m.status === 'In Stock').length;

  const telHref = getTelHref(shop.phone);
  const mapsUrl = getGoogleMapsUrl(shop);
  const whatsappInquiry = getWhatsAppUrl(
    shop,
    `Hello ${shop.name}, I would like to inquire about allopathy medicine availability.`
  );

  return (
    <section id="home" className="no-print border-b border-slate-200 bg-white">
      {/* Full-Width Clinical Emerald Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#072623] via-[#0B3B35] to-[#064E3B]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.45), transparent 45%), radial-gradient(circle at 15% 80%, rgba(20, 184, 166, 0.25), transparent 40%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Hero Headline & CTAs */}
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-50 backdrop-blur-sm sm:text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Licensed Allopathy Pharmacy • Form 20 &amp; 21</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
                  {shop.name}
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                  Genuine Allopathy medicines, prescription verification, and trusted
                  pharmacy care near Durga Mandir, Bankata, Deoria.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={telHref}
                  className="tabular-mono inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-emerald-600"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {shop.phone}</span>
                </a>
                <a
                  href={whatsappInquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
                <a
                  href="#stock"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-emerald-900 shadow-sm transition-colors hover:bg-emerald-50"
                >
                  <span>Check Weekly Stock</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Framed Resident Pharmacist Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-emerald-300/30 bg-white/10 p-5 text-white shadow-2xl backdrop-blur-md sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-300/50 bg-emerald-950 shadow-lg sm:h-36 sm:w-36">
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
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-500/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Resident Pharmacist
                    </span>
                    <h2 className="mt-1.5 truncate text-xl font-extrabold text-white">
                      {pharmacist.name}
                    </h2>
                    <p className="text-xs font-semibold text-emerald-100">
                      {pharmacist.qualification}
                    </p>
                    <p className="tabular-mono mt-1 text-xs font-bold text-emerald-300">
                      Reg: {pharmacist.registrationNumber}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-emerald-50/80">
                      {pharmacist.bio}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Store Address, Opening Hours & Pharmacy Snapshot Bar */}
      <div className="relative border-t border-emerald-900/10 bg-[#EDF5F2]">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
            {/* Store Address */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-5 shadow-md shadow-slate-300/60 transition-all hover:border-emerald-400 hover:shadow-lg lg:col-span-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Store Address
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-slate-900">
                  {shop.address}
                </p>
              </div>
            </a>

            {/* Opening Hours */}
            <div className="flex items-start gap-3.5 rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-5 shadow-md shadow-slate-300/60 lg:col-span-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Opening Hours
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-slate-900">
                  {shop.timings}
                </p>
              </div>
            </div>

            {/* Pharmacy Snapshot Card */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border-[1.5px] border-emerald-200 bg-white p-5 shadow-md shadow-emerald-900/10 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Pill className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider leading-tight text-emerald-700">
                      Pharmacy Snapshot
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {stockMeta.weekLabel}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {licence.status || 'Verified'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
                <span className="text-slate-600">
                  Stock Updated:{' '}
                  <strong className="tabular-mono text-slate-900">
                    {formatDisplayDate(stockMeta.lastUpdated)}
                  </strong>
                </span>
                <span className="tabular-mono font-bold text-emerald-700">
                  {inStockCount} / {totalCount} Medicines In Stock
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
