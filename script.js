// Add the password gate and privacy notice for DTR and File 201 documents.
// Load the portal's existing calendar, service dialogs, clock, and carousels.
const PORTAL_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/e4d59b9a9e3f10c1d1b4f7fa4b327336e1cac003/script.js';
const INVENTORY_PASSWORD = '@LibertadNHS2026SI';
const DTR_PASSWORD = '@LibertadNHS2026';
const INVENTORY_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSchool%20Inventory&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';
const RESOURCE_URLS = {
  'SALN Form': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSALN%20Form&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'LNHS Official Letterhead Template': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLNHS%20Official%20Letterhead%20Template&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'Service Credit (DSO/CTO)': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FService%20Credit%20%28DSO%2FCTO%29&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'PDS Template': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FPDS%20Template&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'Inventory Forms': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSchool%20Inventory&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb'
};

function createPasswordDialog({ className, title, description, password, onSuccess }) {
  const dialog = document.createElement('dialog');
  dialog.className = className;
  dialog.setAttribute('aria-labelledby', `${className}-title`);
  dialog.innerHTML = `
    <form class="${className}__content" novalidate>
      <h2 id="${className}-title"></h2>
      <p class="${className}__description"></p>
      <label for="${className}-input">Password</label>
      <input id="${className}-input" name="password" type="password" autocomplete="current-password" required>
      <p class="${className}__error" role="alert" aria-live="polite"></p>
      <div class="${className}__actions">
        <button class="${className}__cancel" type="button">Cancel</button>
        <button class="${className}__submit" type="submit">Continue</button>
      </div>
    </form>
  `;
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('.' + className + '__description').textContent = description;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const input = dialog.querySelector('input');
  const error = dialog.querySelector('[role="alert"]');
  dialog.querySelector(`.${className}__cancel`).addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!input.value) {
      error.textContent = 'Please enter the password.';
      input.focus();
      return;
    }
    if (input.value !== password) {
      error.textContent = 'The password is incorrect. Please try again.';
      input.focus();
      return;
    }

    // Close the password prompt first, then open the notice in a later task
    // so the browser can render the transition between the two dialogs.
    dialog.close();
    window.setTimeout(onSuccess, 100);
  });

  return {
    open() {
      error.textContent = '';
      input.value = '';
      dialog.showModal();
      input.focus();
    }
  };
}

function addPasswordDialogStyles() {
  if (document.getElementById('portal-password-dialog-styles')) return;
  const style = document.createElement('style');
  style.id = 'portal-password-dialog-styles';
  style.textContent = `
    .portal-password-dialog, .inventory-password-dialog { width: min(420px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .portal-password-dialog::backdrop, .inventory-password-dialog::backdrop, .privacy-notice-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .portal-password-dialog__content, .inventory-password-dialog__content { padding: 26px; }
    .portal-password-dialog h2, .inventory-password-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .portal-password-dialog p, .inventory-password-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .portal-password-dialog label, .inventory-password-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .portal-password-dialog input, .inventory-password-dialog input { width: 100%; box-sizing: border-box; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .portal-password-dialog input:focus, .inventory-password-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .portal-password-dialog__error, .inventory-password-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .portal-password-dialog__actions, .inventory-password-dialog__actions, .privacy-notice-dialog__actions { display: flex; justify-content: flex-end; gap: 10px; }
    .portal-password-dialog button, .inventory-password-dialog button, .privacy-notice-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .portal-password-dialog__cancel, .inventory-password-dialog__cancel, .privacy-notice-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .portal-password-dialog__submit, .inventory-password-dialog__submit, .privacy-notice-dialog__continue { background: #144a86; color: #fff; }
    .privacy-notice-dialog { width: min(720px, calc(100% - 32px)); max-height: min(85vh, 760px); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .privacy-notice-dialog__content { display: flex; max-height: min(85vh, 760px); flex-direction: column; }
    .privacy-notice-dialog__body { overflow-y: auto; padding: 26px 26px 8px; }
    .privacy-notice-dialog h2 { margin: 0 0 6px; color: #082a56; font-size: 23px; }
    .privacy-notice-dialog h3 { margin: 0 0 18px; color: #536b80; font-size: 16px; font-weight: 600; }
    .privacy-notice-dialog p, .privacy-notice-dialog li { line-height: 1.55; }
    .privacy-notice-dialog ul { padding-left: 22px; }
    .privacy-notice-dialog li { margin-bottom: 10px; }
    .privacy-notice-dialog__acknowledgment { display: flex; gap: 10px; align-items: flex-start; margin: 18px 0; font-weight: 600; line-height: 1.5; }
    .privacy-notice-dialog__acknowledgment input { margin-top: 5px; }
    .privacy-notice-dialog__actions { padding: 14px 26px 22px; border-top: 1px solid #e4edf4; }
    @media (max-width: 520px) { .privacy-notice-dialog__body { padding: 20px 20px 6px; } .privacy-notice-dialog__actions { padding: 12px 20px 18px; } }
  `;
  document.head.append(style);
}

function initializeInventoryPasswordPrompt() {
  const inventoryCard = document.getElementById('inventory');
  const inventoryLink = inventoryCard?.querySelector('a[href="#inventory-list"]');
  if (!inventoryLink) return;

  addPasswordDialogStyles();
  const prompt = createPasswordDialog({
    className: 'inventory-password-dialog',
    title: 'School Inventory access',
    description: 'Enter the password to continue to School Inventory.',
    password: INVENTORY_PASSWORD,
    onSuccess: () => window.location.assign(INVENTORY_URL)
  });
  inventoryLink.addEventListener('click', event => {
    event.preventDefault();
    prompt.open();
  });
}

function createPrivacyNoticeDialog(destination) {
  const dialog = document.createElement('dialog');
  dialog.className = 'privacy-notice-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-notice-title');
  dialog.innerHTML = `
    <form class="privacy-notice-dialog__content">
      <div class="privacy-notice-dialog__body">
        <h2 id="privacy-notice-title">DATA PRIVACY NOTICE</h2>
        <h3>(For Viewing and Downloading of File 201 Documents)</h3>
        <p>In compliance with the Data Privacy Act of 2012 (Republic Act No. 10173) and applicable Department of Education (DepEd) policies, File 201 documents made available through this portal are provided solely for authorized official purposes.</p>
        <p>By accessing, viewing, or downloading any File 201 document, you acknowledge and agree that:</p>
        <ul>
          <li>Access is restricted to authorized personnel only.</li>
          <li>Documents may contain personal, confidential, and sensitive personal information protected by law.</li>
          <li>Files shall be used exclusively for legitimate official, administrative, personnel, and records management purposes.</li>
          <li>Copying, sharing, reproducing, transmitting, or disclosing any document or its contents to unauthorized individuals is strictly prohibited.</li>
          <li>Downloaded files must be stored securely and protected from unauthorized access, alteration, or disclosure.</li>
          <li>Any misuse, unauthorized disclosure, or violation of data privacy regulations may result in administrative, civil, and/or criminal liability under applicable laws and DepEd policies.</li>
        </ul>
        <p>By proceeding, you confirm that you are an authorized user and agree to comply with all applicable data privacy, confidentiality, and records management requirements.</p>
        <label class="privacy-notice-dialog__acknowledgment"><input type="checkbox" required> <span>I confirm that I am authorized and agree to the notice above.</span></label>
      </div>
      <div class="privacy-notice-dialog__actions">
        <button class="privacy-notice-dialog__cancel" type="button">Cancel</button>
        <button class="privacy-notice-dialog__continue" type="submit">I Agree — Continue</button>
      </div>
    </form>
  `;
  document.body.append(dialog);

  dialog.querySelector('.privacy-notice-dialog__cancel').addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const checkbox = dialog.querySelector('input[type="checkbox"]');
    if (!checkbox.checked) return;
    dialog.close();
    window.location.assign(destination);
  });
  return dialog;
}

function initializeDtrPrivacyNotice() {
  const dtrLink = document.querySelector('#attendance a[href^="https://depedph-my.sharepoint.com/"]');
  if (!dtrLink) return;

  addPasswordDialogStyles();
  const destination = dtrLink.href;
  const notice = createPrivacyNoticeDialog(destination);
  const prompt = createPasswordDialog({
    className: 'portal-password-dialog',
    title: 'DTR & 201 Documents access',
    description: 'Enter the password to continue to DTR and 201 documents.',
    password: DTR_PASSWORD,
    onSuccess: () => notice.showModal()
  });

  dtrLink.addEventListener('click', event => {
    event.preventDefault();
    prompt.open();
  });
}

function initializeDownloadLinks() {
  document.querySelectorAll('.download-grid a').forEach(link => {
    const title = link.querySelector('strong')?.textContent.trim();
    const destination = RESOURCE_URLS[title];
    if (!destination) return;

    link.addEventListener('click', event => {
      event.preventDefault();
      window.location.assign(destination);
    });
  });
}

function initializePasswordGates() {
  initializeInventoryPasswordPrompt();
  initializeDtrPrivacyNotice();
  initializeDownloadLinks();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePasswordGates, { once: true });
} else {
  initializePasswordGates();
}

// Keep all existing portal features and current calendar behavior.
fetch(PORTAL_SCRIPT_URL)
  .then(response => {
    if (!response.ok) throw new Error('Unable to load the existing portal features.');
    return response.text();
  })
  .then(source => new Function(source)())
  .catch(error => console.error('Existing portal features could not be initialized:', error));
