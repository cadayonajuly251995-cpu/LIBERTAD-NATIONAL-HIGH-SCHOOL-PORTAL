// Add password gates for School Inventory and the requested resource downloads,
// then load the portal's existing calendar, service dialogs, clock, and carousels.
const PORTAL_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/e4d59b9a9e3f10c1d1b4f7fa4b327336e1cac003/script.js';
const INVENTORY_PASSWORD = '@LibertadNHS2026SI';
const INVENTORY_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSchool%20Inventory&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';
const DOWNLOADS_PASSWORD = '@LibertadNHS2026SLSPI';
const RESOURCE_URLS = {
  'SALN Form': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSALN%20Form&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'LNHS Official Letterhead Template': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLNHS%20Official%20Letterhead%20Template&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'Service Credit (DSO/CTO)': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FService%20Credit%20%28DSO%5FCTO%29&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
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
    if (input.value !== password) {
      error.textContent = 'Incorrect password. Please try again.';
      input.select();
      return;
    }
    dialog.close();
    onSuccess();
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
    .inventory-password-dialog, .resource-password-dialog { width: min(420px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .inventory-password-dialog::backdrop, .resource-password-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .inventory-password-dialog__content, .resource-password-dialog__content { padding: 26px; }
    .inventory-password-dialog h2, .resource-password-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .inventory-password-dialog p, .resource-password-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .inventory-password-dialog label, .resource-password-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .inventory-password-dialog input, .resource-password-dialog input { width: 100%; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .inventory-password-dialog input:focus, .resource-password-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .inventory-password-dialog__error, .resource-password-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .inventory-password-dialog__actions, .resource-password-dialog__actions { display: flex; justify-content: flex-end; gap: 10px; }
    .inventory-password-dialog button, .resource-password-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .inventory-password-dialog__cancel, .resource-password-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .inventory-password-dialog__submit, .resource-password-dialog__submit { background: #144a86; color: #fff; }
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

function initializeResourcePasswordPrompts() {
  const links = document.querySelectorAll('.download-grid a');
  if (!links.length) return;
  addPasswordDialogStyles();

  links.forEach(link => {
    const title = link.querySelector('strong')?.textContent.trim();
    const destination = RESOURCE_URLS[title];
    if (!destination) return;

    const prompt = createPasswordDialog({
      className: 'resource-password-dialog',
      title: `${title} access`,
      description: 'Enter the password to open this resource.',
      password: DOWNLOADS_PASSWORD,
      onSuccess: () => window.location.assign(destination)
    });
    link.addEventListener('click', event => {
      event.preventDefault();
      prompt.open();
    });
  });
}

function initializePasswordGates() {
  initializeInventoryPasswordPrompt();
  initializeResourcePasswordPrompts();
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
