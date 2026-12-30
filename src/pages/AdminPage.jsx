import React, { useState } from 'react';
import { storageService } from '../services/storage';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminLayout } from '../components/admin/AdminLayout';
import { StockManagerTab } from '../components/admin/StockManagerTab';
import { LicenceManagerTab } from '../components/admin/LicenceManagerTab';
import { PharmacistManagerTab } from '../components/admin/PharmacistManagerTab';
import { ShopManagerTab } from '../components/admin/ShopManagerTab';

export function AdminPage({ data, actions, notify }) {
  const [authenticated, setAuthenticated] = useState(() =>
    storageService.isAuthenticated()
  );
  const [activeTab, setActiveTab] = useState('stock');

  const handleLogin = (username, password) => {
    const res = storageService.login(username, password);
    if (res.ok) {
      setAuthenticated(true);
      notify('Signed in to Satyam Medical Store Admin.');
    }
    return res;
  };

  const handleLogout = () => {
    storageService.logout();
    setAuthenticated(false);
    notify('Signed out.');
  };

  const handleResetDemo = () => {
    const res = actions.resetDemoData();
    if (res.ok) notify('Demo data reset to Satyam Medical Store defaults.');
    else notify(res.error || 'Reset failed.', 'error');
  };

  if (!authenticated) {
    return <AdminLogin shopName={data.shop.name} onLogin={handleLogin} />;
  }

  return (
    <AdminLayout
      shopName={data.shop.name}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={handleLogout}
      onResetDemo={handleResetDemo}
    >
      {activeTab === 'stock' && (
        <StockManagerTab
          stockMeta={data.stockMeta}
          medicines={data.medicines}
          onSaveStockMeta={actions.saveStockMeta}
          onAddMedicine={actions.addMedicine}
          onUpdateMedicine={actions.updateMedicine}
          onDeleteMedicine={actions.deleteMedicine}
          onBulkImport={actions.bulkImportMedicines}
          notify={notify}
        />
      )}
      {activeTab === 'licence' && (
        <LicenceManagerTab
          licence={data.licence}
          onSave={actions.saveLicenceInfo}
          notify={notify}
        />
      )}
      {activeTab === 'pharmacist' && (
        <PharmacistManagerTab
          pharmacist={data.pharmacist}
          onSave={actions.savePharmacistInfo}
          notify={notify}
        />
      )}
      {activeTab === 'shop' && (
        <ShopManagerTab
          shop={data.shop}
          onSave={actions.saveShopInfo}
          notify={notify}
        />
      )}
    </AdminLayout>
  );
}
