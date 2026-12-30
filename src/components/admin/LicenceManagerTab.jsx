import React, { useRef, useState } from 'react';
import { FileCheck2, Save, Trash2, Upload } from 'lucide-react';
import { compressImageFile } from '../../utils/imageCompress';

export function LicenceManagerTab({ licence, onSave, notify }) {
  const [form, setForm] = useState(licence);
  const fileRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageFile(file, { maxWidth: 1000, maxHeight: 1000 });
    if (!res.ok) {
      notify(res.error, 'error');
      return;
    }
    setForm((prev) => ({ ...prev, imageDataUrl: res.dataUrl }));
    notify('Licence image compressed and ready to save.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onSave(form);
    if (res.ok) notify('Pharmacy licence details saved.');
    else notify(res.error || 'Could not save licence details.', 'error');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-bento"
    >
      <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
        <FileCheck2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-bold text-slate-900">Pharmacy Licence Details</h2>
          <p className="text-xs text-slate-500">
            Update Form 20/21 drug licence details &amp; scanned licence copy
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Licence Number
          </label>
          <input
            type="text"
            required
            value={form.licenceNumber}
            onChange={(e) => setForm({ ...form, licenceNumber: e.target.value })}
            className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Licence Type
          </label>
          <input
            type="text"
            required
            value={form.licenceType}
            onChange={(e) => setForm({ ...form, licenceType: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Valid From
          </label>
          <input
            type="date"
            value={form.validFrom}
            onChange={(e) => setForm({ ...form, validFrom: e.target.value })}
            className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Valid To
          </label>
          <input
            type="date"
            value={form.validTo}
            onChange={(e) => setForm({ ...form, validTo: e.target.value })}
            className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Issuing Authority
          </label>
          <input
            type="text"
            required
            value={form.issuingAuthority}
            onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Licence Image Copy (Optional, max 450 KB)
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <Upload className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Upload Licence Image</span>
            </button>
            {form.imageDataUrl && (
              <button
                type="button"
                onClick={() => setForm({ ...form, imageDataUrl: '' })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove Image</span>
              </button>
            )}
          </div>
          {form.imageDataUrl && (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <img
                src={form.imageDataUrl}
                alt="Licence Preview"
                className="max-h-64 w-auto rounded-lg object-contain"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>Save Licence Details</span>
        </button>
      </div>
    </form>
  );
}
