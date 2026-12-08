// DTR and personnel-file access must be acknowledged before opening SharePoint.
const DTR_PERSONNEL_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLNHS%20FILE%20BACK%20UP%2FLNHS%20HRIS%2FLNHS%20HRIS%2FLNHS%20TEACHING%20AND%20NON%2DTEACHING%20PERSONNEL&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';
const PORTAL_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/e4d59b9a9e3f10c1d1b4f7fa4b327336e1cac003/script.js';

function addDtrPrivacyStyles() {
  if (document.getElementById('dtr-privacy-styles')) return;

  const style = document.createElement('style');
  style.id = 'dtr-privacy-styles';
  style.textContent = `
    .dtr-privacy-dialog { width: min(720px, calc(100% - 32px)); max-height: min(85vh, 760px); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .dtr-privacy-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .dtr-privacy-dialog__form { display: flex; max-height: min(85vh, 760px); flex-direction: column; }
    .dtr-privacy-dialog__body { overflow-y: auto; padding: 26px 26px 8px; }
    .dtr-privacy-dialog h2 { margin: 0 0 18px; color: #082a56; font-size: 23px; }
    .dtr-privacy-dialog p, .dtr-privacy-dialog li { line-height: 1.55; }
    .dtr-privacy-dialog ul { padding-left: 22px; }
    .dtr-privacy-dialog li { margin-bottom: 10px; }
    .dtr-privacy-dialog__acknowledgment { display: flex; gap: 10px; align-items: flex-start; margin: 18px 0; font-weight: 600; line-height: 1.5; }
    .dtr-privacy-dialog__acknowledgment input { flex: 0 0 auto; margin: 4px 0 0; }
    .dtr-privacy-dialog__error { min-height: 1.4em; margin: 0 0 12px; color: #a32121; }
    .dtr-privacy-dialog__actions { display: flex; justify-content: flex-end; gap: 10px; padding: 14px 26px 22px; border-top: 1px solid #e4edf4; }
    .dtr-privacy-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .dtr-privacy-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .dtr-privacy-dialog__continue { background: #144a86; color: #fff; }
    .dtr-privacy-dialog__continue:disabled { cursor: not-allowed; opacity: .55; }
    @media (max-width: 520px) { .dtr-privacy-dialog__body { padding: 20px 20px 6px; } .dtr-privacy-dialog__actions { padding: 12px 20px 18px; } }
  `;
  document.head.append(style);
}

function ensureDtrAccessSection() {
  if (document.getElementById('attendance')) return;

  const main = document.querySelector('main');
  if (!main) return;

  
}

function initializeDtrPrivacyFlow() {
  ensureDtrAccessSection();
  const accessLinks = document.querySelectorAll('a[href="#attendance"], #attendance a[href^="https://depedph-my.sharepoint.com/"]');
  if (!accessLinks.length) return;

  addDtrPrivacyStyles();
  const dialog = createDtrPrivacyDialog();
  accessLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      dialog.querySelector('input[type="checkbox"]').checked = false;
      dialog.querySelector('.dtr-privacy-dialog__continue').disabled = true;
      dialog.querySelector('[role="alert"]').textContent = '';
      dialog.showModal();
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeDtrPrivacyFlow, { once: true });
} else {
  initializeDtrPrivacyFlow();
}

// Retain the portal's existing calendar, service dialogs, clock, and carousels.
fetch(PORTAL_SCRIPT_URL)
  .then(response => {
    if (!response.ok) throw new Error('Unable to load the existing portal features.');
    return response.text();
  })
  .then(source => new Function(source)())
  .catch(error => console.error('Existing portal features could not be initialized:', error));
