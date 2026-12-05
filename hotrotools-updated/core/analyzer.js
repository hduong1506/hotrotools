(function (global) {
  'use strict';
  function makeStudyGuide(input) {
    const text = String(input || '').trim();
    if (!text) return 'Hãy nhập nội dung trước.';
    const lines = [
      'GỢI Ý HỌC TẬP',
      '1. Đọc kỹ yêu cầu và xác định từ khóa quan trọng.',
      '2. Gạch chân dữ kiện đã biết và điều cần tìm.',
      '3. Xác định kiến thức, định nghĩa hoặc công thức liên quan.',
      '4. Chia nội dung thành các bước nhỏ và tự thực hiện.',
      '5. Kiểm tra lập luận, đơn vị và kết quả.',
      '',
      'NỘI DUNG BẠN ĐÃ NHẬP',
      text.slice(0, 4000)
    ];
    if (text.length > 4000) lines.push('… (đã rút gọn phần hiển thị)');
    lines.push('', 'Đây là khung hướng dẫn chung, chưa tự giải hoặc xác minh đáp án.');
    return lines.join('\n');
  }
  global.StudyDeskModules = global.StudyDeskModules || {};
  global.StudyDeskModules.analyzer = { makeStudyGuide };
})(window);
