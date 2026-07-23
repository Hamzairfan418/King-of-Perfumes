/* King of Perfumes Australia — Coming Soon
   Minimal, purposeful JS only:
   1. Accurate viewport height on mobile (address-bar show/hide breaks 100vh)
   2. Pause ambient animation while the tab is hidden (battery/perf courtesy)
   All entrance and ambient motion itself lives in CSS. */

(function () {
  'use strict';

  const docEl = document.documentElement;
  const stage = document.querySelector('.stage');

  function setViewportHeight() {
    docEl.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
  }

  let resizeTimer;
  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setViewportHeight, 120);
  }

  setViewportHeight();
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', setViewportHeight);

  if (stage) {
    document.addEventListener('visibilitychange', () => {
      stage.classList.toggle('is-paused', document.hidden);
    });
  }
})();
