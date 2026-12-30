import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getGoogleMapsUrl, getTelHref, getWhatsAppUrl } from '../../utils/format';

export function ContactFooter({ shop }) {
  const mapsUrl = getGoogleMapsUrl(shop);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${shop.name}, ${shop.address}`
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const telHref = getTelHref(shop.phone);
  const whatsappUrl = getWhatsAppUrl(
    shop,
    `Hello ${shop.name}, I would like to inquire about medicines.`
  );

  return (
    <>
      {/* Prominent Full-Width "Find Us & Quick Pharmacy Help" Bottom Banner */}
      <section
        id="contact"
        className="no-print scroll-mt-24 border-t border-slate-200 bg-slate-100 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Find Us &amp; Quick Pharmacy Help
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Visit {shop.name} in Bankata, Deoria
            </h2>
          </div>

          <div className="grid overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-elevated lg:grid-cols-12">
            {/* Left Side: Dark Clinical Navy Shop Details & CTAs */}
            <div className="flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Visit Our Store
                </span>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                  {shop.name} &mdash; Near Durga Mandir, Bankata
                </h3>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Exact Address
                      </dt>
                      <dd className="mt-0.5 text-slate-100">{shop.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Phone / WhatsApp
                      </dt>
                      <dd className="mt-1 flex flex-wrap items-center gap-3">
                        <a
                          href={telHref}
                          className="tabular-mono text-base font-bold text-white transition hover:text-emerald-400"
                        >
                          {shop.phone}
                        </a>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp Rx</span>
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Opening Hours
                      </dt>
                      <dd className="mt-0.5 text-slate-200">{shop.timings}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-bold text-white shadow-card transition hover:bg-[#047857]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>

                <a
                  href={telHref}
                  className="tabular-mono inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800/70 px-5 py-3 text-sm font-bold text-white transition hover:border-emerald-400 hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>Call {shop.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Side: Embedded Google Maps Preview + Emerald Pin Card */}
            <div className="relative min-h-[290px] border-t border-slate-800 bg-slate-900 lg:col-span-6 lg:border-l lg:border-t-0">
              <iframe
                title={`${shop.name} Location Map`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[290px] w-full border-0 opacity-95"
              />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-[#0F172A]/95 px-3.5 py-2.5 text-xs text-white shadow-lg backdrop-blur">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#059669] text-white">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-white">{shop.name}</p>
                    <p className="text-[11px] text-slate-300">
                      Bankata, Deoria (274704)
                    </p>
                  </div>
                </div>
                <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  PIN 274704
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print border-t border-stone-200 bg-white pb-24 pt-8 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="rounded-xl border border-stone-200 bg-[#F7F5F0] px-4 py-3 text-xs leading-relaxed text-stone-600">
            <strong className="font-semibold text-slate-800">Disclaimer:</strong>{' '}
            Prescription (Rx) medicines are dispensed strictly against a valid doctor&apos;s
            prescription. Stock availability is updated weekly and may vary in-store.
          </p>

          <div className="mt-5 flex flex-col items-center justify-between gap-3 text-xs text-stone-500 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {shop.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span>{shop.shortLocation}</span>
              <Link to="/admin" className="font-semibold text-slate-700 hover:text-emerald-700">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Call / WhatsApp Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 p-2.5 shadow-lg backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={telHref}
            className="tabular-mono inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white"
          >
            <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Call {shop.phone}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Rx</span>
          </a>
        </div>
      </div>
    </>
  );
}
