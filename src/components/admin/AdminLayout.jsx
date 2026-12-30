import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  FileCheck2,
  LogOut,
  Package,
  RotateCcw,
  Store,
  UserCheck,
} from 'lucide-react';

const TABS = [
  { id: 'stock', label: 'Weekly Stock', icon: Package },
  { id: 'licence', label: 'Licence Details', icon: FileCheck2 },
  { id: 'pharmacist', label: 'Pharmacist Info', icon: UserCheck },
  { id: 'shop', label: 'Shop Info', icon: Store },
];

export function AdminLayout({
  shopName,
  activeTab,
  onTabChange,
  onLogout,
  onResetDemo,
  children,
}) {
  return (
    <div className="min-h-screen bg-[#EFECE6] text-slate-900">
      {/* Top Forest Green Header */}
      <header className="border-b border-green-900 bg-[#14532D] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                <rect x="13" y="5" width="6" height="22" rx="1.5" fill="currentColor" />
                <rect x="5" y="13" width="22" height="6" rx="1.5" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight sm:text-base">
                {shopName} — Admin Dashboard
              </h1>
              <p className="text-[11px] text-slate-400">
                Manage weekly stock, drug licence, pharmacist &amp; store details
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Storefront</span>
            </Link>

            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600/90 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-green-900 bg-[#14532D]/95">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'border-amber-300 text-amber-300'
                      : 'border-transparent text-green-200 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>
    </div>
  );
}
