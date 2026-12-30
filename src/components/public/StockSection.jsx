import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Download,
  Filter,
  Printer,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { DOSAGE_FORMS, STOCK_STATUSES } from '../../data/defaultData';
import { exportStockToCsv } from '../../utils/csv';
import { formatCurrency, formatDisplayDate } from '../../utils/format';
import { RxBadge, StatusBadge } from '../ui/StatusBadge';
import { PrintHeader } from './PrintHeader';

export function StockSection({
  shop,
  licence,
  pharmacist,
  stockMeta,
  medicines,
  selectedForm,
  onSelectForm,
  selectedBrand,
  onSelectBrand,
}) {
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showHospitalColumns, setShowHospitalColumns] = useState(false);

  const brandOptions = useMemo(() => {
    const set = new Set(medicines.map((m) => m.brand).filter(Boolean));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const q = search.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesSearch =
        !q ||
        m.name?.toLowerCase().includes(q) ||
        m.genericName?.toLowerCase().includes(q) ||
        m.brand?.toLowerCase().includes(q) ||
        m.manufacturer?.toLowerCase().includes(q);

      const matchesForm =
        selectedForm === 'All' ||
        (selectedForm === 'OTC'
          ? m.dosageForm === 'OTC' || m.rxType === 'OTC'
          : m.dosageForm === selectedForm);

      const matchesBrand = selectedBrand === 'All' || m.brand === selectedBrand;
      const matchesStatus = selectedStatus === 'All' || m.status === selectedStatus;

      return matchesSearch && matchesForm && matchesBrand && matchesStatus;
    });
  }, [medicines, search, selectedForm, selectedBrand, selectedStatus]);

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedForm !== 'All' ||
    selectedBrand !== 'All' ||
    selectedStatus !== 'All';

  const resetFilters = () => {
    setSearch('');
    onSelectForm('All');
    onSelectBrand('All');
    setSelectedStatus('All');
  };

  return (
    <section id="stock" className="scroll-mt-24 bg-[#EDF5F2]/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PrintHeader
          shop={shop}
          licence={licence}
          pharmacist={pharmacist}
          stockMeta={stockMeta}
          totalShown={filteredMedicines.length}
        />

        {/* Header & Actions */}
        <div className="no-print flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-[#15803D]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{stockMeta.weekLabel}</span>
              <span className="text-green-400">•</span>
              <span className="tabular-mono">
                Last Updated: {formatDisplayDate(stockMeta.lastUpdated)}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Weekly Allopathy Medicine Stock
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Search by brand name or generic salt composition. Showing{' '}
              <span className="tabular-mono font-bold text-slate-800">
                {filteredMedicines.length}
              </span>{' '}
              of{' '}
              <span className="tabular-mono font-bold text-slate-800">
                {medicines.length}
              </span>{' '}
              medicines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-stone-50"
            >
              <Printer className="h-4 w-4 text-stone-600" aria-hidden="true" />
              <span>Print List</span>
            </button>
            <button
              type="button"
              onClick={() =>
                exportStockToCsv({
                  shop,
                  stockMeta,
                  medicines: filteredMedicines,
                  showHospitalColumns,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Download className="h-4 w-4 text-emerald-100" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Search, Filter & Hospital Columns Toggle */}
        <div className="no-print mt-6 rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-4 shadow-md shadow-slate-300/60">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="flex items-center gap-2.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 shadow-sm focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-green-700/20 md:col-span-5">
              <Search
                className="h-4 w-4 shrink-0 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Medicine Name or Generic Salt (e.g. Paracetamol)..."
                aria-label="Search Medicine Name or Generic Salt"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-stone-400 focus:outline-none focus:ring-0"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedBrand}
                onChange={(e) => onSelectBrand(e.target.value)}
                aria-label="Filter by Brand"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-[#15803D]"
              >
                {brandOptions.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? 'All Brands' : b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedForm}
                onChange={(e) => onSelectForm(e.target.value)}
                aria-label="Filter by Dosage Form"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-[#15803D]"
              >
                {DOSAGE_FORMS.map((form) => (
                  <option key={form} value={form}>
                    {form === 'All' ? 'All Dosage Forms' : form}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                aria-label="Filter by Stock Status"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-[#15803D]"
              >
                <option value="All">All Stock Statuses</option>
                {STOCK_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-3.5">
            <label className="inline-flex cursor-pointer select-none items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={showHospitalColumns}
                onClick={() => setShowHospitalColumns((v) => !v)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  showHospitalColumns ? 'bg-[#15803D]' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                    showHospitalColumns ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:text-sm">
                <SlidersHorizontal className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                Show Hospital Pharmacy Columns (Generic Name, PTR &amp; PTC)
              </span>
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredMedicines.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] p-10 text-center">
            <Filter className="mx-auto h-8 w-8 text-stone-400" aria-hidden="true" />
            <p className="mt-2 text-base font-bold text-slate-800">
              No matching medicines found
            </p>
            <p className="mt-1 text-sm text-stone-500">
              Try clearing your search or selecting a different brand, dosage form, or stock status.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All Stock</span>
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-6 hidden overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 md:block">
              <div className="table-scroll overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#072623] text-xs font-semibold uppercase tracking-wider text-emerald-50">
                      <th className="px-4 py-3.5">Medicine Name</th>
                      {showHospitalColumns && (
                        <th className="px-4 py-3.5">Generic / Salt Composition</th>
                      )}
                      <th className="px-4 py-3.5">Form &amp; Pack Size</th>
                      <th className="px-4 py-3.5">Rx / OTC</th>
                      <th className="px-4 py-3.5">Brand &amp; Manufacturer</th>
                      <th className="px-4 py-3.5">Stock Status</th>
                      {showHospitalColumns && (
                        <th className="px-4 py-3.5 text-right">PTR</th>
                      )}
                      <th className="px-4 py-3.5 text-right">
                        {showHospitalColumns ? 'PTC / MRP' : 'MRP / PTC'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {filteredMedicines.map((med) => (
                      <tr
                        key={med.id}
                        className="transition-colors hover:bg-[#FAF9F6]"
                      >
                        <td className="px-4 py-3.5 font-bold text-slate-900">
                          {med.name}
                        </td>
                        {showHospitalColumns && (
                          <td className="px-4 py-3.5 text-xs font-medium text-stone-600">
                            {med.genericName || '—'}
                          </td>
                        )}
                        <td className="px-4 py-3.5">
                          <span className="font-semibold text-slate-800">
                            {med.dosageForm}
                          </span>
                          <span className="block text-xs text-stone-500">
                            {med.packSize}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <RxBadge rxType={med.rxType} />
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-semibold text-slate-800">
                            {med.brand}
                          </span>
                          {med.manufacturer && (
                            <span className="block text-xs text-stone-500">
                              {med.manufacturer}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={med.status} />
                        </td>
                        {showHospitalColumns && (
                          <td className="tabular-mono px-4 py-3.5 text-right font-medium text-slate-700">
                            {formatCurrency(med.ptr)}
                          </td>
                        )}
                        <td className="tabular-mono px-4 py-3.5 text-right font-bold text-slate-900">
                          {formatCurrency(med.ptc)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="no-print mt-5 grid gap-3 md:hidden">
              {filteredMedicines.map((med) => (
                <div
                  key={med.id}
                  className="rounded-2xl border border-stone-200 bg-white p-4 shadow-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {med.name}
                        </h3>
                        <RxBadge rxType={med.rxType} />
                      </div>
                      {showHospitalColumns && med.genericName && (
                        <p className="mt-1 text-xs font-medium text-stone-600">
                          Salt: {med.genericName}
                        </p>
                      )}
                    </div>
                    <StatusBadge status={med.status} />
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-stone-100 bg-[#FAF9F6] p-2.5 text-xs">
                    <div>
                      <span className="text-stone-500">Form &amp; Pack:</span>
                      <p className="font-semibold text-slate-800">
                        {med.dosageForm} • {med.packSize}
                      </p>
                    </div>
                    <div>
                      <span className="text-stone-500">Manufacturer:</span>
                      <p className="font-semibold text-slate-800">{med.brand}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs">
                    {showHospitalColumns ? (
                      <div className="flex items-center gap-3">
                        <span className="text-stone-500">
                          PTR:{' '}
                          <strong className="tabular-mono text-slate-800">
                            {formatCurrency(med.ptr)}
                          </strong>
                        </span>
                        <span className="text-stone-500">
                          PTC:{' '}
                          <strong className="tabular-mono text-slate-900">
                            {formatCurrency(med.ptc)}
                          </strong>
                        </span>
                      </div>
                    ) : (
                      <span className="text-stone-500">MRP / PTC</span>
                    )}
                    <span className="tabular-mono text-sm font-extrabold text-slate-900">
                      {formatCurrency(med.ptc)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Prescription & Stock Disclaimer */}
        <p className="mt-6 rounded-xl border border-stone-200 bg-[#F7F5F0] px-4 py-3 text-xs leading-relaxed text-stone-600">
          <strong className="font-semibold text-slate-800">Compliance Note:</strong>{' '}
          Prescription (Rx) medicines are dispensed strictly against a valid doctor&apos;s
          prescription. Stock availability is updated weekly and may vary in-store.
        </p>
      </div>
    </section>
  );
}
