// Add a password gate for the School Inventory service, then load the current
// portal script so its calendar, service dialogs, clock, and carousels remain.
const PORTAL_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/e4d59b9a9e3f10c1d1b4f7fa4b327336e1cac003/script.js';
const INVENTORY_PASSWORD = '@LibertadNHS2026SI';
const INVENTORY_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FSchool%20Inventory&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';

function initializeInventoryPasswordPrompt() {
  const inventoryCard = document.getElementById('inventory');
  const inventoryLink = inventoryCard?.querySelector('a[href="#inventory-list"]');
  if (!inventoryLink) return;

  const style = document.createElement('style');
  style.textContent = `
    .inventory-password-dialog { width: min(420px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .inventory-password-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .inventory-password-dialog__content { padding: 26px; }
    .inventory-password-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .inventory-password-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .inventory-password-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .inventory-password-dialog input { width: 100%; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .inventory-password-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .inventory-password-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .inventory-password-dialog__actions { display: flex; justify-content: flex-end; gap: 10px; }
    .inventory-password-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .inventory-password-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .inventory-password-dialog__submit { background: #144a86; color: #fff; }
  `;
  document.head.append(style);

  const dialog = document.createElement('dialog');
  dialog.className = 'inventory-password-dialog';
  dialog.setAttribute('aria-labelledby', 'inventory-password-title');
  dialog.innerHTML = `
    <form class="inventory-password-dialog__content" novalidate>
      <h2 id="inventory-password-title">School Inventory access</h2>
      <p>Enter the password to continue to School Inventory.</p>
      <label for="inventory-password-input">Password</label>
      <input id="inventory-password-input" name="password" type="password" autocomplete="current-password" required>
      <p class="inventory-password-dialog__error" role="alert" aria-live="polite"></p>
      <div class="inventory-password-dialog__actions">
        <button class="inventory-password-dialog__cancel" type="button">Cancel</button>
        <button class="inventory-password-dialog__submit" type="submit">Continue</button>
      </div>
    </form>
  `;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const input = dialog.querySelector('input');
  const error = dialog.querySelector('[role="alert"]');

  inventoryLink.addEventListener('click', event => {
    event.preventDefault();
    error.textContent = '';
    input.value = '';
    dialog.showModal();
    input.focus();
  });

  dialog.querySelector('.inventory-password-dialog__cancel').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value !== INVENTORY_PASSWORD) {
      error.textContent = 'Incorrect password. Please try again.';
      input.select();
      return;
    }
    dialog.close();
    window.location.assign(INVENTORY_URL);
  });
}

// Register this prompt once the page markup is ready, independent of the
// existing script's asynchronous calendar loading.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeInventoryPasswordPrompt, { once: true });
} else {
  initializeInventoryPasswordPrompt();
}

// Preserve all portal features already present on the live branch, including
// the current calendar schedule and the other service password flows.
fetch(PORTAL_SCRIPT_URL)
  .then(response => {
    if (!response.ok) throw new Error('Unable to load the existing portal features.');
    return response.text();
  })
  .then(source => new Function(source)())
  .catch(error => console.error('Existing portal features could not be initialized:', error));
