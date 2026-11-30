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

  // Show the personnel count summary on the main-page personnel service tile.
  const personnelCard = document.getElementById('personnel');
  const personnelSummary = document.querySelector('.personnel-summary');
  const personnelIcon = personnelCard?.querySelector('.icon');
  if (personnelCard && personnelSummary && personnelIcon) {
    const iconAndSummary = document.createElement('div');
    iconAndSummary.className = 'personnel-card-overview';
    personnelIcon.classList.add('personnel-icon-wrap');
    personnelIcon.innerHTML = '<span aria-hidden="true">👥</span><span class="personnel-icon-count" aria-label="18 personnel">18</span>';
    personnelSummary.classList.add('personnel-summary--card');
    iconAndSummary.append(personnelIcon, personnelSummary);
    personnelCard.insertBefore(iconAndSummary, personnelCard.querySelector('h3'));
  }

  // Hero background: always use the latest image reported by the Drive folder.
  const BACKGROUND_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx05Z5X6H4T6IkNXlSdxWebymCAdzmE-jxN7NyXzRlVnI5zOhw05SXRWNxIbxc_1GxMYg/exec';
  const backgroundHero = document.querySelector('.hero');
  let backgroundRequestPending = false;

  function refreshDriveBackground() {
    if (!backgroundHero || backgroundRequestPending || document.visibilityState === 'hidden') return;
    backgroundRequestPending = true;
    const callbackName = `__portalBackground_${Date.now()}`;
    const request = document.createElement('script');
    const timeout = window.setTimeout(() => finish(null), 15000);

    function finish(data) {
      window.clearTimeout(timeout);
      delete window[callbackName];
      request.remove();
      backgroundRequestPending = false;
      if (!data?.ok || typeof data.url !== 'string') return;

      try {
        const imageUrl = new URL(data.url);
        if (imageUrl.protocol !== 'https:' || imageUrl.hostname !== 'drive.google.com' || imageUrl.pathname !== '/thumbnail') return;
        backgroundHero.style.backgroundImage = `linear-gradient(120deg, rgba(8,42,86,.68), rgba(29,120,200,.38)), url("${imageUrl.href}")`;
        backgroundHero.style.backgroundPosition = 'center';
        backgroundHero.style.backgroundSize = 'cover';
        backgroundHero.style.backgroundRepeat = 'no-repeat';
      } catch (error) {
        console.error('Invalid Drive background image URL.', error);
      }
    }

    window[callbackName] = finish;
    request.onerror = () => finish(null);
    const endpoint = new URL(BACKGROUND_ENDPOINT);
    endpoint.searchParams.set('callback', callbackName);
    endpoint.searchParams.set('_', String(Date.now()));
    request.src = endpoint.toString();
    document.head.append(request);
  }

  refreshDriveBackground();
  window.setInterval(refreshDriveBackground, 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshDriveBackground();
  });

  // Drive image carousels in School Highlights and Recent Updates.
  const CAROUSEL_API_URL = 'https://script.google.com/macros/s/AKfycbyHypeKWfBgZLxP55sTylGMKoB29rDCNN2hMwdcTiUrS_Uqj-Mo4tOVZZebRPtE8sFe/exec';
  const CAROUSEL_REFRESH_MS = 60 * 1000;
  const carouselStyles = document.createElement('style');
  carouselStyles.textContent = `
    .site-carousel { margin: 22px 0 28px; overflow: hidden; border-radius: 12px; background: #082a56; color: #fff; box-shadow: 0 8px 24px rgba(8,42,86,.16); }
    .site-carousel__heading { margin: 0; padding: 16px 18px 0; font-size: 20px; }
    .site-carousel__image-wrap { position: relative; height: clamp(210px, 34vw, 390px); background: #144a86; }
    .site-carousel__image { display: block; width: 100%; height: 100%; object-fit: cover; }
    .site-carousel__caption { position: absolute; inset: auto 0 0; padding: 48px 20px 18px; background: linear-gradient(transparent, rgba(5,28,56,.88)); font-size: clamp(16px, 2.4vw, 22px); font-weight: 700; }
    .site-carousel__controls { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; }
    .site-carousel__buttons { display: flex; flex-wrap: wrap; gap: 8px; }
    .site-carousel button { border: 1px solid rgba(255,255,255,.35); border-radius: 6px; padding: 8px 11px; background: #144a86; color: white; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .site-carousel button:hover { background: #1d78c8; }
    .site-carousel__position { color: #d8e7f2; font-size: 13px; }
    .site-carousel__note { margin: 0; padding: 0 14px 12px; color: #d8e7f2; font-size: 12px; }
  `;
  document.head.append(carouselStyles);

  let carouselCallbackCounter = 0;

  function carouselRequest(params) {
    return new Promise((resolve, reject) => {
      const callbackName = `__carouselCallback_${Date.now()}_${++carouselCallbackCounter}`;
      const request = document.createElement('script');
      const timeout = window.setTimeout(() => {
        cleanup();
        reject(new Error('The image service timed out.'));
      }, 15000);

      function cleanup() {
        window.clearTimeout(timeout);
        delete window[callbackName];
        request.remove();
      }

      window[callbackName] = result => {
        cleanup();
        if (result?.ok) resolve(result);
        else reject(new Error(result?.error || 'The image service returned an error.'));
      };

      const query = new URLSearchParams({ ...params, callback: callbackName, refresh: String(Date.now()) });
      request.src = `${CAROUSEL_API_URL}?${query.toString()}`;
      request.onerror = () => {
        cleanup();
        reject(new Error('Could not connect to the image service.'));
      };
      document.head.append(request);
    });
  }

  async function loadCarouselSlides(folderId) {
    const response = await carouselRequest({ folder: folderId, action: 'list' });
    const files = (response.files || []).filter(file => file.id && file.name);
    return Promise.all(files.map(async file => {
      const caption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'School image';
      try {
        const image = await carouselRequest({ folder: folderId, action: 'image', id: file.id });
        return { id: file.id, image: `data:${image.mimeType};base64,${image.data}`, caption };
      } catch {
        return { id: file.id, image: `https://drive.google.com/thumbnail?id=${encodeURIComponent(file.id)}&sz=w1600`, caption };
      }
    }));
  }

  function makeCarousel({ id, title, insertBefore, folderId }) {
    if (!insertBefore || document.getElementById(id)) return;

    const carousel = document.createElement('section');
    carousel.className = 'site-carousel';
    carousel.id = id;
    carousel.setAttribute('aria-label', `${title} image carousel`);
    carousel.innerHTML = `
      <h2 class="site-carousel__heading">${title}</h2>
      <div class="site-carousel__image-wrap" aria-live="polite">
        <img class="site-carousel__image" alt="">
        <div class="site-carousel__caption"></div>
      </div>
      <div class="site-carousel__controls">
        <span class="site-carousel__position"></span>
        <div class="site-carousel__buttons">
          <button type="button" data-action="previous" aria-label="Previous image">← Previous</button>
          <button type="button" data-action="next" aria-label="Next image">Next →</button>
        </div>
      </div>
      <p class="site-carousel__note">Loading images from Google Drive…</p>
    `;
    insertBefore.parentNode.insertBefore(carousel, insertBefore);

    const image = carousel.querySelector('.site-carousel__image');
    const caption = carousel.querySelector('.site-carousel__caption');
    const position = carousel.querySelector('.site-carousel__position');
    const note = carousel.querySelector('.site-carousel__note');
    let slides = [];
    let current = 0;
    let refreshing = false;

    function render() {
      if (!slides.length) return;
      current = (current + slides.length) % slides.length;
      image.src = slides[current].image;
      image.alt = slides[current].caption;
      caption.textContent = slides[current].caption;
      position.textContent = `${current + 1} / ${slides.length}`;
    }

    async function refreshSlides() {
      if (refreshing || document.visibilityState === 'hidden') return;
      refreshing = true;
      try {
        const latestSlides = await loadCarouselSlides(folderId);
        if (latestSlides.length) {
          const currentId = slides[current]?.id;
          slides = latestSlides;
          const matchingIndex = slides.findIndex(slide => slide.id === currentId);
          current = matchingIndex >= 0 ? matchingIndex : 0;
          render();
          note.textContent = 'Images rotate automatically. Drive folder changes are checked every minute.';
        } else {
          note.textContent = 'No images found in this Drive folder.';
        }
      } catch (error) {
        console.error(`[${title}] Drive carousel error:`, error);
        note.textContent = `Could not load Drive images: ${error.message}`;
      } finally {
        refreshing = false;
      }
    }

    carousel.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'previous' || action === 'next') {
        current += action === 'next' ? 1 : -1;
        render();
      }
    });
    image.addEventListener('error', () => {
      note.textContent = 'The image could not be opened. Check the Drive file sharing settings.';
    });

    refreshSlides();
    window.setInterval(() => {
      if (!carousel.matches(':hover') && document.visibilityState === 'visible' && slides.length > 1) {
        current += 1;
        render();
      }
    }, 5000);
    window.setInterval(refreshSlides, CAROUSEL_REFRESH_MS);
  }

  makeCarousel({
    id: 'services-carousel',
    title: 'School Highlights',
    insertBefore: document.querySelector('.card-grid'),
    folderId: '1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy'
  });

  makeCarousel({
    id: 'updates-carousel',
    title: 'Recent Updates',
    insertBefore: document.querySelector('.update-list'),
    folderId: '17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y'
  });
});
