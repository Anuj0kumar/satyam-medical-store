# Satyam Medical Store — Licensed Allopathy Pharmacy Web App

A modern, mobile-friendly web application for **Satyam Medical Store** (`near Durga Mandir, Thana, Village Bankata, Bankata, Uttar Pradesh 274704` | Phone / WhatsApp: `9919691818`), built with **React (Vite)**, **Tailwind CSS**, and **Lucide Icons**.

## Features

- **Top Utility Bar & Sticky Navbar**: Licensed Allopathy Pharmacy badge, clickable `tel:9919691818` phone link, location strip, navigation links (`Stock`, `Brands`, `Licence`, `Pharmacist`, `Contact`), and `/admin` portal link.
- **Hero & Resident Pharmacist Spotlight**: Storefront headline, address, CTAs, enlarged Resident Pharmacist card (`Satyam Kushwaha`, `UPPC/2021/48219`), Drug Licence status, Weekly Stock summary, and Direct Prescription Inquiry on WhatsApp.
- **Compliance Section (`#licence` & `#pharmacist`)**: Form 20/21 Drug Licence details with a `"View Licence Copy"` modal (showing `"Licence Document Pending Upload"` until uploaded), paired with Registered Pharmacist credentials, bio, and `"Photo Pending Upload"` fallback when no photo is set.
- **Dosage Form Pills & Top Manufacturers (`#brands`)**: Interactive pills (`All`, `Tablets`, `Capsules`, `Syrups`, `Injections`, `Drops/Ointments`, `OTC`) and clickable manufacturer badges (`Cipla`, `Sun Pharma`, `Dr. Reddy's`, `Mankind`, `Alkem`, `Abbott`, `GSK`, `Lupin`).
- **Interactive Weekly Stock (`#stock`)**: Search by Medicine Name or Generic Salt, filter by Brand, Dosage Form, and Stock Status, toggle Hospital Pharmacy Columns (`Generic Name`, `PTR`, `PTC`), responsive desktop table + mobile stacked cards, clean `@media print` compliance header, and CSV export.
- **Find Us & Quick Pharmacy Help Banner (`#contact`) + Mobile Bar**: Full-width Deep Clinical Navy (`#0F172A`) & Emerald (`#059669`) split banner with Google Maps preview, `"Get Directions"`, `"Call"`, `"WhatsApp Rx"`, opening hours, compliance disclaimers, and a floating mobile Call/WhatsApp bar.
- **Admin Management Facility (`/admin`)**:
  - Demo login: `admin` / `admin123` (configurable via `VITE_ADMIN_USER` / `VITE_ADMIN_PASS`).
  - 4 tabs: **Weekly Stock** (CRUD, Week/Last Updated, `"Download Sample CSV"`, and validated bulk CSV import), **Licence Details** (with client-side image compression), **Pharmacist Info** (with client-side photo compression), and **Shop Info**.

## MVP Data Storage Note (`localStorage` &rarr; Supabase / Firebase)

> **Important:** In this MVP, all store data (medicines, weekly date, licence details, pharmacist profile, and shop info) is stored in your browser's **`localStorage`** via `src/services/storage.js`. That makes it ideal for **single-browser demos and testing**, but changes made in `/admin` on one device will **not** automatically sync to customers' phones until you connect a shared backend.

To make `/admin` updates appear live across all customer devices:
1. **Create a project** in [Supabase](https://supabase.com/) (Postgres + Storage) or [Firebase](https://firebase.google.com/) (Firestore + Storage).
2. **Create tables/collections** matching the 5 entities in `src/services/storage.js`: `shop_info`, `licence_info`, `pharmacist_info`, `stock_meta`, and `medicines`.
3. **Replace the methods** inside `src/services/storage.js` (`getShopInfo`, `saveShopInfo`, `getMedicines`, `addMedicine`, `updateMedicine`, `deleteMedicine`, `bulkImportMedicines`, etc.) with async Supabase/Firebase SDK calls (and upload licence/pharmacist images to Storage instead of base64 `localStorage`).
4. **Add real authentication** (e.g., Supabase Auth / Firebase Auth) to `storageService.login` and `isAuthenticated` instead of `sessionStorage` + `VITE_ADMIN_PASS`.
5. **Add environment variables** (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` or Firebase config) in `.env` and Vercel Project Settings.

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server
npm run dev

# 3. Build for production
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket (or run `vercel` CLI from the project root).
2. Vercel auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is configured with SPA rewrites so `/admin` routes cleanly to `index.html`.
