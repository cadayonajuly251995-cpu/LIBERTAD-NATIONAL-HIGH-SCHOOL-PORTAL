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

 const section = document.createElement('section');
  section.id = 'attendance';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'dtr-access-title');
  section.innerHTML = `
    <div class="container">
      <div class="section-heading">
        <div><p class="eyebrow blue">Attendance Management</p><h2 id="dtr-access-title">DTR and 201 Documents</h2></div>
      </div>
      <p>Access your Daily Time Record and authorized personnel records through the secure personnel file repository.</p>
      <a class="button primary" href="${DTR_PERSONNEL_URL}">Open DTR and 201 Documents →</a>
    </div>
  `;
  main.append(section);
}
}

function createDtrPrivacyDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'dtr-privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'dtr-privacy-title');
  dialog.innerHTML = `
    <form class="dtr-privacy-dialog__form" novalidate>
      <div class="dtr-privacy-dialog__body">
        <h2 id="dtr-privacy-title">DATA PRIVACY NOTICE</h2>
        <p>Pursuant to the Data Privacy Act of 2012 (Republic Act No. 10173), relevant issuances of the National Privacy Commission (NPC), and applicable DepEd policies, the Daily Time Records (DTRs), Personnel 201 Files, and other personnel records made available through this platform contain personal information and are provided solely for official, legitimate, and authorized purposes.</p>
        <p>By accessing, viewing, downloading, or using these documents, you acknowledge and agree to the following:</p>
        <ul>
          <li>Access is restricted to the concerned employee and authorized personnel only.</li>
          <li>The information contained in these records shall be used exclusively for official DepEd transactions and lawful purposes.</li>
          <li>Unauthorized disclosure, sharing, reproduction, distribution, alteration, or use of any personal data contained in these documents is strictly prohibited.</li>
          <li>Users are responsible for safeguarding downloaded copies and ensuring that personal information is protected from unauthorized access.</li>
          <li>Any violation of data privacy laws, policies, and regulations may result in administrative, civil, and/or criminal liability under applicable laws.</li>
        </ul>
        <p><strong>Reminder:</strong> Download and access only your own records unless duly authorized. If you are not the intended recipient or authorized user, please discontinue access and notify the system administrator immediately.</p>
        <p>By proceeding, you confirm that you understand and agree to comply with the requirements of the Data Privacy Act of 2012 and DepEd data privacy policies.</p>
        <label class="dtr-privacy-dialog__acknowledgment">
          <input type="checkbox" required>
          <span>I have read and agree to the Data Privacy Notice and consent to the processing of my personal data in connection with accessing and downloading my DTR, 201 File, and other authorized personnel records.</span>
        </label>
        <p class="dtr-privacy-dialog__error" role="alert" aria-live="polite"></p>
      </div>
      <div class="dtr-privacy-dialog__actions">
        <button class="dtr-privacy-dialog__cancel" type="button">Cancel</button>
        <button class="dtr-privacy-dialog__continue" type="submit" disabled>Agree and continue</button>
      </div>
    </form>
  `;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const checkbox = dialog.querySelector('input[type="checkbox"]');
  const continueButton = dialog.querySelector('.dtr-privacy-dialog__continue');
  const error = dialog.querySelector('[role="alert"]');

  checkbox.addEventListener('change', () => {
    continueButton.disabled = !checkbox.checked;
    error.textContent = '';
  });
  dialog.querySelector('.dtr-privacy-dialog__cancel').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!checkbox.checked) {
      error.textContent = 'Please read and agree to the Data Privacy Notice before continuing.';
      checkbox.focus();
      return;
    }

    dialog.close();
    window.alert('Download your DTR form and submit the hard copy with the required attachments to the AO II on or before the stated deadline.');
    window.location.assign(DTR_PERSONNEL_URL);
  });

  return dialog; 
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
