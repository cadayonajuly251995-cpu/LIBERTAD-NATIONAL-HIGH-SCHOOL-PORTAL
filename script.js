// Load the site's existing behavior from the current baseline, then initialize it
// after parsing so its DOMContentLoaded setup still runs reliably.
const LEGACY_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/84ebb31160b175ac882ab9840cf4abcd769b062c/script.js';
const DTR_PASSWORD = '@LibertadNHS2026';

function initializeDtrPasswordPrompt() {
  const dtrCard = document.getElementById('attendance');
  const dtrLink = dtrCard?.querySelector('a[href^="https://"]');
  if (!dtrLink) return;

  const styles = document.createElement('style');
  styles.textContent = `
    .dtr-password-dialog { width: min(420px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .dtr-password-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .dtr-password-dialog__content { padding: 26px; }
    .dtr-password-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .dtr-password-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .dtr-password-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .dtr-password-dialog input { width: 100%; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .dtr-password-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .dtr-password-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .dtr-password-dialog__actions { display: flex; justify-content: flex-end; gap: 10px; }
    .dtr-password-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .dtr-password-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .dtr-password-dialog__submit { background: #144a86; color: #fff; }
  `;
  document.head.append(styles);

  const dialog = document.createElement('dialog');
  dialog.className = 'dtr-password-dialog';
  dialog.setAttribute('aria-labelledby', 'dtr-password-title');
  dialog.innerHTML = `
    <form class="dtr-password-dialog__content" novalidate>
      <h2 id="dtr-password-title">DTR access</h2>
      <p>Enter the password to continue to the DTR service.</p>
      <label for="dtr-password-input">Password</label>
      <input id="dtr-password-input" name="password" type="password" autocomplete="current-password" required>
      <p class="dtr-password-dialog__error" role="alert" aria-live="polite"></p>
      <div class="dtr-password-dialog__actions">
        <button class="dtr-password-dialog__cancel" type="button">Cancel</button>
        <button class="dtr-password-dialog__submit" type="submit">Continue</button>
      </div>
    </form>
  `;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const input = dialog.querySelector('input');
  const error = dialog.querySelector('[role="alert"]');

  dtrLink.addEventListener('click', event => {
    event.preventDefault();
    error.textContent = '';
    input.value = '';
    dialog.showModal();
    input.focus();
  });

  dialog.querySelector('.dtr-password-dialog__cancel').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value !== DTR_PASSWORD) {
      error.textContent = 'Incorrect password. Please try again.';
      input.select();
      return;
    }
    dialog.close();
    window.location.assign(dtrLink.href);
  });
}

// Retrieve the existing portal script, remove only its DOM-ready wrapper, and
// execute its existing features without losing the carousels or clock.
fetch(LEGACY_SCRIPT_URL)
  .then(response => {
    if (!response.ok) throw new Error('Could not load the existing portal script.');
    return response.text();
  })
  .then(source => {
    const prefix = "document.addEventListener('DOMContentLoaded', () => {";
    const suffix = '});';
    if (!source.startsWith(prefix) || !source.trimEnd().endsWith(suffix)) {
      throw new Error('The existing portal script has an unexpected format.');
    }
    const body = source.slice(prefix.length, source.trimEnd().length - suffix.length);
    // The existing script's DOM nodes are present because this file is deferred.
    new Function(body)();
    initializeDtrPasswordPrompt();
  })
  .catch(error => {
    console.error('Portal features could not be initialized:', error);
    initializeDtrPasswordPrompt();
  });
