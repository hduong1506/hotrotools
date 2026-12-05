(function (global) {
  'use strict';
  const KEY_NOTES = 'sd-notes-v2';
  const KEY_FLASH = 'sd-flash-v2';

  function read(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  }
  global.StudyDeskModules = global.StudyDeskModules || {};
  global.StudyDeskModules.storage = {
    getNotes: () => read(KEY_NOTES),
    saveNotes: items => write(KEY_NOTES, items),
    getFlashcards: () => read(KEY_FLASH),
    saveFlashcards: items => write(KEY_FLASH, items)
  };
})(window);
