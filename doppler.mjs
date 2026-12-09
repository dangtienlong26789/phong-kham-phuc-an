import { dopplerReference, rank, validAge } from './models.mjs';
import { number, parseDecimal, formatRank } from './display.mjs';
import { dopplerInterpretation, publishAssessment } from './interpretation.mjs';

const indicators = [
  { id: 'UA', label: 'UA-PI', name: 'Động mạch rốn', color: 'cyan', limit: 95, direction: '>' },
  { id: 'MCA', label: 'MCA-PI', name: 'Động mạch não giữa', color: 'purple', limit: 5, direction: '<' },
  { id: 'CPR', label: 'CPR', name: 'Tỷ số não/rốn', color: 'mint', limit: 5, direction: '<' },
];
const shownCentiles = [5, 10, 50, 90, 95];

const get = id => document.getElementById(id);
const input = key => get('doppler-' + key);
const validIndex = value => Number.isFinite(value) && value > 0;
const formatIndex = value => number(value, 3);
const formatDopplerRank = result => formatRank(result, shownCentiles);

function assess(indicator, ref, value) {
  if (value === null) return { ...indicator, ref, value, result: null, flagged: false };
  const result = rank(ref, value);
  const cutoff = ref.cutoffs[indicator.limit];
  const flagged = indicator.direction === '<' ? value < cutoff : value > cutoff;
  return { ...indicator, ref, value, result, flagged };
}

function renderPlot(rows) {
  const items = rows.map(({ label, name, color, value, result, flagged }) => {
    const rowLabel = `<span class="chart-name">${label}<small>${name}</small></span>`;
    if (!result) return `<div class="chart-row ${color}">${rowLabel}<span class="omitted">Chưa có số đo.</span></div>`;
    const bounded = result.relation !== '=';
    return `<div class="chart-row ${color}">${rowLabel}<div class="track" aria-hidden="true">
      <span class="marker ${bounded ? 'bounded' : ''}" style="--position:${result.p}%"></span>
      </div><div class="doppler-rank"><span class="rank ${flagged ? 'rank-flag' : ''}">${formatDopplerRank(result)}</span>
      <small>${formatIndex(value)}</small></div></div>`;
  }).join('');

  return `<figure class="fig doppler-chart"><figcaption>Vị trí theo bách phân vị FMF</figcaption>${items}
    <div class="axis" aria-hidden="true"><span></span><div class="axis-labels">
      <span style="left:5%">P5</span><span style="left:50%">P50</span><span style="left:95%">P95</span>
    </div><span></span></div></figure>`;
}

function renderTable(rows) {
  const columns = shownCentiles.map(p => `<th scope="col">P${p}</th>`).join('');
  const items = rows.map(({ label, color, ref, limit }) => {
    const cells = shownCentiles.map(p =>
      `<td${p === limit ? ' class="doppler-limit"' : ''}>${formatIndex(ref.cutoffs[p])}</td>`).join('');
    return `<tr class="${color}"><th scope="row">${label}</th>${cells}</tr>`;
  }).join('');

  return `<div class="table-shell doppler-table" role="region" aria-label="Bảng mốc Doppler FMF" tabindex="0"><table>
    <caption>Mốc Doppler theo tuổi thai (không đơn vị)</caption>
    <thead><tr><th scope="col">Chỉ số</th>${columns}</tr></thead>
    <tbody>${items}</tbody>
    </table></div><p class="table-foot">Mốc hiển thị đã làm tròn. Ô tô màu là ngưỡng thường lưu ý khi đánh giá tăng trưởng thai.</p>`;
}

export function setupDoppler(getGrowthAge) {
  const form = get('doppler-form');
  const results = get('doppler-results');
  const summary = get('doppler-summary');
  const stale = get('doppler-stale');
  const caseLabel = get('doppler-case-label');
  const live = get('doppler-live');
  const error = get('doppler-error');
  let hasResult = false;
  let opened = false;

  function clearErrors() {
    error.hidden = true;
    form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
  }

  function fail(message, field) {
    error.textContent = message;
    error.hidden = false;
    field.setAttribute('aria-invalid', 'true');
    field.focus();
  }

  function automaticRatio() {
    const ua = parseDecimal(input('UA').value);
    const mca = parseDecimal(input('MCA').value);
    if (!validIndex(ua) || !validIndex(mca)) return null;
    return mca / ua;
  }

  function syncRatio() {
    const cpr = automaticRatio();
    get('manual-cpr').hidden = cpr !== null;
    get('automatic-cpr').hidden = cpr === null;
    get('calculated-cpr').value = validIndex(cpr) ? formatIndex(cpr) : '';
  }

  function emptyResults(message) {
    results.hidden = false;
    stale.hidden = true;
    caseLabel.hidden = true;
    summary.textContent = 'Ciobanu và cộng sự · 2019';
    results.innerHTML = `<div class="empty-state"><div><strong>Tra cứu theo tuổi thai</strong>${message}</div></div>`;
    live.textContent = '';
    hasResult = false;
    publishAssessment(results, 'doppler', null);
  }

  function calculate(demo = false) {
    clearErrors();
    const weekField = input('weeks');
    const dayField = input('days');
    const weeks = weekField.valueAsNumber;
    const days = dayField.valueAsNumber;
    if (!validAge(weeks, days)) {
      const validWeek = Number.isInteger(weeks) && weeks >= 10 && weeks <= 42;
      fail('Nhập tuần tuổi thai và số ngày từ 0 đến 6.', validWeek ? dayField : weekField);
      results.hidden = true;
      publishAssessment(results, 'doppler', null);
      return;
    }

    const uaRef = dopplerReference('UA', weeks, days);
    hasResult = true;
    stale.hidden = true;
    results.hidden = false;
    caseLabel.hidden = !demo;
    summary.textContent = `${weeks}+${days} tuần · Ciobanu và cộng sự, 2019`;
    if (uaRef.unavailable) {
      results.innerHTML = `<p class="callout">${uaRef.unavailable}</p>`;
      live.textContent = uaRef.unavailable;
      publishAssessment(results, 'doppler', null);
      return;
    }

    const cpr = automaticRatio();
    const values = {
      UA: parseDecimal(input('UA').value),
      MCA: parseDecimal(input('MCA').value),
      CPR: cpr ?? parseDecimal(input('CPR').value),
    };
    for (const { id, label } of indicators) {
      const value = values[id];
      if (value !== null && !validIndex(value)) {
        fail(`Kiểm tra ${label}. Nhập số dương, dùng dấu phẩy hoặc dấu chấm cho phần thập phân.`,
          id === 'CPR' && cpr !== null ? input('UA') : input(id));
        results.hidden = true;
        publishAssessment(results, 'doppler', null);
        return;
      }
    }

    const rows = indicators.map(indicator =>
      assess(indicator, dopplerReference(indicator.id, weeks, days), values[indicator.id]));
    const plot = rows.some(row => row.result) ? renderPlot(rows) : '';
    results.innerHTML = plot + dopplerInterpretation(rows) + renderTable(rows);
    const spoken = rows.filter(row => row.result).map(row => `${row.label} ${formatDopplerRank(row.result)}`);
    live.textContent = spoken.length ? spoken.join(', ') : 'Bảng mốc Doppler đã cập nhật.';
    publishAssessment(results, 'doppler', spoken.length ? { weeks, days, rows } : null);
  }

  function useGrowthAge() {
    const age = getGrowthAge();
    input('weeks').value = age.weeks;
    input('days').value = age.days;
    clearErrors();
    if (age.weeks) calculate();
    else emptyResults('Nhập tuổi thai để xem bảng mốc. Thêm UA-PI, MCA-PI hoặc CPR để tra bách phân vị.');
  }

  form.addEventListener('input', () => {
    clearErrors();
    syncRatio();
    if (hasResult) {
      results.hidden = true;
      publishAssessment(results, 'doppler', null);
      stale.hidden = false;
      caseLabel.hidden = true;
      summary.textContent = 'Kết quả đang chờ cập nhật';
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
  });
  get('copy-age').addEventListener('click', useGrowthAge);
  get('doppler-example').addEventListener('click', () => {
    form.reset();
    input('weeks').value = '32';
    input('days').value = '3';
    input('UA').value = '1,25';
    input('MCA').value = '1,50';
    syncRatio();
    calculate(true);
  });
  get('doppler-clear').addEventListener('click', () => {
    form.reset();
    clearErrors();
    syncRatio();
    emptyResults('Nhập tuổi thai để xem bảng mốc. Thêm UA-PI, MCA-PI hoặc CPR để tra bách phân vị.');
    input('weeks').focus();
  });

  return () => {
    if (opened) return;
    opened = true;
    useGrowthAge();
  };
}
