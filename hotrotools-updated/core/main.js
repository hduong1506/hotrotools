(function (global) {
  'use strict';
  function start(options) {
    const modules = global.StudyDeskModules;
    if (!modules || !modules.storage || !modules.analyzer || !modules.interface) {
      console.error('[Study Desk] Missing core module.');
      return;
    }
    const ui = modules.interface.mount(options || {});
    const root = ui.shadow;
    const $ = name => root.querySelector('[data-field="' + name + '"]');
    const notesEl = $('notes');
    const flashEl = $('flash');

    function renderNotes() {
      notesEl.replaceChildren();
      const items = modules.storage.getNotes();
      if (!items.length) { notesEl.textContent = 'Chưa có ghi chú.'; return; }
      items.forEach(item => {
        const card = document.createElement('article'); card.className = 'item';
        const del = document.createElement('button'); del.textContent = '×'; del.dataset.id = item.id;
        const title = document.createElement('strong');
        title.textContent = (item.title || 'Ghi chú') + (item.time ? ' · ' + item.time : '');
        const body = document.createElement('p'); body.textContent = item.body || '';
        card.append(del, title, body); notesEl.append(card);
      });
    }
    function renderFlash() {
      flashEl.replaceChildren();
      const items = modules.storage.getFlashcards();
      if (!items.length) { flashEl.textContent = 'Chưa có thẻ ôn tập.'; return; }
      items.forEach(item => {
        const card = document.createElement('article'); card.className = 'item';
        const del = document.createElement('button'); del.textContent = '×'; del.dataset.id = item.id;
        const q = document.createElement('strong'); q.textContent = item.q;
        const a = document.createElement('p'); a.textContent = item.a;
        card.append(del, q, a); flashEl.append(card);
      });
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) {
        const noteDelete = event.target.closest('[data-field="notes"] button');
        const flashDelete = event.target.closest('[data-field="flash"] button');
        if (noteDelete) { modules.storage.saveNotes(modules.storage.getNotes().filter(x => x.id !== Number(noteDelete.dataset.id))); renderNotes(); }
        if (flashDelete) { modules.storage.saveFlashcards(modules.storage.getFlashcards().filter(x => x.id !== Number(flashDelete.dataset.id))); renderFlash(); }
        return;
      }
      switch (button.dataset.action) {
        case 'analyze': $('result').textContent = modules.analyzer.makeStudyGuide($('question').value); break;
        case 'clear': $('question').value = ''; $('result').textContent = 'Đã xóa nội dung.'; break;
        case 'save-note': {
          const title = $('source').value.trim(), time = $('time').value.trim(), body = $('note').value.trim();
          if (!title && !body) { alert('Nhập tên nguồn hoặc ghi chú trước.'); break; }
          const items = modules.storage.getNotes(); items.unshift({ id: Date.now(), title: title || 'Ghi chú', time, body });
          modules.storage.saveNotes(items); $('note').value = ''; renderNotes(); break;
        }
        case 'save-flash': {
          const q = $('flash-q').value.trim(), a = $('flash-a').value.trim();
          if (!q || !a) { alert('Nhập cả câu hỏi và phần tự trả lời.'); break; }
          const items = modules.storage.getFlashcards(); items.unshift({ id: Date.now(), q, a });
          modules.storage.saveFlashcards(items); $('flash-q').value = ''; $('flash-a').value = ''; renderFlash(); break;
        }
        case 'minimize': ui.panel.hidden = true; ui.launcher.hidden = false; break;
        case 'close': ui.panel.hidden = true; ui.launcher.hidden = false; break;
        case 'open': ui.panel.hidden = false; ui.launcher.hidden = true; break;
      }
    });
    renderNotes(); renderFlash();
  }
  global.StudyDeskModules = global.StudyDeskModules || {};
  global.StudyDeskModules.start = start;
})(window);
