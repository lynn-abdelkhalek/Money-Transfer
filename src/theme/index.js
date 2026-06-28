// src/theme/index.js
const colors = {
  primary: 'rgb(21, 137, 255)',      // indigo
  primaryDark: 'rgb(21,137,255)',
  accent: '#06B6D4',       // cyan
  bg: '#F8FAFC',           // slate-50
  card: '#FFFFFF',
  text: '#0F172A',         // slate-900
  muted: '#64748B',        // slate-500
  border: '#E2E8F0',       // slate-200
  success: '#16A34A',
  danger: '#DC2626',
};

const radius = 14;
const spacing = n => 4 * n;

export default { colors, radius, spacing };
