document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Set this to the deployed Google Apps Script web app URL (ending in /exec).
  // The endpoint is a proxy that runs as the developer and reads the private Drive folders.
  const DRIVE_CAROUSEL_API_URL = 'https://script.google.com/macros/s/AKfycbzZUcUuwyRKGbjr5WnZSvBWE4I3nFkGX5FPxbymIqr7yrRV5Pvi4_OPmKJiDBrti5VN/exec';

  const style = document.createElement('style');
  style.textContent = `
    .site-carousel { margin: 22px 0 28px; overflow: hidden; border-radius: 12px; background: #082a56; color: #fff; box-shadow: 0 8px 24px rgba(8,42,86,.16); }
    .site-carousel__image-wrap { position: relative; height: clamp(210px, 34vw, 390px); background: #144a86; }
    .site-carousel__image { display: block; width: 100%; height: 100%; object-fit: cover; }
    .site-carousel__caption { position: absolute; inset: auto 0 0; padding: 48px 20px 18px; background: linear-gradient(transparent, rgba(5,28,56,.88)); font-size: clamp(16px, 2.4vw, 22px); font-weight: 700; }
    .site-carousel__controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; }
    .site-carousel__buttons { display: flex; flex-wrap: wrap; gap: 8px; }
    .site-carousel button { border: 1px solid rgba(255,255,255,.35); border-radius: 6px; padding: 8px 11px; background: #144a86; color: white; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .site-carousel button:hover { background: #1d78c8; }
    .site-carousel__position { color: #d8e7f2; font-size: 13px; }
    .site-carousel__note { margin: 0; padding: 0 14px 12px; color: #d8e7f2; font-size: 12px; }
    .site-carousel__status { margin: 0; padding: 12px 14px; color: #d8e7f2; font-size: 13px; }
  `;
  document.head.append(style);

  function jsonp(parameters) {
    return new Promise((resolve, reject) => {
      const callbackName = `driveCarousel_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      const timeout = window.setTimeout(() => finish(new Error('Google Drive request timed out.')), 20000);

      function finish(error, result) {
        window.clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
        if (error) reject(error);
        else resolve(result);
      }

      window[callbackName] = result => finish(null, result);
      const url = new URL(DRIVE_CAROUSEL_API_URL);
      Object.entries({ ...parameters, callback: callbackName }).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });
      script.onerror = () => finish(new Error('Could not load images from the Google Drive service.'));
      script.src = url.toString();
      document.head.append(script);
    });
  }

  async function loadFolder(folder) {
    if (!DRIVE_CAROUSEL_API_URL.startsWith('https://script.google.com/')) {
      throw new Error('The Google Drive image service has not been configured yet.');
    }
    const response = await jsonp({ action: 'list', folder });
    if (!response?.ok || !Array.isArray(response.files)) {
      throw new Error(response?.error || 'The image list could not be loaded.');
    }
    return response.files;
  }

  async function loadImage(folder, file) {
    const response = await jsonp({ action: 'image', folder, id: file.id });
    if (!response?.ok || !response.data || !response.mimeType) {
      throw new Error(response?.error || `Could not load ${file.name}.`);
    }
    return `data:${response.mimeType};base64,${response.data}`;
  }

  function makeCarousel({ id, title, folder, insertBefore }) {
    if (!insertBefore || document.getElementById(id)) return;

    const carousel = document.createElement('section');
    carousel.className = 'site-carousel';
    carousel.id = id;
    carousel.setAttribute('aria-label', title);
    carousel.innerHTML = `
      <div class="site-carousel__image-wrap" aria-live="polite">
        <img class="site-carousel__image" alt="" hidden>
        <div class="site-carousel__caption"></div>
      </div>
      <p class="site-carousel__status" role="status">Loading images…</p>
      <div class="site-carousel__controls" hidden>
        <span class="site-carousel__position"></span>
        <div class="site-carousel__buttons">
          <button type="button" data-action="previous" aria-label="Previous image">← Previous</button>
          <button type="button" data-action="next" aria-label="Next image">Next →</button>
        </div>
      </div>
      <p class="site-carousel__note">Images are loaded from the developer’s Google Drive folder.</p>
    `;
    insertBefore.parentNode.insertBefore(carousel, insertBefore);

    const image = carousel.querySelector('.site-carousel__image');
    const caption = carousel.querySelector('.site-carousel__caption');
    const position = carousel.querySelector('.site-carousel__position');
    const status = carousel.querySelector('.site-carousel__status');
    const controls = carousel.querySelector('.site-carousel__controls');
    let slides = [];
    let current = 0;
    let renderRequest = 0;
    const imageCache = new Map();

    async function render() {
      if (!slides.length) return;
      current = (current + slides.length) % slides.length;
      const slide = slides[current];
      const request = ++renderRequest;
      caption.textContent = slide.name;
      position.textContent = `${current + 1} / ${slides.length}`;
      status.hidden = true;
      image.hidden = true;
      image.alt = slide.name;

      try {
        let source = imageCache.get(slide.id);
        if (!source) {
          source = await loadImage(folder, slide);
          imageCache.set(slide.id, source);
        }
        if (request !== renderRequest) return;
        image.src = source;
        image.hidden = false;
      } catch (error) {
        if (request !== renderRequest) return;
        status.textContent = error.message;
        status.hidden = false;
      }
    }

    carousel.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'previous' || action === 'next') {
        current += action === 'next' ? 1 : -1;
        render();
      }
    });

    loadFolder(folder).then(files => {
      slides = files;
      if (!slides.length) {
        status.textContent = 'No image files were found in this Drive folder.';
        return;
      }
      controls.hidden = false;
      render();
      window.setInterval(() => {
        if (!carousel.matches(':hover') && document.visibilityState === 'visible' && slides.length > 1) {
          current += 1;
          render();
        }
      }, 5000);
    }).catch(error => {
      status.textContent = error.message;
      status.hidden = false;
    });
  }

  makeCarousel({
    id: 'quick-access-carousel',
    title: 'School Services image slideshow',
    folder: 'services',
    insertBefore: document.querySelector('.card-grid')
  });

  makeCarousel({
    id: 'announcements-carousel',
    title: 'Recent Updates image slideshow',
    folder: 'updates',
    insertBefore: document.querySelector('.update-list')
  });
});
