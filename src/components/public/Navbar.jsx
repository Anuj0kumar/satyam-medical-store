import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, ShieldCheck, Lock, Menu, X } from 'lucide-react';
import { getTelHref } from '../../utils/format';

export function Navbar({ shop }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Stock', href: '#stock' },
    { label: 'Brands', href: '#brands' },
    { label: 'Licence', href: '#licence' },
    { label: 'Pharmacist', href: '#pharmacist' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      {/* Slim Dark Emerald-Slate Top Utility Bar */}
      <div className="bg-[#072623] text-emerald-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{shop.tagline || 'Licensed Allopathy Pharmacy'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={getTelHref(shop.phone)}
              className="tabular-mono inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-emerald-300"
            >
              <Phone className="h-3 w-3 text-emerald-300" aria-hidden="true" />
              <span>{shop.phone}</span>
            </a>
            <span className="hidden text-emerald-800 sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden items-center gap-1 text-emerald-100/90 sm:inline-flex">
              <MapPin className="h-3 w-3 text-emerald-300" aria-hidden="true" />
              {shop.shortLocation || 'Near Durga Mandir, Bankata'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky White Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition group-hover:bg-emerald-700">
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
              <rect x="13" y="5" width="6" height="22" rx="1.5" fill="currentColor" />
              <rect x="5" y="13" width="22" height="6" rx="1.5" fill="currentColor" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                {shop.name}
              </span>
              <span className="hidden rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 sm:inline-block">
                Rx
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500">
              {shop.shortLocation || 'Near Durga Mandir, Bankata'}
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
          >
            <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Admin Panel</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
