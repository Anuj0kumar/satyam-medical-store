import React from 'react';
import { Building2, Pill } from 'lucide-react';
import { DOSAGE_FORMS, TOP_MANUFACTURERS } from '../../data/defaultData';

export function BrandsBar({
  selectedForm,
  onSelectForm,
  selectedBrand,
  onSelectBrand,
}) {
  const handleBrandClick = (brand) => {
    const next = selectedBrand === brand ? 'All' : brand;
    onSelectBrand(next);
    const el = document.getElementById('stock');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="brands"
      className="no-print scroll-mt-24 border-b border-slate-200 bg-white py-8"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Dosage Form Pills */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Pill className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-600">
              Browse by Dosage Form
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {DOSAGE_FORMS.map((form) => {
              const active = selectedForm === form;
              return (
                <button
                  key={form}
                  type="button"
                  onClick={() => onSelectForm(form)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                  }`}
                >
                  {form}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Manufacturers Row */}
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-600">
                Top Allopathy Manufacturers (Click to Filter Stock)
              </h2>
            </div>
            {selectedBrand !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectBrand('All')}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                Clear Brand ({selectedBrand})
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {TOP_MANUFACTURERS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleBrandClick(brand)}
                  className={`flex items-center justify-center rounded-xl border-[1.5px] px-3 py-2.5 text-center text-xs font-bold transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 text-slate-800 shadow-sm hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 hover:shadow'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
