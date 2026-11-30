document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  toggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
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

  // Live Philippine date and time in the header.
  const timeElement = document.getElementById('header-time');
  const dateElement = document.getElementById('header-date');
  function updatePhilippineClock() {
    if (!timeElement || !dateElement) return;
    const now = new Date();
    timeElement.textContent = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    }).format(now);
    timeElement.dateTime = now.toISOString();
    dateElement.textContent = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila', weekday: 'short', year: 'numeric', month: 'short', day: '2-digit'
    }).format(now);
    dateElement.dateTime = now.toISOString().slice(0, 10);
  }
  updatePhilippineClock();
  window.setInterval(updatePhilippineClock, 1000);

  // IDs must match the allowlist in apps-script/Code.gs and the Google Apps
  // Script deployment. The hero uses its own Drive folder, separate from services.
  const DRIVE_CAROUSEL_API_URL = 'https://script.google.com/macros/s/AKfycbxoz2539V-f8Bw9rM8pcSkmm11ivCDp9XgAzhHOmyZEqiEJGUC21lulxvB8unWU__0dTg/exec';
  const DRIVE_FOLDERS = {
    hero: '1DtkOs-KC6B-mJgvcbTnj1Q99Gb0Vb6UQ',
    services: '1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy',
    updates: '17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y'
  };
  const folderCache = new Map();

  const style = document.createElement('style');
  style.textContent = `
    .site-carousel { margin: 22px 0 28px; overflow: hidden; border-radius: 12px; background: #eaf7f0; color: #17324d; box-shadow: 0 8px 24px rgba(8,42,86,.12); border: 1px solid #d6e9e3; }
    .site-carousel__image-wrap { position: relative; height: clamp(210px, 34vw, 390px); background: #d9f0e4; }
    .site-carousel__image { display: block; width: 100%; height: 100%; object-fit: cover; }
    .site-carousel__caption { position: absolute; inset: auto 0 0; padding: 48px 20px 18px; background: linear-gradient(transparent, rgba(5,28,56,.82)); color: #fff; font-size: clamp(16px, 2.4vw, 24px); font-weight: 800; }
    .site-carousel__controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; background: #eaf7f0; }
    .site-carousel__buttons { display: flex; flex-wrap: wrap; gap: 8px; }
    .site-carousel button { border: 1px solid rgba(8,42,86,.2); border-radius: 6px; padding: 8px 11px; background: #d9f0e4; color: #082a56; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .site-carousel button:hover { background: #c5e8d5; }
    .site-carousel__position { color: #17324d; font-size: 13px; }
    .site-carousel__note, .site-carousel__status { margin: 0; padding: 0 14px 12px; color: #526b61; background: #eaf7f0; font-size: 12px; }
    .site-carousel__status { padding-top: 12px; font-size: 13px; }
  `;
  document.head.append(style);

  function jsonp(parameters) {
    return new Promise((resolve, reject) => {
      const callbackName = `driveCarousel_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      let settled = false;
      const timeout = window.setTimeout(() => finish(new Error('Google Drive request timed out.')), 20000);

      function finish(error, result) {
        if (settled) return;
        settled = true;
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
      script.onerror = () => finish(new Error('Could not load images from Google Drive. Check that the Apps Script web app is deployed for anyone to access.'));
      script.src = url.toString();
      document.head.append(script);
    });
  }

  function driveFolderId(folderKey) {
    const folderId = DRIVE_FOLDERS[folderKey];
    if (!folderId) throw new Error(`Unknown image folder: ${folderKey}.`);
    return folderId;
  }

  function loadFolder(folderKey) {
    if (!folderCache.has(folderKey)) {
      const request = jsonp({ action: 'list', folder: driveFolderId(folderKey) }).then(response => {
        if (!response?.ok || !Array.isArray(response.files)) {
          throw new Error(response?.error || 'The image list could not be loaded.');
        }
        return response.files;
      });
      folderCache.set(folderKey, request);
    }
    return folderCache.get(folderKey);
  }

  async function loadImage(folderKey, file) {
    const response = await jsonp({ action: 'image', folder: driveFolderId(folderKey), id: file.id });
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
      <p class="site-carousel__note">Images are loaded from the school’s Google Drive folder.</p>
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
        image.onload = () => {
          if (request === renderRequest) image.hidden = false;
        };
        image.onerror = () => {
          if (request !== renderRequest) return;
          status.textContent = `Could not display ${slide.name}.`;
          status.hidden = false;
        };
        image.src = source;
        if (image.complete && image.naturalWidth > 0) image.hidden = false;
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

  // Apply the first image from the dedicated hero folder. The CSS gradient
  // remains as a fallback if Drive is unavailable or the folder is empty.
  const hero = document.querySelector('.hero');
  if (hero) {
    loadFolder('hero').then(files => {
      if (!files.length) return;
      return loadImage('hero', files[0]);
    }).then(source => {
      if (!source) return;
      hero.style.backgroundImage = `linear-gradient(120deg, rgba(8,42,86,.86), rgba(29,120,200,.58)), url("${source}")`;
      hero.style.backgroundSize = 'cover';
      hero.style.backgroundPosition = 'center';
    }).catch(error => console.warn('Hero background image could not be loaded:', error));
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
