import { hadlockTable, nichdTables } from './tables.mjs';
import { fmfDopplerTable, fmfWeightTable } from './fmf-tables.mjs';

export const standards = [
  { id: 'hadlock', name: 'Hadlock', version: '1991', color: 'cyan' },
  { id: 'nichd', name: 'NICHD Unified', version: '2022', color: 'purple' },
  { id: 'ig', name: 'INTERGROWTH-21st', version: '2020 / 2014', color: 'mint' },
  { id: 'fmf', name: 'FMF', version: '2018 / 1994', color: 'gold' },
];

export const metrics = {
  EFW: { name: 'Cân nặng ước tính', unit: 'g', max: 9000 },
  AC: { name: 'Chu vi bụng', unit: 'mm', max: 650 },
  HC: { name: 'Chu vi đầu', unit: 'mm', max: 650 },
  FL: { name: 'Chiều dài xương đùi', unit: 'mm', max: 130 },
  BPD: { name: 'Đường kính lưỡng đỉnh', unit: 'mm', max: 180 },
};

const anchors = {
  3: -1.8807936082, 5: -1.644853627, 10: -1.2815515655, 25: -.6744897502,
  50: 0, 75: .6744897502, 90: 1.2815515655, 95: 1.644853627, 97: 1.8807936082,
};
const hadlockCentiles = [3, 10, 50, 90, 97];
const allCentiles = [3, 5, 10, 50, 90, 95, 97];
const fmfWeightCentiles = [3, 5, 10, 25, 50, 75, 90, 95, 97];
const fmfDopplerCentiles = [5, 10, 25, 50, 75, 90, 95];
const dopplerColumn = { UA: 1, MCA: 2, CPR: 3 };

export function validAge(weeks, days) {
  return Number.isInteger(weeks) && weeks >= 10 && weeks <= 42
    && Number.isInteger(days) && days >= 0 && days <= 6 && (weeks < 42 || days === 0);
}

export function validMeasurement(metric, value) {
  return Number.isFinite(value) && value > 0 && value <= metrics[metric].max && (metric !== 'EFW' || value >= 10);
}

export function estimateWeight({ HC, AC, FL }) {
  if (![HC, AC, FL].every(n => Number.isFinite(n) && n > 0)) return null;
  const head = HC / 10;
  const abdomen = AC / 10;
  const femur = FL / 10;
  return 10 ** (1.326 + .0107 * head + .0438 * abdomen + .158 * femur - .00326 * abdomen * femur);
}

function normalPercentile(z) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const tail = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741)
    * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x) / 2;
  return 100 * (z >= 0 ? 1 - tail : tail);
}

function interpolateCentiles(table, weeks, days, centiles) {
  const lower = table[weeks - table[0][0]];
  if (!lower || lower[0] !== weeks) return {};
  const upper = days ? table[weeks + 1 - table[0][0]] : lower;
  if (!upper) return {};
  return interpolateValues(lower.slice(1), upper.slice(1), days / 7, centiles);
}

function interpolateValues(lower, upper, fraction, centiles) {
  return Object.fromEntries(centiles.map((p, i) => {
    const a = lower[i];
    const b = upper[i];
    return [p, a === null || b === null ? null : a + (b - a) * fraction];
  }));
}

function fmfTableReference(table, weeks, days, centiles, getValues) {
  const age = weeks * 7 + days;
  const start = table[0][0];
  const end = table.at(-1)[0];
  if (age < start || age > end) {
    return { unavailable: 'Bảng FMF có mốc từ 20+3 đến 41+3.' };
  }
  const index = Math.floor((age - start) / 7);
  const lower = table[index];
  const upper = table[index + 1] ?? lower;
  const fraction = (age - lower[0]) / 7;
  return {
    cutoffs: interpolateValues(getValues(lower), getValues(upper), fraction, centiles),
    interpolate: true,
    ageInterpolated: fraction !== 0,
    rankScale: Math.log,
  };
}

export function dopplerReference(metric, weeks, days) {
  if (!validAge(weeks, days)) return { unavailable: 'Tuổi thai ngoài phạm vi tra cứu.' };
  return fmfTableReference(fmfDopplerTable, weeks, days, fmfDopplerCentiles, row => row[dopplerColumn[metric]]);
}

// Stirnemann et al. UOG 2020, Table S1. LMS is on ln(EFW), with GA in exact weeks.
function igWeightModel(ga) {
  const scaled = ga / 10;
  const invSquared = scaled ** -2;
  const interaction = Math.log(scaled) * invSquared;
  const median = -2.42272 + 1.86478 * Math.sqrt(ga) - 1.93299e-5 * ga ** 3;
  const spread = .0193557 + .0310716 * invSquared - .0657587 * interaction;
  const shape = 9.43643 + 9.41579 * invSquared - 83.54220 * interaction;
  return {
    z: weight => Math.expm1(shape * Math.log(Math.log(weight) / median)) / (spread * shape),
    at: z => Math.exp(median * Math.exp(Math.log1p(z * spread * shape) / shape)),
  };
}

// Papageorghiou et al. Lancet 2014, Table 2. Output in mm.
function igBiometryModel(metric, ga) {
  const squared = ga ** 2;
  const cubed = ga ** 3;
  const log = Math.log(ga);
  const ranges = {
    HC: [-28.2849 + 1.69267 * squared - .397485 * squared * log,
      1.98735 + cubed * (.0136772 - .00726264 * log + .000976253 * log ** 2)],
    BPD: [5.60878 + .158369 * squared - .00256379 * cubed,
      Math.exp(.101242 + cubed * (.00150557 - .000771535 * log + .0000999638 * log ** 2))],
    AC: [-81.3243 + 11.6772 * ga - .000561865 * cubed,
      -4.36302 + .121445 * squared - .0130256 * cubed + .00282143 * cubed * log],
    FL: [-39.9616 + 4.32298 * ga - .0380156 * squared,
      Math.exp(.605843 - 42.0014 / squared + .00000917972 * cubed)],
  };
  const [mean, sd] = ranges[metric];
  return { z: value => (value - mean) / sd, at: z => mean + sd * z };
}

// Snijders and Nicolaides, UOG 1994, Table 1. GA in exact weeks, biometry in mm.
function fmfBiometryModel(metric, ga) {
  const parameters = {
    AC: [1.3257977, .0552337, -.0006146, .02947, 9],
    HC: [1.3369692, .0596493, -.0007494, .01997, 1],
    FL: [-1.113244, .4263429, -.0045992, .1852, 0],
    BPD: [.9446108, .0509883, -.0006097, .02056, 5],
  };
  const [intercept, linear, quadratic, sd, shift] = parameters[metric];
  const mean = intercept + linear * ga + quadratic * ga ** 2;
  if (metric === 'FL') {
    return { z: value => (Math.sqrt(value) - mean) / sd, at: z => (mean + sd * z) ** 2 };
  }
  return { z: value => (Math.log10(value + shift) - mean) / sd, at: z => 10 ** (mean + sd * z) - shift };
}

function modeledReference(model) {
  return {
    cutoffs: Object.fromEntries(allCentiles.map(p => [p, model.at(anchors[p])])),
    z: model.z,
    interpolate: false,
  };
}

export function reference(standard, metric, weeks, days) {
  if (!validAge(weeks, days)) return { unavailable: 'Tuổi thai ngoài phạm vi tra cứu.' };
  const ga = weeks + days / 7;
  if (standard === 'hadlock') {
    if (metric !== 'EFW') return { unavailable: 'Bảng Hadlock 1991 chỉ có EFW.' };
    if (ga > 40) return { unavailable: 'Bảng EFW có mốc từ 10+0 đến 40+0.' };
    return { cutoffs: interpolateCentiles(hadlockTable, weeks, days, hadlockCentiles), interpolate: true };
  }
  if (standard === 'nichd') {
    const min = metric === 'EFW' ? 15 : 10;
    if (ga < min || ga > 40) return { unavailable: `Bảng ${metric} có mốc từ ${min}+0 đến 40+0.` };
    return { cutoffs: interpolateCentiles(nichdTables[metric], weeks, days, allCentiles), interpolate: true };
  }
  if (standard === 'fmf') {
    if (metric === 'EFW') return fmfTableReference(fmfWeightTable, weeks, days, fmfWeightCentiles, row => row.slice(1));
    if (ga < 14 || ga >= 40) return { unavailable: 'Phạm vi sinh trắc FMF là 14+0 đến 39+6.' };
    return modeledReference(fmfBiometryModel(metric, ga));
  }
  const [min, max] = metric === 'EFW' ? [22, 41] : [14, 42];
  if (ga < min || ga > max) return { unavailable: `Phạm vi ${metric} trên trang là ${min}+0 đến ${max}+0.` };
  const model = metric === 'EFW' ? igWeightModel(ga) : igBiometryModel(metric, ga);
  return modeledReference(model);
}

export function rank(ref, value) {
  const points = Object.entries(ref.cutoffs).filter(([, threshold]) => threshold !== null)
    .map(([p, threshold]) => [Number(p), threshold]);
  const lower = points[0];
  const upper = points.at(-1);
  if (value < lower[1]) return { relation: '<', p: lower[0] };
  if (value > upper[1]) return { relation: '>', p: upper[0] };

  const exact = points.filter(([, threshold]) => threshold === value);
  if (exact.length > 1) return { relation: 'range', p: exact[0][0], end: exact.at(-1)[0] };
  if (exact.length) return { relation: '=', p: exact[0][0], approximate: ref.ageInterpolated ?? false };
  if (ref.z) return { relation: '=', p: normalPercentile(ref.z(value)), approximate: false };

  const highIndex = points.findIndex(([, threshold]) => threshold > value);
  const [p0, x0] = points[highIndex - 1];
  const [p1, x1] = points[highIndex];
  const scale = ref.rankScale ?? (value => value);
  const fraction = (scale(value) - scale(x0)) / (scale(x1) - scale(x0));
  const z = anchors[p0] + (anchors[p1] - anchors[p0]) * fraction;
  return { relation: '=', p: normalPercentile(z), approximate: true };
}

export function thresholdGroup(ref, value) {
  if (value < ref.cutoffs[3]) return 'lt3';
  if (value < ref.cutoffs[10]) return 'lt10';
  if (value > ref.cutoffs[90]) return 'gt90';
  return 'mid';
}

export function appliesToMeasurement(standard, metric, method) {
  if (metric === 'BPD') {
    if (standard === 'nichd' && method !== 'outer-inner') return 'NICHD cần số đo bờ ngoài–bờ trong.';
    if (standard === 'ig' && method !== 'outer-outer') return 'INTERGROWTH-21st cần số đo bờ ngoài–bờ ngoài.';
    if (standard === 'fmf' && method !== 'outer-outer') return 'FMF cần số đo bờ ngoài–bờ ngoài.';
  }
  if (metric === 'EFW' && method === 'hadlock4' && standard !== 'hadlock') {
    return 'Mốc EFW của chuẩn này dựa trên Hadlock HC, AC và FL.';
  }
  return null;
}
