document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  toggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(Boolean(open)));
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Ask the Apps Script web app which image is currently newest in the Drive folder.
  const DRIVE_IMAGE_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx05Z5X6H4T6IkNXlSdxWebymCAdzmE-jxN7NyXzRlVnI5zOhw05SXRWNxIbxc_1GxMYg/exec';
  const REFRESH_INTERVAL_MS = 60 * 1000;
  const hero = document.querySelector('.hero');
  let requestPending = false;

  function refreshDriveBackground() {
    if (!hero || requestPending || document.visibilityState === 'hidden') return;
    requestPending = true;

    const callbackName = `__portalBackground_${Date.now()}`;
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => finish(new Error('Drive image lookup timed out.')), 15000);

    function finish(error, result) {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
      requestPending = false;

      if (error || !result?.ok || typeof result.url !== 'string') {
        console.error('Could not load the latest Drive background image.', error || result?.error);
        return;
      }

      let imageUrl;
      try {
        imageUrl = new URL(result.url);
      } catch {
        console.error('The Drive background endpoint returned an invalid image URL.');
        return;
      }

      // Only accept the Drive thumbnail URL returned by the configured endpoint.
      if (imageUrl.protocol !== 'https:' || imageUrl.hostname !== 'drive.google.com' || imageUrl.pathname !== '/thumbnail') {
        console.error('The Drive background endpoint returned an unexpected image host.');
        return;
      }

      hero.style.backgroundImage = `linear-gradient(120deg, rgba(8,42,86,.68), rgba(29,120,200,.38)), url("${imageUrl.href}")`;
      hero.style.backgroundPosition = 'center';
      hero.style.backgroundSize = 'cover';
      hero.style.backgroundRepeat = 'no-repeat';
    }

    window[callbackName] = result => finish(null, result);
    script.onerror = () => finish(new Error('Could not connect to the Drive image endpoint.'));
    const url = new URL(DRIVE_IMAGE_ENDPOINT);
    url.searchParams.set('callback', callbackName);
    url.searchParams.set('_', String(Date.now()));
    script.src = url.toString();
    document.head.append(script);
  }

  refreshDriveBackground();
  window.setInterval(refreshDriveBackground, REFRESH_INTERVAL_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshDriveBackground();
  });
});
