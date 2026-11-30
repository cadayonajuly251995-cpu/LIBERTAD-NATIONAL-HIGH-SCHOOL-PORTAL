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

  const DRIVE_API_URL = 'https://script.google.com/macros/s/AKfycbxv4VqPCJi37rNBnKBN2ngh2vNV1Y78rPREKVHVWElmBxST5Atk2V2MCQ0IAJxuEJ7O/exec';
  const DRIVE_REFRESH_MS = 60 * 1000;
  const fallbackSlides = [
    { image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', caption: 'A welcoming place to learn and grow' },
    { image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', caption: 'Building a bright future through education' }
  ];

  const style = document.createElement('style');
  style.textContent = `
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
  document.head.append(style);

  let callbackCounter = 0;

  function appsScriptRequest(params) {
    return new Promise((resolve, reject) => {
      const callbackName = `__carouselCallback_${Date.now()}_${callbackCounter += 1}`;
      const script = document.createElement('script');
      const timeout = window.setTimeout(() => {
        cleanup();
        reject(new Error('The image service timed out.'));
      }, 15000);

      function cleanup() {
        window.clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
      }

      window[callbackName] = result => {
        cleanup();
        if (result?.ok) resolve(result);
        else reject(new Error(result?.error || 'The image service returned an error.'));
      };

      const query = new URLSearchParams({ ...params, callback: callbackName });
      script.src = `${DRIVE_API_URL}?${query.toString()}`;
      script.onerror = () => {
        cleanup();
        reject(new Error('Could not connect to the image service.'));
      };
      document.body.append(script);
    });
  }

  async function loadDriveSlides(folderKey) {
    // The unique refresh value prevents an intermediary from reusing an old folder listing or image response.
    const refresh = Date.now();
    const list = await appsScriptRequest({ folder: folderKey, action: 'list', refresh });
    const files = (list.files || []).filter(file => file.id && file.name);

    return Promise.all(files.map(async file => {
      const image = await appsScriptRequest({ folder: folderKey, action: 'image', id: file.id, refresh });
      const caption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      return {
        id: file.id,
        image: `data:${image.mimeType};base64,${image.data}`,
        caption: caption || 'School image'
      };
    }));
  }

  function makeCarousel({ id, title, insertBefore, folderKey }) {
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
      <p class="site-carousel__note">Images rotate automatically. Drive folder changes are checked every minute.</p>
    `;
    insertBefore.parentNode.insertBefore(carousel, insertBefore);

    const image = carousel.querySelector('.site-carousel__image');
    const caption = carousel.querySelector('.site-carousel__caption');
    const position = carousel.querySelector('.site-carousel__position');
    let slides = fallbackSlides.map(slide => ({ ...slide }));
    let current = 0;
    let refreshInProgress = false;

    function render() {
      if (!slides.length) return;
      current = (current + slides.length) % slides.length;
      image.src = slides[current].image;
      image.alt = slides[current].caption || 'School image';
      caption.textContent = slides[current].caption;
      position.textContent = `${current + 1} / ${slides.length}`;
    }

    async function refreshSlides() {
      if (refreshInProgress || document.visibilityState === 'hidden') return;
      refreshInProgress = true;
      try {
        const driveSlides = await loadDriveSlides(folderKey);
        if (driveSlides.length) {
          const currentId = slides[current]?.id;
          slides = driveSlides;
          const sameSlide = slides.findIndex(slide => slide.id === currentId);
          current = sameSlide >= 0 ? sameSlide : Math.min(current, slides.length - 1);
          render();
        }
      } catch {
        // Keep the last successfully loaded images, or the fallback images, when Drive is unavailable.
      } finally {
        refreshInProgress = false;
      }
    }

    carousel.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'previous' || action === 'next') {
        current += action === 'next' ? 1 : -1;
        render();
      }
    });

    render();
    refreshSlides();

    const slideInterval = window.setInterval(() => {
      if (!carousel.matches(':hover') && document.visibilityState === 'visible' && slides.length > 1) {
        current += 1;
        render();
      }
    }, 5000);
    const refreshInterval = window.setInterval(refreshSlides, DRIVE_REFRESH_MS);

    window.addEventListener('beforeunload', () => {
      window.clearInterval(slideInterval);
      window.clearInterval(refreshInterval);
    }, { once: true });
  }

  const services = document.querySelector('.card-grid');
  makeCarousel({
    id: 'services-carousel',
    title: 'School Services',
    insertBefore: services,
    folderKey: '1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy'
  });

  const updates = document.querySelector('.update-list');
  makeCarousel({
    id: 'updates-carousel',
    title: 'Recent Updates',
    insertBefore: updates,
    folderKey: '17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y'
  });
});
