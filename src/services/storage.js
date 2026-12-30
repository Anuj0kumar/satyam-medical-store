/**
 * Clean storage service layer backed by localStorage.
 *
 * Designed so every read/write goes through this module. To migrate to
 * Supabase or Firebase later, replace the implementations inside each
 * getter/setter method while keeping the exported API signatures intact.
 */

import {
  SHOP_DEFAULTS,
  LICENCE_DEFAULTS,
  PHARMACIST_DEFAULTS,
  STOCK_META_DEFAULTS,
  INITIAL_MEDICINES,
} from '../data/defaultData';

const STORAGE_KEYS = {
  shop: 'satyam_shop_info_v1',
  licence: 'satyam_licence_info_v1',
  pharmacist: 'satyam_pharmacist_info_v1',
  stockMeta: 'satyam_stock_meta_v1',
  medicines: 'satyam_medicines_v1',
  authSession: 'satyam_admin_session_v1',
};

export const ADMIN_CREDENTIALS = {
  username: import.meta.env.VITE_ADMIN_USER || 'admin',
  password: import.meta.env.VITE_ADMIN_PASS || 'admin123',
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (err) {
    console.warn(`Failed reading localStorage key "${key}":`, err);
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('satyam:storage-update', { detail: { key } }));
    return { ok: true };
  } catch (err) {
    console.error(`Failed writing localStorage key "${key}":`, err);
    const isQuota =
      err?.name === 'QuotaExceededError' ||
      err?.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
      err?.code === 22;
    return {
      ok: false,
      error: isQuota
        ? 'Browser storage quota exceeded. Please upload a smaller image (under 400 KB).'
        : 'Unable to save changes to browser storage.',
    };
  }
}

export const storageService = {
  // --- Shop Info ---
  getShopInfo() {
    return { ...SHOP_DEFAULTS, ...safeRead(STORAGE_KEYS.shop, {}) };
  },
  saveShopInfo(data) {
    return safeWrite(STORAGE_KEYS.shop, data);
  },

  // --- Licence Info ---
  getLicenceInfo() {
    return { ...LICENCE_DEFAULTS, ...safeRead(STORAGE_KEYS.licence, {}) };
  },
  saveLicenceInfo(data) {
    return safeWrite(STORAGE_KEYS.licence, data);
  },

  // --- Pharmacist Info ---
  getPharmacistInfo() {
    return { ...PHARMACIST_DEFAULTS, ...safeRead(STORAGE_KEYS.pharmacist, {}) };
  },
  savePharmacistInfo(data) {
    return safeWrite(STORAGE_KEYS.pharmacist, data);
  },

  // --- Stock Metadata ---
  getStockMeta() {
    return { ...STOCK_META_DEFAULTS, ...safeRead(STORAGE_KEYS.stockMeta, {}) };
  },
  saveStockMeta(data) {
    return safeWrite(STORAGE_KEYS.stockMeta, data);
  },

  // --- Medicines CRUD ---
  getMedicines() {
    const stored = safeRead(STORAGE_KEYS.medicines, null);
    if (!Array.isArray(stored)) {
      return INITIAL_MEDICINES;
    }
    return stored;
  },
  saveMedicines(list) {
    return safeWrite(STORAGE_KEYS.medicines, list);
  },
  addMedicine(medicine) {
    const current = this.getMedicines();
    const newItem = {
      ...medicine,
      id: medicine.id || `med-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    const next = [newItem, ...current];
    const res = this.saveMedicines(next);
    return res.ok ? { ok: true, item: newItem, list: next } : res;
  },
  updateMedicine(id, patch) {
    const current = this.getMedicines();
    const next = current.map((item) => (item.id === id ? { ...item, ...patch } : item));
    const res = this.saveMedicines(next);
    return res.ok ? { ok: true, list: next } : res;
  },
  deleteMedicine(id) {
    const current = this.getMedicines();
    const next = current.filter((item) => item.id !== id);
    const res = this.saveMedicines(next);
    return res.ok ? { ok: true, list: next } : res;
  },
  bulkImportMedicines(items, mode = 'append') {
    const normalized = items.map((item, idx) => ({
      ...item,
      id: item.id || `med-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    }));
    const current = this.getMedicines();
    const next = mode === 'replace' ? normalized : [...normalized, ...current];
    const res = this.saveMedicines(next);
    return res.ok ? { ok: true, count: normalized.length, list: next } : res;
  },

  // --- Aggregate Snapshot ---
  getAllData() {
    return {
      shop: this.getShopInfo(),
      licence: this.getLicenceInfo(),
      pharmacist: this.getPharmacistInfo(),
      stockMeta: this.getStockMeta(),
      medicines: this.getMedicines(),
    };
  },

  // --- Reset to Demo Seed ---
  resetDemoData() {
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        if (key !== STORAGE_KEYS.authSession) {
          window.localStorage.removeItem(key);
        }
      });
      window.dispatchEvent(new CustomEvent('satyam:storage-update', { detail: { reset: true } }));
      return { ok: true };
    } catch (err) {
      console.error('Failed resetting demo data:', err);
      return { ok: false, error: 'Could not reset demo data.' };
    }
  },

  // --- Admin Auth Session ---
  isAuthenticated() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEYS.authSession) === 'authenticated';
    } catch {
      return false;
    }
  },
  login(username, password) {
    if (
      username.trim() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      try {
        window.sessionStorage.setItem(STORAGE_KEYS.authSession, 'authenticated');
      } catch {
        // Fallback if sessionStorage is restricted
      }
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password.' };
  },
  logout() {
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.authSession);
    } catch {
      // ignore
    }
  },
};
