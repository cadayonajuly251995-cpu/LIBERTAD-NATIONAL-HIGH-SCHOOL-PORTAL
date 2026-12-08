const MEMORANDA_SCHOOL_ISSUANCES_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSchool%20Issuances&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';

function initializeMemorandaDropdown() {
  const dropdown = document.querySelector('.nav-dropdown');
  if (!dropdown) return;

  const toggle = dropdown.querySelector('.nav-dropdown-toggle');
  const menu = dropdown.querySelector('.nav-dropdown-menu');

  const closeMenu = () => {
    dropdown.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!dropdown.contains(event.target)) closeMenu();
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeMemorandaDropdown, { once: true });
} else {
  initializeMemorandaDropdown();
}
