/**
 * CSV Export & Import utilities for Satyam Medical Store Weekly Stock.
 */

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportStockToCsv({ shop, stockMeta, medicines, showHospitalColumns }) {
  const headerLines = [
    [shop.name],
    [`Phone / WhatsApp: ${shop.phone}`],
    [`Address: ${shop.address}`],
    [`Weekly Stock Report | ${stockMeta.weekLabel} | Last Updated: ${stockMeta.lastUpdated}`],
    [],
  ];

  const columns = showHospitalColumns
    ? [
        'Medicine Name',
        'Generic / Salt Composition',
        'Dosage Form',
        'Rx / OTC',
        'Brand',
        'Manufacturer',
        'Pack Size',
        'Stock Status',
        'PTR (INR)',
        'PTC / MRP (INR)',
      ]
    : [
        'Medicine Name',
        'Dosage Form',
        'Rx / OTC',
        'Brand',
        'Manufacturer',
        'Pack Size',
        'Stock Status',
        'MRP / PTC (INR)',
      ];

  const rows = medicines.map((m) =>
    showHospitalColumns
      ? [
          m.name,
          m.genericName || '',
          m.dosageForm,
          m.rxType || 'Rx',
          m.brand,
          m.manufacturer || '',
          m.packSize,
          m.status,
          m.ptr ?? '',
          m.ptc ?? '',
        ]
      : [
          m.name,
          m.dosageForm,
          m.rxType || 'Rx',
          m.brand,
          m.manufacturer || '',
          m.packSize,
          m.status,
          m.ptc ?? '',
        ]
  );

  const csvContent = [...headerLines, columns, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeDate = (stockMeta.lastUpdated || 'weekly').replace(/[^0-9-]/g, '');
  link.href = url;
  link.download = `satyam-medical-store-stock-${safeDate}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadSampleCsvTemplate() {
  const columns = [
    'medicineName',
    'genericName',
    'form',
    'packSize',
    'rxType',
    'brand',
    'manufacturer',
    'stockStatus',
    'ptr',
    'ptc',
  ];
  const sampleRows = [
    [
      'Dolo-650',
      'Paracetamol IP 650 mg',
      'Tablets',
      '15 Tablets',
      'OTC',
      'Micro Labs',
      'Micro Labs Ltd.',
      'In Stock',
      '24.50',
      '33.76',
    ],
    [
      'Augmentin 625 Duo',
      'Amoxicillin 500 mg + Clavulanic Acid 125 mg',
      'Tablets',
      '10 Tablets',
      'Rx',
      'GSK',
      'GlaxoSmithKline Pharmaceuticals',
      'Low Stock',
      '168.00',
      '223.00',
    ],
  ];

  const csvContent = [columns, ...sampleRows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'satyam-medical-store-sample.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function parseCsvLines(text) {
  const rows = [];
  let current = '';
  let inQuotes = false;
  let row = [];

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(current.trim());
      current = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(current.trim());
      rows.push(row);
      row = [];
      current = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(current.trim());
      rows.push(row);
      row = [];
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.length > 0 || row.length > 0) {
    row.push(current.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell !== ''));
}

function normalizeHeaderKey(h) {
  return String(h || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function normalizeStatus(raw) {
  const s = String(raw || '').toLowerCase();
  if (s.includes('out')) return 'Out of Stock';
  if (s.includes('low')) return 'Low Stock';
  return 'In Stock';
}

function normalizeRxType(raw) {
  const s = String(raw || '').toLowerCase();
  return s.includes('otc') ? 'OTC' : 'Rx';
}

function parseNumber(raw) {
  if (raw === undefined || raw === null || raw === '') return '';
  const cleaned = String(raw).replace(/[^0-9.]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) && cleaned !== '' ? n : '';
}

export function parseMedicinesFromCsv(csvText) {
  const cleanText = String(csvText || '').replace(/^\uFEFF/, '');
  const rows = parseCsvLines(cleanText);
  if (rows.length < 2) {
    return {
      ok: false,
      error: 'CSV must include a header row and at least one medicine data row.',
    };
  }

  let headerIndex = rows.findIndex((r) =>
    r.some((c) => {
      const k = normalizeHeaderKey(c);
      return k === 'medicinename' || k === 'name';
    })
  );
  if (headerIndex === -1) headerIndex = 0;

  const headers = rows[headerIndex].map(normalizeHeaderKey);
  const dataRows = rows.slice(headerIndex + 1);

  const findCol = (...candidates) =>
    headers.findIndex((h) => candidates.some((c) => h === c || h.includes(c)));

  const idxName = findCol('medicinename', 'name');
  const idxGeneric = findCol('genericname', 'generic', 'salt', 'composition');
  const idxForm = findCol('form', 'dosageform', 'category');
  const idxPack = findCol('packsize', 'pack');
  const idxRx = findCol('rxtype', 'rxotc', 'rx');
  const idxBrand = findCol('brand');
  const idxMfg = findCol('manufacturer', 'mfg', 'company');
  const idxStatus = findCol('stockstatus', 'status', 'stock');
  const idxPtr = findCol('ptr');
  const idxPtc = findCol('ptc', 'mrp');

  const missingRequired = [];
  if (idxName === -1) missingRequired.push('medicineName');
  if (idxBrand === -1) missingRequired.push('brand');
  if (idxForm === -1) missingRequired.push('form');

  if (missingRequired.length > 0) {
    return {
      ok: false,
      error: `Missing required CSV column(s): ${missingRequired.join(', ')}. Download Sample CSV for the exact format.`,
    };
  }

  const parsed = [];
  for (let i = 0; i < dataRows.length; i += 1) {
    const r = dataRows[i];
    const name = r[idxName];
    if (!name) continue;
    const brand = r[idxBrand] || '';
    if (!brand) {
      return {
        ok: false,
        error: `Row ${i + 2} ("${name}") is missing a Brand value.`,
      };
    }

    const ptcVal = idxPtc !== -1 ? parseNumber(r[idxPtc]) : '';
    const ptrVal = idxPtr !== -1 ? parseNumber(r[idxPtr]) : '';

    parsed.push({
      name,
      genericName: idxGeneric !== -1 ? r[idxGeneric] || '' : '',
      dosageForm: r[idxForm] || 'Tablets',
      packSize: idxPack !== -1 && r[idxPack] ? r[idxPack] : '10 Tablets',
      rxType: idxRx !== -1 ? normalizeRxType(r[idxRx]) : 'Rx',
      brand,
      manufacturer: idxMfg !== -1 ? r[idxMfg] || '' : '',
      status: idxStatus !== -1 ? normalizeStatus(r[idxStatus]) : 'In Stock',
      ptr: ptrVal,
      ptc: ptcVal,
    });
  }

  if (parsed.length === 0) {
    return {
      ok: false,
      error: 'No valid medicine rows found in the uploaded CSV.',
    };
  }

  return { ok: true, items: parsed };
}
