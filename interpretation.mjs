const growthSource = 'https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/growth-and-fluid/fetal-growth-restriction-fgr.html';
const dopplerSource = 'https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/patient-information-general-ultrasound-background/doppler-in-growth-restriction-iugr.html';

const growthNames = { EFW: 'Cân nặng ước tính', AC: 'Vòng bụng' };
export const belowTenth = group => group === 'lt3' || group === 'lt10';

function guide(message, next, source, emphasis = false) {
  return `
    <section class="result-guide${emphasis ? ' review' : ''}" aria-label="Hiểu kết quả này">
      <h3>Hiểu kết quả này</h3>
      <p>${message}</p>
      <p><strong>Việc tiếp theo</strong> ${next}</p>
      <a href="${source}" target="_blank" rel="noopener noreferrer">Đọc thêm từ ISUOG</a>
    </section>`;
}

export function growthInterpretation(record, assessments, currentRows) {
  if (!Object.keys(record.values).length) return '';

  const valid = assessments.filter(row => row.result && (row.metric !== 'EFW' || record.weightMethod !== 'unknown'));
  const lower = valid.filter(row => belowTenth(row.group));
  const upper = valid.filter(row => row.group === 'gt90');
  const hasDifferentThresholds = lower.some(row =>
    valid.some(other => other.metric === row.metric && !belowTenth(other.group)));
  const crosses = hasDifferentThresholds
    ? ' Các bảng có thể xếp cùng số đo ở hai phía của P10. Bác sĩ sẽ đọc theo đường chuẩn dùng trong các lần theo dõi.'
    : '';
  const uncertainWeight = record.values.EFW !== undefined && record.weightMethod === 'unknown'
    ? ' Hãy hỏi bác sĩ hoặc đối chiếu phiếu siêu âm để xác nhận công thức tính cân nặng.'
    : '';

  if (lower.length) {
    const labels = [...new Set(lower.map(row => growthNames[row.metric].toLowerCase()))].join(' hoặc ');
    return guide(
      `Có ${labels} dưới P10 theo ít nhất một bảng tham chiếu.${crosses}`,
      `Gửi phiếu siêu âm cho bác sĩ theo dõi để đối chiếu với các lần đo trước và Doppler.${uncertainWeight}`,
      growthSource, true);
  }
  if (upper.length) {
    const labels = [...new Set(upper.map(row => growthNames[row.metric].toLowerCase()))].join(' hoặc ');
    return guide(
      `Có ${labels} trên P90 theo ít nhất một bảng tham chiếu.`,
      `Trao đổi với bác sĩ theo dõi để đọc số đo cùng tuổi thai và diễn tiến tăng trưởng.${uncertainWeight}`,
      growthSource, true);
  }
  if (valid.length) {
    return guide(
      'Các giá trị cân nặng hoặc vòng bụng đã đối chiếu được nằm trong khoảng P10–P90 của các bảng có kết quả.',
      `Đọc cùng các lần siêu âm trước và tiếp tục lịch theo dõi do bác sĩ hẹn.${uncertainWeight}`,
      growthSource);
  }
  const comparable = currentRows.some(row => row.result);
  return guide(
    comparable
      ? 'Bách phân vị cho biết số đo nằm ở đâu so với các thai cùng tuổi trong bảng đang xem.'
      : 'Số đo đã nhập cần một bảng phù hợp với tuổi thai hoặc cách đo để xếp bách phân vị.',
    `Đọc phiếu siêu âm cùng bác sĩ theo dõi, nhất là khi thiếu cân nặng, vòng bụng hoặc kết quả Doppler.${uncertainWeight}`,
    growthSource);
}

export function dopplerInterpretation(rows) {
  const measured = rows.filter(row => row.result);
  if (!measured.length) return '';
  const flags = measured.filter(row => row.flagged);
  if (flags.length) {
    const labels = flags.map(row => row.label).join(', ');
    return guide(
      `${labels} nằm ngoài mốc lưu ý theo bảng Doppler FMF cho tuổi thai này.`,
      'Liên hệ với bác sĩ hoặc đơn vị đang theo dõi thai và gửi phiếu siêu âm để được hướng dẫn. Bác sĩ sẽ xem phổ Doppler, tăng trưởng của bé và các lần đo trước.',
      dopplerSource, true);
  }
  return guide(
    'Các chỉ số Doppler đã nhập chưa vượt mốc lưu ý hiển thị trên trang.',
    'Tiếp tục lịch theo dõi do bác sĩ hẹn. Bác sĩ sẽ đọc kết quả cùng số đo thai, phổ Doppler và diễn tiến các lần khám.',
    dopplerSource);
}

export function publishAssessment(host, mode, assessment) {
  host.dispatchEvent(new CustomEvent('percentile-assessment', { bubbles: true, detail: { mode, assessment } }));
}
