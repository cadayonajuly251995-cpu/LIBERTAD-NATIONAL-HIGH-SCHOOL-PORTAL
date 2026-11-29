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

  // Carousel images and captions are managed by the developer in this file.
  // Add approved images to the repository and update these entries to use them.
  const starterSlides = [
    { image: 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FCarousel&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb&ga=1', caption: 'A welcoming place to learn and grow' },
    { image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', caption: 'Learning together at Libertad National High School' },
    { image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', caption: 'Building a bright future through education' }
  ];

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
  `;
  document.head.append(style);

  function makeCarousel({ id, title, insertBefore }) {
    if (!insertBefore || document.getElementById(id)) return;

    const slides = starterSlides.map(slide => ({ ...slide }));
    const carousel = document.createElement('section');
    carousel.className = 'site-carousel';
    carousel.id = id;
    carousel.setAttribute('aria-label', title);
    carousel.innerHTML = `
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
      <p class="site-carousel__note">Images are managed by the site developer and rotate automatically.</p>
    `;
    insertBefore.parentNode.insertBefore(carousel, insertBefore);

    const image = carousel.querySelector('.site-carousel__image');
    const caption = carousel.querySelector('.site-carousel__caption');
    const position = carousel.querySelector('.site-carousel__position');
    let current = 0;

    function render() {
      current = (current + slides.length) % slides.length;
      image.src = slides[current].image;
      image.alt = slides[current].caption || 'School image';
      caption.textContent = slides[current].caption;
      position.textContent = `${current + 1} / ${slides.length}`;
    }

    carousel.addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.action;
      if (action === 'previous' || action === 'next') {
        current += action === 'next' ? 1 : -1;
        render();
      }
    });

    render();
    window.setInterval(() => {
      if (!carousel.matches(':hover') && document.visibilityState === 'visible' && slides.length > 1) {
        current += 1;
        render();
      }
    }, 5000);
  }

  const quickAccess = document.querySelector('.card-grid');
  makeCarousel({ id: 'quick-access-carousel', title: 'Quick access image slideshow', insertBefore: quickAccess });

  const announcements = document.querySelector('.update-list');
  makeCarousel({ id: 'announcements-carousel', title: 'Announcements image slideshow', insertBefore: announcements });
});
