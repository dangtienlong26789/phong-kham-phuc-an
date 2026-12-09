export const number = (value, digits = 1) => value.toLocaleString('vi-VN', { maximumFractionDigits: digits });

export function parseDecimal(value) {
  const raw = value.trim();
  if (raw === '') return null;
  if (!/^\d+([,.]\d+)?$/.test(raw)) return NaN;
  return Number(raw.replace(',', '.'));
}

export function formatRank(result, thresholds = [3, 10, 90, 97]) {
  if (result.relation === 'range') return `P${result.p}–P${result.end}`;
  if (result.relation === '<' || result.relation === '>') return `${result.relation} P${result.p}`;
  const rounded = Math.round(result.p * 10) / 10;
  const nearThreshold = thresholds.includes(rounded) && rounded !== result.p;
  if (nearThreshold) return `${result.p < rounded ? '<' : '>'} P${rounded}`;
  return `${result.approximate ? '≈ ' : ''}P${number(rounded)}`;
}

