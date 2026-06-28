// src/services/format.js
export const formatMoney = (n = 0, currency = 'USD') =>
  `$${Number(n || 0).toFixed(2)}${currency === 'USD' ? '' : ` ${currency}`}`;

export const shortDateTime = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return '';
  }
};

export const sumBy = (arr = [], pred = () => true) =>
  (Array.isArray(arr) ? arr : []).filter(pred).reduce((a, b) => a + Number(b?.amount || 0), 0);
