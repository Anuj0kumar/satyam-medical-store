import React, { useState } from 'react';
import { Save, Store } from 'lucide-react';

export function ShopManagerTab({ shop, onSave, notify }) {
  const [form, setForm] = useState(shop);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onSave(form);
    if (res.ok) notify('Shop information updated.');
    else notify(res.error || 'Could not save shop info.', 'error');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-bento"
    >
      <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
        <Store className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-bold text-slate-900">Shop Information</h2>
          <p className="text-xs text-slate-500">
            Update contact numbers, WhatsApp, email, address &amp; store timings
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Shop Name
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
            Short Location (Top Bar)
          </label>
          <input
            type="text"
            value={form.shortLocation}
            onChange={(e) => setForm({ ...form, shortLocation: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Phone Number
          </label>
          <input
            type="text"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            WhatsApp Number (with country code, e.g. 919919691818)
          </label>
          <input
            type="text"
            required
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            className="tabular-mono mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Email Address
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Opening Hours / Timings
          </label>
          <input
            type="text"
            value={form.timings}
            onChange={(e) => setForm({ ...form, timings: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Full Store Address
          </label>
          <textarea
            rows={2}
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>Save Shop Info</span>
        </button>
      </div>
    </form>
  );
}
