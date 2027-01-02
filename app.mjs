import {
  standards, metrics, validAge, validMeasurement, estimateWeight, reference,
  rank, thresholdGroup, appliesToMeasurement,
} from './models.mjs';

import { number, parseDecimal, formatRank } from './display.mjs';
import { setupDoppler } from './doppler.mjs';
import { growthInterpretation, publishAssessment } from './interpretation.mjs';

const get = id => document.getElementById(id);
const form = get('calculator');
const metricButtons = [...document.querySelectorAll('[data-metric]')];
const biometricKeys = ['AC', 'HC', 'FL', 'BPD'];
const centileColumns = [3, 10, 50, 90, 97];
let currentCase = null;
let activeMetric = 'EFW';

function syncFields() {
  const scanMode = form.elements.mode.value === 'biometry';
  get('weight-fields').hidden = scanMode;
  get('biometry-fields').hidden = !scanMode;
  get('bpd-method-field').hidden = get('BPD').value.trim() === '';
}

function clearErrors() {
  get('form-error').hidden = true;
  form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
}

function fail(message, field) {
  get('form-error').textContent = message;
  get('form-error').hidden = false;
  field.setAttribute('aria-invalid', 'true');
  field.focus();
}

function readCase(demo = false) {
  clearErrors();
  const weeks = get('weeks').valueAsNumber;
  const days = get('days').valueAsNumber;
  if (!validAge(weeks, days)) {
    const weekInput = get('weeks');
    const dayInput = get('days');
    const validWeek = Number.isInteger(weeks) && weeks >= 10 && weeks <= 42;
    fail('Nhập tuổi thai từ 10+0 đến 42+0, với số ngày từ 0 đến 6.', validWeek ? dayInput : weekInput);
    return null;
  }

  const values = {};
  const biometry = form.elements.mode.value === 'biometry';
  const fields = biometry ? biometricKeys.map(key => [key, get(key)]) : [['EFW', get('weight')]];
  for (const [key, input] of fields) {
    const value = parseDecimal(input.value);
    if (value === null) continue;
    if (!validMeasurement(key, value)) {
      fail(`Kiểm tra ${key} theo ${metrics[key].unit}. Nhập số dương tối đa ${number(metrics[key].max, 0)}.`, input);
      return null;
    }
    values[key] = value;
  }
  if (biometry) {
    const weight = estimateWeight(values);
    if (weight !== null && !validMeasurement('EFW', weight)) {
      fail('Tổ hợp HC, AC và FL cho EFW vượt miền giá trị nhập. Kiểm tra lại số đo và đơn vị mm.', get('AC'));
      return null;
    }
    if (weight !== null) values.EFW = weight;
  }

  return {
    weeks, days, values, demo,
    weightMethod: biometry ? 'hadlock3' : get('weight-method').value,
    bpdMethod: get('bpd-method').value,
    calculatedWeight: biometry && values.EFW !== undefined,
  };
}

const names = { hadlock: 'Hadlock', nichd: 'NICHD', ig: 'INTERGROWTH-21st', fmf: 'FMF' };
const shortVersions = { hadlock: '1991', nichd: 'Unified 2022', ig: '2020', fmf: '2018' };

function modelRows(record, metric) {
  const value = record.values[metric];
  const method = metric === 'BPD' ? record.bpdMethod : record.weightMethod;
  return standards.map(standard => {
    const ref = reference(standard.id, metric, record.weeks, record.days);
    const methodLimit = value === undefined ? null : appliesToMeasurement(standard.id, metric, method);
    const omitted = ref.unavailable ?? methodLimit;
    const result = value === undefined || omitted ? null : rank(ref, value);
    const group = result ? thresholdGroup(ref, value) : null;
    return { ...standard, ref, result, omitted, group };
  });
}

function renderPlot(rows) {
  const chartRows = rows.map(({ id, color, result, omitted }) => {
    const bioVersions = { ig: '2014', fmf: '1994' };
    const version = activeMetric === 'EFW' ? shortVersions[id] : bioVersions[id] ?? shortVersions[id];
    const label = `<span class="chart-name">${names[id]}<small>${version}</small></span>`;
    if (!result) return `<div class="chart-row ${color}">${label}<span class="omitted">${omitted ?? 'Chưa có số đo.'}</span></div>`;
    const position = result.relation === 'range' ? (result.p + result.end) / 2 : result.p;
    return `<div class="chart-row ${color}">${label}<div class="track" aria-hidden="true">
      <span class="marker ${result.relation === '=' ? '' : 'bounded'}" style="--position:${position}%"></span>
      </div><span class="rank">${formatRank(result)}</span></div>`;
  }).join('');

  return `<figure class="fig"><figcaption>Vị trí theo bách phân vị</figcaption>${chartRows}
    <div class="axis" aria-hidden="true"><span></span><div class="axis-labels"><span style="left:10%">P10</span><span style="left:50%">P50</span><span style="left:90%">P90</span></div><span></span></div>
    </figure>`;
}

function renderTable(rows, metric) {
  const columnHeaders = centileColumns.map(p => `<th scope="col">P${p}</th>`).join('');
  const digits = metric === 'EFW' ? 0 : 1;
  const body = rows.map(({ id, color, ref }) => {
    const figures = ref.unavailable
      ? `<td colspan="5" class="missing">${ref.unavailable}</td>`
      : centileColumns.map(p => {
        const value = ref.cutoffs[p];
        return value === null ? '<td class="missing">—</td>' : `<td>${number(value, digits)}</td>`;
      }).join('');
    return `<tr class="${color}"><th scope="row">${names[id]}</th>${figures}</tr>`;
  }).join('');

  const missingHadlock = rows[0].ref.cutoffs?.[97] === null;
  const missingNote = missingHadlock ? ' Hadlock P97 thiếu mốc đáng tin cậy ở tuổi thai này.' : '';
  return `<div class="table-shell" role="region" aria-label="Bảng mốc tham chiếu" tabindex="0"><table>
    <caption>Mốc ${metric} ở tuổi thai đã nhập (${metrics[metric].unit})</caption>
    <thead><tr><th scope="col">Đường chuẩn</th>${columnHeaders}</tr></thead>
    <tbody>${body}</tbody></table></div>
    <p class="table-foot">Các mốc hiển thị đã làm tròn.${missingNote}</p>`;
}

function compareResults(rows) {
  const available = rows.filter(row => row.result);
  if (available.length === 0) return '';
  const exact = available.filter(row => row.result.relation === '=').sort((a, b) => a.result.p - b.result.p);
  const low = exact[0];
  const high = exact.at(-1);
  const comparison = exact.length >= 2
    ? `<p><strong>Chênh lệch bách phân vị${exact.length < available.length ? ' giữa các giá trị xác định' : ''}</strong> ${number(high.result.p - low.result.p)} điểm${high.result.p - low.result.p >= .05 ? ` (${names[low.id]} đến ${names[high.id]})` : ''}.</p>`
    : available.length > 1 ? '<p>Kết quả dạng giới hạn không đủ để tính chênh lệch bách phân vị.</p>' : '';

  return comparison ? `<div class="comparison-note">${comparison}</div>` : '';
}

function render() {
  const host = get('results-body');
  host.hidden = false;
  metricButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.metric === activeMetric)));
  get('case-label').hidden = !currentCase?.demo;
  get('result-summary').textContent = metrics[activeMetric].name;
  if (!currentCase) {
    host.innerHTML = '<div class="empty-state"><div><strong>Nhập tuổi thai để bắt đầu</strong>Chỉ nhập tuổi thai để xem bảng mốc. Thêm EFW hoặc số đo để tính bách phân vị.</div></div>';
    get('live-result').textContent = '';
    publishAssessment(host, 'growth', null);
    return;
  }

  const metric = activeMetric;
  const rows = modelRows(currentCase, metric);
  const value = currentCase.values[metric];
  const title = `${metric} · ${metrics[metric].name} · ${currentCase.weeks}+${currentCase.days} tuần`;
  get('result-summary').textContent = value === undefined
    ? title
    : `${title} · ${number(value)} ${metrics[metric].unit}${metric === 'EFW' && currentCase.calculatedWeight ? ' (Hadlock HC, AC, FL)' : ''}`;

  let warning = '';
  if (value !== undefined && metric === 'EFW' && currentCase.weightMethod === 'unknown') {
    warning = '<p class="callout">Chưa rõ công thức EFW. Kết quả là đối chiếu thăm dò trên cùng giá trị gram. Xác minh công thức trước khi áp dụng ngưỡng lâm sàng.</p>';
  }
  if (metric === 'BPD' && value !== undefined) {
    warning = '<p class="callout">NICHD dùng BPD bờ ngoài–bờ trong. INTERGROWTH-21st và FMF dùng bờ ngoài–bờ ngoài. Bảng mốc hiển thị cả hai quy ước. Bách phân vị chỉ hiện cho quy ước đã chọn.</p>';
  }
  const panel = value === undefined
    ? '<div class="empty-state"><div><strong>Tra cứu mốc theo tuổi thai</strong>Thêm số đo tương ứng để xem vị trí bách phân vị.</div></div>'
    : renderPlot(rows) + compareResults(rows);
  const growthRows = ['EFW', 'AC'].filter(key => currentCase.values[key] !== undefined)
    .flatMap(key => (metric === key ? rows : modelRows(currentCase, key)).map(row => ({ ...row, metric: key })));
  host.innerHTML = warning + panel + growthInterpretation(currentCase, growthRows, rows) + renderTable(rows, metric);
  const summary = rows.filter(row => row.result).map(row => `${row.name} ${formatRank(row.result)}`).join(', ');
  get('live-result').textContent = summary ? `${title}. ${summary}.` : `${title}. Bảng mốc đã cập nhật.`;
  publishAssessment(host, 'growth', growthRows.length ? { record: currentCase, rows: growthRows } : null);
}

function applyCase(record) {
  currentCase = record;
  activeMetric = Object.keys(record.values).length > 0 && record.values.EFW === undefined
    ? Object.keys(record.values)[0]
    : 'EFW';
  get('stale-message').hidden = true;
  render();
}

function showExample() {
  form.reset();
  get('weeks').value = '32';
  get('days').value = '0';
  get('weight').value = '1600';
  get('weight-method').value = 'hadlock3';
  syncFields();
  applyCase(readCase(true));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const record = readCase();
  if (record) applyCase(record);
});

function onInput() {
  syncFields();
  clearErrors();
  if (currentCase) {
    get('case-label').hidden = true;
    get('stale-message').hidden = false;
    const host = get('results-body');
    host.hidden = true;
    publishAssessment(host, 'growth', null);
    get('result-summary').textContent = 'Kết quả đang chờ cập nhật';
  }
}
form.addEventListener('input', onInput);
metricButtons.forEach(button => button.addEventListener('click', () => {
  activeMetric = button.dataset.metric;
  if (!get('stale-message').hidden) {
    metricButtons.forEach(metricButton => metricButton.setAttribute('aria-pressed', String(metricButton === button)));
    return;
  }
  render();
}));
get('load-example').addEventListener('click', showExample);
get('clear-form').addEventListener('click', () => {
  form.reset();
  clearErrors();
  syncFields();
  currentCase = null;
  activeMetric = 'EFW';
  get('stale-message').hidden = true;
  render();
  get('weeks').focus();
});

// Mở trang để trống: số mẫu chỉ hiện khi bấm “Dùng ca mẫu”, tránh nhầm với kết quả của mẹ.
syncFields();
render();

const openDoppler = setupDoppler(() => ({ weeks: get('weeks').value, days: get('days').value }));
const tools = [
  { button: get('show-growth'), workspace: get('growth-workspace') },
  { button: get('show-doppler'), workspace: get('doppler-workspace'), open: openDoppler },
];
for (const selected of tools) {
  selected.button.addEventListener('click', () => {
    for (const tool of tools) {
      tool.workspace.hidden = tool !== selected;
      tool.button.setAttribute('aria-pressed', String(tool === selected));
    }
    selected.open?.();
  });
}
