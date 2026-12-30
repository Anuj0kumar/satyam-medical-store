import React, { useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Download,
  Edit3,
  FileSpreadsheet,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { DOSAGE_FORMS, STOCK_STATUSES } from '../../data/defaultData';
import { downloadSampleCsvTemplate, parseMedicinesFromCsv } from '../../utils/csv';
import { formatCurrency } from '../../utils/format';
import { RxBadge, StatusBadge } from '../ui/StatusBadge';

const EMPTY_FORM = {
  name: '',
  genericName: '',
  dosageForm: 'Tablets',
  rxType: 'Rx',
  brand: '',
  manufacturer: '',
  packSize: '10 Tablets',
  status: 'In Stock',
  ptr: '',
  ptc: '',
};

const FORM_OPTIONS = DOSAGE_FORMS.filter((f) => f !== 'All');

export function StockManagerTab({
  stockMeta,
  medicines,
  onSaveStockMeta,
  onAddMedicine,
  onUpdateMedicine,
  onDeleteMedicine,
  onBulkImport,
  notify,
}) {
  const [metaForm, setMetaForm] = useState(stockMeta);
  const [medForm, setMedForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [importMode, setImportMode] = useState('append');
  const fileInputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return medicines;
    return medicines.filter(
      (m) =>
        m.name?.toLowerCase().includes(q) ||
        m.genericName?.toLowerCase().includes(q) ||
        m.brand?.toLowerCase().includes(q)
    );
  }, [medicines, search]);

  const handleMetaSubmit = (e) => {
    e.preventDefault();
    const res = onSaveStockMeta(metaForm);
    if (res.ok) notify('Weekly stock date & label updated.');
    else notify(res.error || 'Could not update stock metadata.', 'error');
  };

  const handleMedSubmit = (e) => {
    e.preventDefault();
    if (!medForm.name.trim() || !medForm.brand.trim()) {
      notify('Please enter both Medicine Name and Brand.', 'error');
      return;
    }

    const payload = {
      ...medForm,
      name: medForm.name.trim(),
      genericName: medForm.genericName.trim(),
      brand: medForm.brand.trim(),
      manufacturer: medForm.manufacturer.trim(),
      packSize: medForm.packSize.trim() || '10 Tablets',
      ptr: medForm.ptr === '' ? '' : Number(medForm.ptr),
      ptc: medForm.ptc === '' ? '' : Number(medForm.ptc),
    };

    const res = editingId
      ? onUpdateMedicine(editingId, payload)
      : onAddMedicine(payload);

    if (res.ok) {
      notify(editingId ? 'Medicine updated.' : 'Medicine added to stock.');
      setMedForm(EMPTY_FORM);
      setEditingId(null);
    } else {
      notify(res.error || 'Unable to save medicine.', 'error');
    }
  };

  const startEdit = (med) => {
    setEditingId(med.id);
    setMedForm({
      name: med.name || '',
      genericName: med.genericName || '',
      dosageForm: med.dosageForm || 'Tablets',
      rxType: med.rxType || 'Rx',
      brand: med.brand || '',
      manufacturer: med.manufacturer || '',
      packSize: med.packSize || '',
      status: med.status || 'In Stock',
      ptr: med.ptr ?? '',
      ptc: med.ptc ?? '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id, name) => {
    const res = onDeleteMedicine(id);
    if (res.ok) {
      notify(`Removed "${name}" from stock.`);
      if (editingId === id) {
        setEditingId(null);
        setMedForm(EMPTY_FORM);
      }
    } else {
      notify(res.error || 'Could not delete medicine.', 'error');
    }
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseMedicinesFromCsv(String(reader.result || ''));
      if (!parsed.ok) {
        notify(parsed.error, 'error');
        return;
      }
      const res = onBulkImport(parsed.items, importMode);
      if (res.ok) {
        notify(
          `Imported ${res.count} medicines (${importMode === 'replace' ? 'replaced list' : 'added to list'}).`
        );
      } else {
        notify(res.error || 'CSV import failed.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Top Row: Week Metadata + Bulk CSV Import */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Week / Last Updated */}
        <form
          onSubmit={handleMetaSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-bento"
        >
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900">
              Week Label &amp; Last Updated Date
            </h2>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Week Label
              </label>
              <input
                type="text"
                value={metaForm.weekLabel}
                onChange={(e) => setMetaForm({ ...metaForm, weekLabel: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                placeholder="Week 52 • Dec 28 – Jan 03"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Last Updated
              </label>
              <input
                type="date"
                value={metaForm.lastUpdated}
                onChange={(e) => setMetaForm({ ...metaForm, lastUpdated: e.target.value })}
                className="tabular-mono mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Save Week Info
          </button>
        </form>

        {/* CSV Import */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-bento">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">
                Bulk Weekly CSV Import
              </h2>
            </div>
            <button
              type="button"
              onClick={downloadSampleCsvTemplate}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Sample CSV</span>
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Upload a CSV with columns: medicineName, genericName, form, packSize, rxType,
            brand, manufacturer, stockStatus, ptr, ptc.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select
              value={importMode}
              onChange={(e) => setImportMode(e.target.value)}
              aria-label="CSV Import Mode"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="append">Append to existing stock</option>
              <option value="replace">Replace entire stock</option>
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload CSV File</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Medicine Form */}
      <form
        onSubmit={handleMedSubmit}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-bento"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Plus className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <span>{editingId ? 'Edit Medicine' : 'Add New Allopathy Medicine'}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setMedForm(EMPTY_FORM);
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Medicine Name *
            </label>
            <input
              type="text"
              required
              value={medForm.name}
              onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
              placeholder="e.g. Dolo-650"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-600">
              Generic / Salt Composition
            </label>
            <input
              type="text"
              value={medForm.genericName}
              onChange={(e) => setMedForm({ ...medForm, genericName: e.target.value })}
              placeholder="e.g. Paracetamol IP 650 mg"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">Dosage Form</label>
            <select
              value={medForm.dosageForm}
              onChange={(e) => setMedForm({ ...medForm, dosageForm: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {FORM_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">Rx / OTC Tag</label>
            <select
              value={medForm.rxType}
              onChange={(e) => setMedForm({ ...medForm, rxType: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Rx">Rx (Prescription)</option>
              <option value="OTC">OTC (Over the Counter)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">Brand *</label>
            <input
              type="text"
              required
              value={medForm.brand}
              onChange={(e) => setMedForm({ ...medForm, brand: e.target.value })}
              placeholder="e.g. Cipla, Sun Pharma"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Manufacturer
            </label>
            <input
              type="text"
              value={medForm.manufacturer}
              onChange={(e) => setMedForm({ ...medForm, manufacturer: e.target.value })}
              placeholder="e.g. Cipla Ltd."
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">Pack Size</label>
            <input
              type="text"
              value={medForm.packSize}
              onChange={(e) => setMedForm({ ...medForm, packSize: e.target.value })}
              placeholder="e.g. 15 Tablets / 100 ml"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Stock Status
            </label>
            <select
              value={medForm.status}
              onChange={(e) => setMedForm({ ...medForm, status: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {STOCK_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">PTR (₹)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={medForm.ptr}
              onChange={(e) => setMedForm({ ...medForm, ptr: e.target.value })}
              placeholder="0.00"
              className="tabular-mono mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              PTC / MRP (₹)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={medForm.ptc}
              onChange={(e) => setMedForm({ ...medForm, ptc: e.target.value })}
              placeholder="0.00"
              className="tabular-mono mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{editingId ? 'Update Medicine' : 'Add Medicine'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Current Stock List */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-bento">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Current Weekly Stock ({filtered.length})
          </h2>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter medicines..."
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>

        <div className="table-scroll mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-slate-100">
                <th className="px-3.5 py-3">Medicine &amp; Salt</th>
                <th className="px-3.5 py-3">Form / Pack</th>
                <th className="px-3.5 py-3">Rx</th>
                <th className="px-3.5 py-3">Brand</th>
                <th className="px-3.5 py-3">Status</th>
                <th className="px-3.5 py-3 text-right">PTR / PTC</th>
                <th className="px-3.5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((med) => (
                <tr key={med.id} className="hover:bg-slate-50">
                  <td className="px-3.5 py-3">
                    <p className="font-bold text-slate-900">{med.name}</p>
                    <p className="text-xs text-slate-500">{med.genericName || '—'}</p>
                  </td>
                  <td className="px-3.5 py-3 text-xs">
                    <span className="font-semibold text-slate-800">{med.dosageForm}</span>
                    <span className="block text-slate-500">{med.packSize}</span>
                  </td>
                  <td className="px-3.5 py-3">
                    <RxBadge rxType={med.rxType} />
                  </td>
                  <td className="px-3.5 py-3 text-xs font-semibold text-slate-800">
                    {med.brand}
                  </td>
                  <td className="px-3.5 py-3">
                    <StatusBadge status={med.status} />
                  </td>
                  <td className="tabular-mono px-3.5 py-3 text-right text-xs">
                    <span className="block text-slate-500">
                      PTR: {formatCurrency(med.ptr)}
                    </span>
                    <span className="font-bold text-slate-900">
                      PTC: {formatCurrency(med.ptc)}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(med)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        aria-label={`Edit ${med.name}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(med.id, med.name)}
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        aria-label={`Delete ${med.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
