import { standards } from './models.mjs';
import { formatRank } from './display.mjs';
import { belowTenth } from './interpretation.mjs';

const guidelines = {
  smfm: {
    name: 'SMFM Consult #52',
    url: 'https://publications.smfm.org/publications/289-society-for-maternal-fetal-medicine-consult-series-52/',
  },
  isuog: {
    name: 'ISUOG · SGA/FGR',
    url: 'https://www.isuog.org/resource/isuog-practice-guidelines-diagnosis-and-management-of-sga-and-fgr.html',
  },
};
const panels = new WeakMap();

function growthReview({ record, rows }, standard, guideline) {
  if (!standard) return '<p>Chọn đường chuẩn đang dùng để theo dõi thai. Sau đó kiểm tra lại tuổi thai, kỹ thuật đo và công thức EFW.</p>';

  const selected = rows.filter(row => row.id === standard);
  const valid = selected.filter(row => row.result && (row.metric !== 'EFW' || record.weightMethod !== 'unknown'));
  const readings = selected.map(row => {
    if (row.metric === 'EFW' && record.weightMethod === 'unknown') return 'EFW · cần xác nhận công thức';
    return `${row.metric} · ${row.result ? formatRank(row.result) : row.omitted ?? 'chưa có bách phân vị'}`;
  });
  const resultLine = `<p class="clinical-readings">${readings.join(' · ')}</p>`;
  if (!valid.length) return resultLine + '<p>Kiểm tra công thức EFW, phạm vi tuổi thai hoặc chọn đường chuẩn phù hợp với số đo có sẵn.</p>';

  const lower = valid.some(row => belowTenth(row.group));
  const belowThird = valid.some(row => row.group === 'lt3');
  const weightBelowThird = valid.some(row => row.metric === 'EFW' && row.group === 'lt3');

  let assessment;
  if (guideline === 'smfm' && lower) {
    assessment = weightBelowThird
      ? 'EFW dưới P3, đạt ngưỡng kích thước mà SMFM dùng để xác định FGR nặng. Xác nhận tuổi thai, kỹ thuật đo và đường chuẩn.'
      : 'EFW hoặc AC dưới P10, đạt tiêu chí kích thước của SMFM. Xác nhận tuổi thai, kỹ thuật đo và đường chuẩn.';
  } else if (guideline === 'isuog' && belowThird) {
    assessment = 'EFW hoặc AC dưới P3, phù hợp một tiêu chí độc lập trong đồng thuận Delphi được ISUOG dùng cho thai không có dị tật bẩm sinh.';
  } else if (guideline === 'isuog' && lower) {
    assessment = 'EFW hoặc AC dưới P10. Theo ISUOG, đối chiếu thêm tuổi thai lúc phát hiện, Doppler và diễn tiến để áp dụng tiêu chí FGR sớm hoặc muộn.';
  } else {
    assessment = 'Các số đo có bách phân vị trên đường chuẩn đã chọn ở từ P10 trở lên. Rà soát xu hướng qua nhiều lần đo và Doppler nếu có nghi ngờ lâm sàng.';
  }

  const early = lower && record.weeks < 32
    ? ' Với số đo thấp phát hiện trước 32 tuần, rà soát hình thái và cân nhắc chuyển đánh giá y học bào thai theo chỉ định.'
    : '';
  return resultLine + `<p>${assessment}${early}</p>`
    + '<p><strong>Đánh giá tiếp</strong> Đối chiếu lần đo trước trên cùng đường chuẩn, Doppler động mạch rốn và tình trạng dòng cuối tâm trương, nước ối và bối cảnh mẹ–thai.</p>';
}

function dopplerReview({ rows }, flow, guideline) {
  const umbilical = rows.find(row => row.id === 'UA');
  const brain = rows.filter(row => row.id !== 'UA' && row.flagged);
  const readings = rows.filter(row => row.result)
    .map(row => `${row.label} ${formatRank(row.result, [5, 10, 90, 95])}`).join(' · ');
  const resultLine = `<p class="clinical-readings">${readings}</p>`;
  const methodNote = guideline === 'smfm'
    ? 'SMFM không dùng MCA-PI hoặc CPR thường quy để quyết định xử trí FGR.'
    : 'ISUOG xem CPR thấp trong bối cảnh FGR muộn. Nếu định dùng MCA-PI hoặc CPR để quyết định thời điểm sinh, xác nhận lại phép đo trong vòng 24 giờ.';
  const brainNote = brain.length ? `<p>${methodNote}</p>` : '';
  if (flow === 'reversed' || flow === 'absent') {
    const absent = flow === 'absent';
    const context = guideline === 'smfm'
      ? (absent
          ? 'Trong FGR có AEDF, SMFM khuyến nghị Doppler động mạch rốn tới 2–3 lần mỗi tuần để phát hiện diễn tiến.'
          : 'Trong FGR có REDF, SMFM khuyến nghị nhập viện và tăng cường giám sát thai.')
      : 'Đối chiếu tuổi thai, CTG, tình trạng mẹ–thai và phác đồ chuyên khoa để lập kế hoạch giám sát và thời điểm sinh.';
    return resultLine + `<p class="clinical-priority"><strong>${absent ? 'AEDF · Mất dòng cuối tâm trương' : 'REDF · Đảo ngược dòng cuối tâm trương'}</strong> Cần đánh giá sớm tại đơn vị sản khoa có năng lực theo dõi thai nguy cơ cao.</p><p>${context}</p>`;
  }

  const flowNote = flow === 'unknown'
    ? '<p><strong>Kiểm tra phổ Doppler động mạch rốn.</strong> Xác định dòng cuối tâm trương còn, mất hay đảo ngược trên phiếu siêu âm.</p>'
    : '';
  let uaNote;
  if (!umbilical.result) {
    uaNote = 'Bổ sung UA-PI nếu có chỉ định. Đối chiếu sinh trắc và diễn tiến với kết quả Doppler đã nhập.';
  } else if (umbilical.flagged) {
    uaNote = guideline === 'smfm'
      ? 'UA-PI trên P95 theo FMF. Khi FGR đã xác lập và dòng cuối tâm trương còn, SMFM gợi ý đánh giá Doppler động mạch rốn hằng tuần nếu chỉ số trở kháng tăng.'
      : 'UA-PI trên P95 theo FMF. Theo ISUOG, đối chiếu tuổi thai, EFW/AC, diễn tiến và đặc điểm dòng cuối tâm trương để lập mức theo dõi.';
  } else {
    uaNote = 'UA-PI không vượt P95 theo FMF. Đọc cùng phổ cuối tâm trương, EFW/AC, diễn tiến và bối cảnh mẹ–thai.';
  }
  return resultLine + flowNote + `<p><strong>Đánh giá tiếp</strong> ${uaNote}</p>` + brainNote;
}

function mountPanel(host, mode) {
  const element = document.createElement('details');
  element.className = 'clinical-review method';
  element.innerHTML = `
    <summary>Đánh giá chuyên môn cho bác sĩ</summary>
    <div>
      <p class="clinical-intro">Đối chiếu phiếu gốc và phác đồ của cơ sở. Thông tin bên dưới áp dụng cho lần tra cứu đang hiển thị.</p>
      <div class="clinical-controls">
        <label><span>Hướng dẫn đối chiếu</span><select data-guideline>
          <option value="smfm">SMFM Consult #52</option>
          <option value="isuog">ISUOG · SGA/FGR</option>
        </select></label>
        ${mode === 'growth'
          ? `<label><span>Đường chuẩn theo dõi</span><select data-option>
              <option value="">Chọn đường chuẩn</option>
              ${standards.map(standard => `<option value="${standard.id}">${standard.name}</option>`).join('')}
            </select></label>`
          : `<label><span>Dòng cuối tâm trương động mạch rốn</span><select data-option>
              <option value="unknown">Chưa xác nhận</option>
              <option value="present">Còn dòng cuối tâm trương</option>
              <option value="absent">Mất dòng cuối tâm trương (AEDF)</option>
              <option value="reversed">Đảo ngược dòng cuối tâm trương (REDF)</option>
            </select></label>`}
      </div>
      <div class="clinical-content" aria-live="polite"></div>
      <a class="clinical-source" target="_blank" rel="noopener noreferrer"></a>
    </div>`;
  host.after(element);
  const guideline = element.querySelector('[data-guideline]');
  const option = element.querySelector('[data-option]');
  const content = element.querySelector('.clinical-content');
  const source = element.querySelector('.clinical-source');
  let assessment;

  function render() {
    if (!assessment) return;
    const chosen = guideline.value;
    content.innerHTML = mode === 'growth'
      ? growthReview(assessment, option.value, chosen)
      : dopplerReview(assessment, option.value, chosen);
    source.textContent = guidelines[chosen].name;
    source.href = guidelines[chosen].url;
  }

  element.addEventListener('change', render);
  return next => {
    if (mode === 'doppler' && next !== assessment) option.value = 'unknown';
    assessment = next;
    element.hidden = !assessment;
    render();
  };
}

document.addEventListener('percentile-assessment', event => {
  const host = event.target;
  const { mode, assessment } = event.detail;
  let update = panels.get(host);
  if (!update && assessment) {
    update = mountPanel(host, mode);
    panels.set(host, update);
  }
  update?.(assessment);
});
