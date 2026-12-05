// ==UserScript==
// @name         Study Desk - OLM Learning Helper
// @namespace    hotrotools.study-desk
// @version      1.0.0
// @description  Bảng ghi chú và hướng dẫn học tập trên OLM
// @match        https://olm.vn/*
// @run-at       document-idle
// @grant        none
// @require      https://hduong1506.github.io/hotrotools/core/storage.js
// @require      https://hduong1506.github.io/hotrotools/core/analyzer.js
// @require      https://hduong1506.github.io/hotrotools/core/interface.js
// @require      https://hduong1506.github.io/hotrotools/core/main.js
// ==/UserScript==

(function () {
  'use strict';
  if (window.StudyDeskModules && typeof window.StudyDeskModules.start === 'function') {
    window.StudyDeskModules.start({ mode: 'overlay' });
  } else {
    console.error('[Study Desk] Không tải được module. Kiểm tra URL GitHub Pages.');
  }
})();
