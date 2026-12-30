import React, { useState } from 'react';
import { Navbar } from '../components/public/Navbar';
import { Hero } from '../components/public/Hero';
import { ComplianceSection } from '../components/public/ComplianceSection';
import { BrandsBar } from '../components/public/BrandsBar';
import { StockSection } from '../components/public/StockSection';
import { ContactFooter } from '../components/public/ContactFooter';

export function HomePage({ data }) {
  const { shop, licence, pharmacist, stockMeta, medicines } = data;
  const [selectedForm, setSelectedForm] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar shop={shop} />
      <main>
        <Hero
          shop={shop}
          licence={licence}
          pharmacist={pharmacist}
          stockMeta={stockMeta}
          medicines={medicines}
        />
        <ComplianceSection
          shop={shop}
          licence={licence}
          pharmacist={pharmacist}
        />
        <BrandsBar
          selectedForm={selectedForm}
          onSelectForm={setSelectedForm}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
        />
        <StockSection
          shop={shop}
          licence={licence}
          pharmacist={pharmacist}
          stockMeta={stockMeta}
          medicines={medicines}
          selectedForm={selectedForm}
          onSelectForm={setSelectedForm}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
        />
      </main>
      <ContactFooter shop={shop} />
    </div>
  );
}
