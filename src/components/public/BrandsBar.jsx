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
      className="no-print scroll-mt-24 border-b border-stone-200 bg-[#EFECE6] py-8"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Dosage Form Pills */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Pill className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-stone-600">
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
                      ? 'bg-[#15803D] text-white shadow-card'
                      : 'border border-stone-200 bg-white text-slate-700 shadow-bento hover:-translate-y-0.5 hover:border-green-300 hover:bg-green-50 hover:text-[#14532D] hover:shadow-card'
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
              <Building2 className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-stone-600">
                Top Allopathy Manufacturers (Click to Filter Stock)
              </h2>
            </div>
            {selectedBrand !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectBrand('All')}
                className="text-xs font-bold text-[#15803D] hover:underline"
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
                  className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition ${
                    active
                      ? 'border-[#15803D] bg-[#15803D] text-white shadow-card'
                      : 'border-stone-200 bg-white text-slate-800 shadow-bento hover:-translate-y-0.5 hover:border-green-400 hover:bg-green-50/70 hover:text-[#14532D] hover:shadow-card'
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
