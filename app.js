(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const showGuide = text => {
    if (!text.trim()) { $('result').textContent = 'Hãy nhập nội dung trước.'; return; }
    $('result').innerHTML = '<strong>Gợi ý học tập</strong>\\n' +
      '1. Đọc đề và khoanh vùng dữ kiện, từ khóa quan trọng.\\n' +
      '2. Xác định kiến thức hoặc công thức liên quan.\\n' +
      '3. Chia bài thành các bước nhỏ và tự thực hiện từng bước.\\n' +
      '4. Kiểm tra đơn vị, điều kiện và kết quả.\\n\\n' +
      '<strong>Nội dung bạn đã nhập</strong>\\n' + escapeHTML(text.slice(0, 4000)) +
      (text.length > 4000 ? '\\n… (đã rút gọn phần hiển thị)' : '') +
      '\\n\\nĐây là khung hướng dẫn chung; ứng dụng chưa tự giải hoặc xác minh đáp án.';
  };
  $('analyze').addEventListener('click', () => showGuide($('question').value));
  $('clear').addEventListener('click', () => { $('question').value=''; $('result').innerHTML='<p class="muted">Đã xóa nội dung.</p>'; });
  $('saveNote').addEventListener('click', () => {
    const title=$('sourceTitle').value.trim(), time=$('videoTime').value.trim(), body=$('notes').value.trim();
    if (!title && !body) return alert('Nhập tên nguồn hoặc ghi chú trước.');
    const items=read('sd-notes'); items.unshift({id:Date.now(),title:title||'Ghi chú',time,body}); write('sd-notes',items);
    $('notes').value=''; renderNotes();
  });
  function renderNotes(){
    const items=read('sd-notes');
    $('notesList').innerHTML=items.map(x=>`<article class="note-card"><button data-del-note="${x.id}" aria-label="Xóa">×</button><strong>${escapeHTML(x.title)} ${x.time?'· '+escapeHTML(x.time):''}</strong><p>${escapeHTML(x.body)}</p></article>`).join('') || '<p class="muted">Chưa có ghi chú.</p>';
  }
  $('notesList').addEventListener('click',e=>{const b=e.target.closest('[data-del-note]');if(!b)return;write('sd-notes',read('sd-notes').filter(x=>x.id!==Number(b.dataset.delNote)));renderNotes();});
  $('saveFlash').addEventListener('click',()=>{
    const q=$('flashQuestion').value.trim(),a=$('flashAnswer').value.trim();
    if(!q||!a)return alert('Nhập cả câu hỏi và phần tự trả lời.');
    const items=read('sd-flash');items.unshift({id:Date.now(),q,a});write('sd-flash',items);
    $('flashQuestion').value='';$('flashAnswer').value='';renderFlash();
  });
  function renderFlash(){
    const items=read('sd-flash');
    $('flashList').innerHTML=items.map(x=>`<article class="note-card"><button data-del-flash="${x.id}" aria-label="Xóa">×</button><strong>${escapeHTML(x.q)}</strong><p>${escapeHTML(x.a)}</p></article>`).join('')||'<p class="muted">Chưa có thẻ ôn tập.</p>';
  }
  $('flashList').addEventListener('click',e=>{const b=e.target.closest('[data-del-flash]');if(!b)return;write('sd-flash',read('sd-flash').filter(x=>x.id!==Number(b.dataset.delFlash)));renderFlash();});
  $('minimize').addEventListener('click',()=>document.body.classList.toggle('compact'));
  $('close').addEventListener('click',()=>{document.querySelector('.app-shell').hidden=true;});
  renderNotes();renderFlash();
})();
