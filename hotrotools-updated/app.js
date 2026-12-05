(function () {
  'use strict';
  if (window.StudyDeskModules) {
    window.StudyDeskModules.start({ mode: 'standalone' });
  } else {
    console.error('[Study Desk] Core modules did not load.');
  }
})();
