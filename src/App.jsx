import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { storageService } from './services/storage';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { Toast } from './components/ui/Toast';

export default function App() {
  const [data, setData] = useState(() => storageService.getAllData());
  const [toast, setToast] = useState(null);

  const refreshData = useCallback(() => {
    setData(storageService.getAllData());
  }, []);

  useEffect(() => {
    const onLocalUpdate = () => refreshData();
    const onCrossTabStorage = () => refreshData();

    window.addEventListener('satyam:storage-update', onLocalUpdate);
    window.addEventListener('storage', onCrossTabStorage);
    return () => {
      window.removeEventListener('satyam:storage-update', onLocalUpdate);
      window.removeEventListener('storage', onCrossTabStorage);
    };
  }, [refreshData]);

  useEffect(() => {
    document.title = `${data.shop.name} | Allopathy Pharmacy — Bankata, Deoria`;
  }, [data.shop.name]);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const actions = useMemo(
    () => ({
      saveShopInfo: (shop) => {
        const res = storageService.saveShopInfo(shop);
        if (res.ok) refreshData();
        return res;
      },
      saveLicenceInfo: (licence) => {
        const res = storageService.saveLicenceInfo(licence);
        if (res.ok) refreshData();
        return res;
      },
      savePharmacistInfo: (pharmacist) => {
        const res = storageService.savePharmacistInfo(pharmacist);
        if (res.ok) refreshData();
        return res;
      },
      saveStockMeta: (meta) => {
        const res = storageService.saveStockMeta(meta);
        if (res.ok) refreshData();
        return res;
      },
      addMedicine: (medicine) => {
        const res = storageService.addMedicine(medicine);
        if (res.ok) refreshData();
        return res;
      },
      updateMedicine: (id, patch) => {
        const res = storageService.updateMedicine(id, patch);
        if (res.ok) refreshData();
        return res;
      },
      deleteMedicine: (id) => {
        const res = storageService.deleteMedicine(id);
        if (res.ok) refreshData();
        return res;
      },
      bulkImportMedicines: (items, mode) => {
        const res = storageService.bulkImportMedicines(items, mode);
        if (res.ok) refreshData();
        return res;
      },
      resetDemoData: () => {
        const res = storageService.resetDemoData();
        if (res.ok) refreshData();
        return res;
      },
    }),
    [refreshData]
  );

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage data={data} />} />
        <Route
          path="/admin"
          element={<AdminPage data={data} actions={actions} notify={notify} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
