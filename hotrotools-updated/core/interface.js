(function (global) {
  'use strict';
  const template = `
    <style>
      :host{all:initial;color-scheme:dark;font-family:Georgia,serif}
      *{box-sizing:border-box}
      .shell{color:#fff6df;background:#100e0b;border:1px solid #9d7428;border-radius:18px;overflow:hidden;box-shadow:0 18px 70px #000b,0 0 30px #e9a91d22;font:14px/1.5 Georgia,serif}
      .hero{padding:17px 19px 19px;background:linear-gradient(125deg,#3b2608,#17130d 58%,#4c330e);border-bottom:1px solid #9b7428}
      .top,.row,.toolbar,.section-title{display:flex;align-items:center;gap:10px}
      .top,.toolbar{justify-content:space-between}
      .brand{width:38px;height:38px;border:1px solid #ffe48a;border-radius:50%;display:grid;place-items:center;color:#ffe48a;font-weight:bold}
      h1{font:900 32px/1 Arial,sans-serif;letter-spacing:-1px;margin:12px 0 5px;color:#fff1c4}
      h1 span{color:#f5bd37}.eyebrow{font:10px Arial,sans-serif;letter-spacing:2px;color:#ffe48a;margin:12px 0 0}
      .sub,p{color:#c5b99d;margin:0;font-size:12px}
      .panel{margin:10px;padding:13px;border:1px solid #9b7428;border-radius:14px;background:linear-gradient(145deg,#282116,#17130d)}
      h2{font-size:15px;margin:0 0 2px;color:#fff4d6}
      .section-title{margin-bottom:10px}.grow{flex:1}
      .ico{width:38px;height:38px;flex:0 0 38px;border:1px solid #f5bd37;border-radius:11px;display:grid;place-items:center;color:#ffe48a;font:20px Arial}
      label{display:block;color:#ffe48a;font-size:12px;margin:10px 0 5px}
      textarea,input{width:100%;border:1px solid #75571f;border-radius:10px;background:#0e0d0b;color:#fff6df;padding:10px;font:13px/1.5 Arial,sans-serif}
      textarea{resize:vertical}button{cursor:pointer;border:1px solid #9b7428;border-radius:10px;padding:9px 12px;font-weight:bold;background:#18140d;color:#ffe48a}
      button.primary{background:linear-gradient(135deg,#fff0a2,#f8b51f);color:#241700;border-color:#ffe18a}
      .toolbar{justify-content:flex-end;margin-top:9px}.result{white-space:pre-wrap;margin-top:10px;padding:11px;border:1px solid #60491f;border-radius:10px;background:#0e0d0b;color:#fff6df;min-height:48px;font:12px/1.6 Arial}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
      .items{display:grid;gap:7px;margin-top:9px}.item{padding:9px;border:1px solid #5d471e;border-radius:9px;background:#100e0b;white-space:pre-wrap;overflow-wrap:anywhere}
      .item strong{color:#ffe48a}.item button{float:right;padding:2px 7px}
      .footer{display:flex;justify-content:space-between;gap:8px;padding:3px 14px 13px;color:#8e8062;font:10px Arial}
      .status{font:9px Arial;color:#b9ffc0;border:1px solid #37c76b;border-radius:20px;padding:4px 7px}
      .launcher{position:fixed;right:18px;bottom:18px;z-index:2147483000;border-radius:50%;width:52px;height:52px;background:#f5bd37;color:#241700;font:bold 20px Arial;box-shadow:0 5px 25px #0009}
      .host-panel{position:fixed;right:16px;bottom:80px;width:min(440px,calc(100vw - 24px));max-height:88vh;overflow:auto;z-index:2147483000}
      .standalone{max-width:760px;margin:18px auto}
      @media(max-width:560px){.host-panel{right:8px;bottom:70px;width:calc(100vw - 16px)}.grid{grid-template-columns:1fr}.standalone{margin:7px}}
    </style>
    <div class="host-panel">
      <main class="shell">
        <header class="hero">
          <div class="top"><div class="brand">SD</div><div><button data-action="minimize" aria-label="Thu gọn">−</button> <button data-action="close" aria-label="Đóng">×</button></div></div>
          <p class="eyebrow">STUDY • ORGANIZE • IMPROVE</p>
          <h1>STUDY <span>DESK</span></h1>
          <p class="sub">Không làm thay — giúp bạn hiểu và tự giải.</p>
        </header>
        <section class="panel">
          <div class="row"><div class="ico">✦</div><div class="grow"><h2>Chế độ học tập</h2><p>Gợi ý từng bước, không tự chọn hay nộp đáp án.</p></div><span class="status">ĐANG BẬT</span></div>
        </section>
        <section class="panel">
          <div class="section-title"><div class="ico">⌕</div><div><h2>Phân tích nội dung</h2><p>Dán câu hỏi hoặc nội dung phiếu học tập.</p></div></div>
          <label>Nội dung cần học</label>
          <textarea data-field="question" rows="4" placeholder="Nhập đề bài, câu hỏi, đoạn văn hoặc nội dung ghi chú..."></textarea>
          <div class="toolbar"><button data-action="clear">Xóa nội dung</button><button class="primary" data-action="analyze">Tạo hướng dẫn học</button></div>
          <div class="result" data-field="result">Hướng dẫn sẽ xuất hiện tại đây.</div>
        </section>
        <section class="panel">
          <div class="section-title"><div class="ico">▤</div><div><h2>Ghi chú video & phiếu</h2><p>Lưu ý chính, mốc thời gian và câu hỏi cần xem lại.</p></div></div>
          <div class="grid"><div><label>Tên nguồn</label><input data-field="source" placeholder="Ví dụ: Bài 3 — Hàm số"></div><div><label>Mốc thời gian</label><input data-field="time" placeholder="Ví dụ: 02:35"></div></div>
          <label>Ghi chú</label><textarea data-field="note" rows="3" placeholder="Ghi lại kiến thức, công thức, phần chưa hiểu..."></textarea>
          <div class="toolbar"><button class="primary" data-action="save-note">Lưu ghi chú</button></div>
          <div class="items" data-field="notes"></div>
        </section>
        <section class="panel">
          <div class="section-title"><div class="ico">✓</div><div><h2>Tự kiểm tra</h2><p>Tự nhập câu hỏi và câu trả lời để ôn tập.</p></div></div>
          <label>Câu hỏi</label><input data-field="flash-q" placeholder="Nhập câu hỏi ôn tập">
          <label>Đáp án / lời giải của bạn</label><textarea data-field="flash-a" rows="2" placeholder="Tự trả lời trước khi xem lại..."></textarea>
          <div class="toolbar"><button class="primary" data-action="save-flash">Lưu thẻ ôn tập</button></div>
          <div class="items" data-field="flash"></div>
        </section>
        <div class="footer"><span>STUDY DESK</span><span>Dữ liệu lưu trên trình duyệt này.</span></div>
      </main>
    </div>
    <button class="launcher" data-action="open" title="Mở Study Desk">SD</button>
  `;
  function mount(options) {
    const mode = options && options.mode || 'overlay';
    let host;
    if (mode === 'standalone') {
      host = document.getElementById('study-desk-root') || document.body;
    } else {
      host = document.getElementById('study-desk-host');
      if (host) host.remove();
      host = document.createElement('div');
      host.id = 'study-desk-host';
      document.documentElement.appendChild(host);
    }
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = template;
    const panel = shadow.querySelector('.host-panel');
    const launcher = shadow.querySelector('.launcher');
    if (mode === 'standalone') {
      panel.classList.add('standalone');
      launcher.hidden = true;
    } else {
      launcher.hidden = true;
    }
    return { host, shadow, panel, launcher, mode };
  }
  global.StudyDeskModules = global.StudyDeskModules || {};
  global.StudyDeskModules.interface = { mount };
})(window);
