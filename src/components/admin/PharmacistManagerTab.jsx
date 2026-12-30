import React, { useRef, useState } from 'react';
import { Save, Trash2, Upload, UserCheck } from 'lucide-react';
import { PharmacistAvatar } from '../ui/PlaceholderArtwork';
import { compressImageFile } from '../../utils/imageCompress';

export function PharmacistManagerTab({ pharmacist, onSave, notify }) {
  const [form, setForm] = useState(pharmacist);
  const fileRef = useRef(null);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageFile(file, { maxWidth: 640, maxHeight: 640 });
    if (!res.ok) {
      notify(res.error, 'error');
      return;
    }
    setForm((prev) => ({ ...prev, photoDataUrl: res.dataUrl }));
    notify('Pharmacist photo compressed and ready to save.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onSave(form);
    if (res.ok) notify('Registered pharmacist details saved.');
    else notify(res.error || 'Could not save pharmacist details.', 'error');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-bento"
    >
      <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
        <UserCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Registered Pharmacist Information
          </h2>
          <p className="text-xs text-slate-500">
            Manage pharmacist profile, registration number &amp; square photo
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <div className="h-36 w-36 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {form.photoDataUrl ? (
              <img
                src={form.photoDataUrl}
                alt={form.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <PharmacistAvatar name={form.name} />
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <Upload className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>Upload Photo</span>
            </button>
            {form.photoDataUrl && (
              <button
                type="button"
                onClick={() => setForm({ ...form, photoDataUrl: '' })}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:col-span-9 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Full Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Qualification
            </label>
            <input
              type="text"
              required
              value={form.qualification}
              onChange={(e) => setForm({ ...form, qualification: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Registration Number
            </label>
            <input
              type="text"
              required
              value={form.registrationNumber}
              onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })}
              className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Short Bio
            </label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>Save Pharmacist Info</span>
        </button>
      </div>
    </form>
  );
}
