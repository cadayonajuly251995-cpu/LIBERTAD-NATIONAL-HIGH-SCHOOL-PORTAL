// Load the site's existing behavior from the current baseline, then initialize it
// after parsing so its DOMContentLoaded setup still runs reliably.
const LEGACY_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/84ebb31160b175ac882ab9840cf4abcd769b062c/script.js';
const DTR_PASSWORD = '@LibertadNHS2026';
const MEMORANDA_PASSWORD = '@LibertadNHS2026M';
const SCHOOL_ISSUANCES_PASSWORD = '@LibertadNHS2026Mm';
const SCHOOL_ISSUANCES_URL = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';
const LEAVE_TRAVEL_LOCATOR_PASSWORD = '@LibertadNHS2026LTALS';
const LEAVE_TRAVEL_LOCATOR_URLS = {
  'Leave': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLeave&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'Travel Authority': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FTravel%20Authority&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
  'Locator Slip': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLocator%20Slip&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb'
};

function initializeDtrPasswordPrompt() {
  const dtrCard = document.getElementById('attendance');
  const dtrLink = dtrCard?.querySelector('a[href^="https://"]');
  if (!dtrLink) return;

  const styles = document.createElement('style');
  styles.textContent = `
    .dtr-password-dialog, .memoranda-dialog, .leave-services-dialog { width: min(440px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .dtr-password-dialog::backdrop, .memoranda-dialog::backdrop, .leave-services-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .dtr-password-dialog__content, .memoranda-dialog__content, .leave-services-dialog__content { padding: 26px; }
    .dtr-password-dialog h2, .memoranda-dialog h2, .leave-services-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .dtr-password-dialog p, .memoranda-dialog p, .leave-services-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .dtr-password-dialog label, .memoranda-dialog label, .leave-services-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .dtr-password-dialog input, .memoranda-dialog input, .leave-services-dialog input { width: 100%; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .dtr-password-dialog input:focus, .memoranda-dialog input:focus, .leave-services-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .dtr-password-dialog__error, .memoranda-dialog__error, .leave-services-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .dtr-password-dialog__actions, .memoranda-dialog__actions, .leave-services-dialog__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; }
    .dtr-password-dialog button, .memoranda-dialog button, .memoranda-dialog a, .leave-services-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .dtr-password-dialog__cancel, .memoranda-dialog__cancel, .leave-services-dialog__cancel { background: #eaf4fc; color: #082a56; }
    .dtr-password-dialog__submit, .memoranda-dialog__submit, .memoranda-dialog__option, .leave-services-dialog__submit, .leave-services-dialog__option { background: #144a86; color: #fff; }
    .memoranda-dialog__option, .leave-services-dialog__option { display: block; width: 100%; margin-top: 10px; text-align: left; text-decoration: none; }
    .memoranda-dialog__option:hover, .leave-services-dialog__option:hover { background: #1d78c8; }
    .memoranda-dialog__options, .leave-services-dialog__options { margin: 18px 0; }
    .leave-services-dialog__notice { padding: 15px; border-radius: 8px; background: #eaf4fc; color: #17324d !important; }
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

function initializeMemorandaPasswordFlow() {
  const card = document.getElementById('memoranda');
  const openLink = card?.querySelector('a');
  if (!openLink) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'memoranda-dialog';
  dialog.setAttribute('aria-labelledby', 'memoranda-dialog-title');
  document.body.append(dialog);

  function showPasswordStep({ title, description, password, onSuccess }) {
    dialog.innerHTML = `
      <form class="memoranda-dialog__content" novalidate>
        <h2 id="memoranda-dialog-title">${title}</h2>
        <p>${description}</p>
        <label for="memoranda-password-input">Password</label>
        <input id="memoranda-password-input" name="password" type="password" autocomplete="current-password" required>
        <p class="memoranda-dialog__error" role="alert" aria-live="polite"></p>
        <div class="memoranda-dialog__actions">
          <button class="memoranda-dialog__cancel" type="button">Cancel</button>
          <button class="memoranda-dialog__submit" type="submit">Continue</button>
        </div>
      </form>
    `;
    const form = dialog.querySelector('form');
    const input = dialog.querySelector('input');
    const error = dialog.querySelector('[role="alert"]');
    dialog.querySelector('.memoranda-dialog__cancel').addEventListener('click', () => dialog.close());
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (input.value !== password) {
        error.textContent = 'Incorrect password. Please try again.';
        input.select();
        return;
      }
      onSuccess();
    });
    if (!dialog.open) dialog.showModal();
    input.focus();
  }

  function showIssuanceOptions() {
    dialog.innerHTML = `
      <div class="memoranda-dialog__content">
        <h2 id="memoranda-dialog-title">Choose an issuance</h2>
        <p>Select the collection you want to open.</p>
        <div class="memoranda-dialog__options">
          <a class="memoranda-dialog__option" href="https://caraga.deped.gov.ph/publications/issuances" target="_blank" rel="noopener noreferrer">Regional Issuances →</a>
          <a class="memoranda-dialog__option" href="https://sdosiargao.com/division-memorandum/" target="_blank" rel="noopener noreferrer">Division Issuances →</a>
          <button class="memoranda-dialog__option" type="button" data-action="school">School Issuances →</button>
        </div>
        <div class="memoranda-dialog__actions"><button class="memoranda-dialog__cancel" type="button">Cancel</button></div>
      </div>
    `;
    dialog.querySelector('.memoranda-dialog__cancel').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-action="school"]').addEventListener('click', () => {
      showPasswordStep({
        title: 'School Issuances access',
        description: 'Enter the password to continue to School Issuances.',
        password: SCHOOL_ISSUANCES_PASSWORD,
        onSuccess: () => window.location.assign(SCHOOL_ISSUANCES_URL)
      });
    });
  }

  openLink.addEventListener('click', event => {
    event.preventDefault();
    showPasswordStep({
      title: 'Memoranda access',
      description: 'Enter the password to view Regional, Division, and School Issuances.',
      password: MEMORANDA_PASSWORD,
      onSuccess: showIssuanceOptions
    });
  });
}

function initializeLeaveTravelLocatorFlow() {
  const card = document.querySelector('.service-card a[href="#leave"]')?.closest('.service-card');
  const openLink = card?.querySelector('a[href="#leave"]');
  if (!card || !openLink) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'leave-services-dialog';
  dialog.setAttribute('aria-labelledby', 'leave-services-title');
  document.body.append(dialog);

  function showPasswordStep() {
    dialog.innerHTML = `
      <form class="leave-services-dialog__content" novalidate>
        <h2 id="leave-services-title">Leave / Travel Authority / Locator Slip</h2>
        <p>Enter the password to continue.</p>
        <label for="leave-services-password">Password</label>
        <input id="leave-services-password" name="password" type="password" autocomplete="current-password" required>
        <p class="leave-services-dialog__error" role="alert" aria-live="polite"></p>
        <div class="leave-services-dialog__actions">
          <button class="leave-services-dialog__cancel" type="button">Cancel</button>
          <button class="leave-services-dialog__submit" type="submit">Continue</button>
        </div>
      </form>
    `;
    const form = dialog.querySelector('form');
    const input = dialog.querySelector('input');
    const error = dialog.querySelector('[role="alert"]');
    dialog.querySelector('.leave-services-dialog__cancel').addEventListener('click', () => dialog.close());
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (input.value !== LEAVE_TRAVEL_LOCATOR_PASSWORD) {
        error.textContent = 'Incorrect password. Please try again.';
        input.select();
        return;
      }
      showServiceOptions();
    });
    if (!dialog.open) dialog.showModal();
    input.focus();
  }

  function showServiceOptions() {
    dialog.innerHTML = `
      <div class="leave-services-dialog__content">
        <h2 id="leave-services-title">Choose a service</h2>
        <p>Select Leave, Travel Authority, or Locator Slip.</p>
        <div class="leave-services-dialog__options">
          <button class="leave-services-dialog__option" type="button" data-service="Leave">Leave</button>
          <button class="leave-services-dialog__option" type="button" data-service="Travel Authority">Travel Authority</button>
          <button class="leave-services-dialog__option" type="button" data-service="Locator Slip">Locator Slip</button>
        </div>
        <div class="leave-services-dialog__actions"><button class="leave-services-dialog__cancel" type="button">Cancel</button></div>
      </div>
    `;
    dialog.querySelector('.leave-services-dialog__cancel').addEventListener('click', () => dialog.close());
    dialog.querySelectorAll('[data-service]').forEach(button => {
      button.addEventListener('click', () => showConfirmation(button.dataset.service));
    });
  }

  function showConfirmation(service) {
    dialog.innerHTML = `
      <div class="leave-services-dialog__content">
        <h2 id="leave-services-title">${service}</h2>
        <p class="leave-services-dialog__notice">Please download a copy of the prescribed form and accomplish it with the necessary and accurate information. Upon completion, kindly submit a soft copy to <a href="mailto:joey.cadayona@deped.gov.ph">joey.cadayona@deped.gov.ph</a> for processing and submission and notify the AO II.</p>
        <div class="leave-services-dialog__actions">
          <button class="leave-services-dialog__cancel" type="button">Back</button>
          <button class="leave-services-dialog__submit" type="button" data-confirm="yes">Confirm</button>
        </div>
      </div>
    `;
    dialog.querySelector('.leave-services-dialog__cancel').addEventListener('click', showServiceOptions);
    dialog.querySelector('[data-confirm="yes"]').addEventListener('click', () => {
      window.location.assign(LEAVE_TRAVEL_LOCATOR_URLS[service]);
    });
  }

  openLink.addEventListener('click', event => {
    event.preventDefault();
    showPasswordStep();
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
    initializeMemorandaPasswordFlow();
    initializeLeaveTravelLocatorFlow();
  })
  .catch(error => {
    console.error('Portal features could not be initialized:', error);
    initializeDtrPasswordPrompt();
    initializeMemorandaPasswordFlow();
    initializeLeaveTravelLocatorFlow();
  });
