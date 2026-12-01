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
    .dtr-password-dialog, .memoranda-dialog, .leave-services-dialog, .school-calendar-dialog { width: min(440px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5, 28, 56, .3); }
    .dtr-password-dialog::backdrop, .memoranda-dialog::backdrop, .leave-services-dialog::backdrop, .school-calendar-dialog::backdrop { background: rgba(5, 28, 56, .68); backdrop-filter: blur(3px); }
    .dtr-password-dialog__content, .memoranda-dialog__content, .leave-services-dialog__content, .school-calendar-dialog__content { padding: 26px; }
    .dtr-password-dialog h2, .memoranda-dialog h2, .leave-services-dialog h2, .school-calendar-dialog h2 { margin: 0 0 8px; color: #082a56; font-size: 24px; }
    .dtr-password-dialog p, .memoranda-dialog p, .leave-services-dialog p, .school-calendar-dialog p { margin: 0 0 18px; color: #647789; line-height: 1.5; }
    .dtr-password-dialog label, .memoranda-dialog label, .leave-services-dialog label { display: block; margin-bottom: 7px; color: #17324d; font-size: 14px; font-weight: 700; }
    .dtr-password-dialog input, .memoranda-dialog input, .leave-services-dialog input { width: 100%; padding: 12px; border: 1px solid #b9cbd9; border-radius: 7px; font: inherit; }
    .dtr-password-dialog input:focus, .memoranda-dialog input:focus, .leave-services-dialog input:focus { outline: 3px solid rgba(29, 120, 200, .2); border-color: #1d78c8; }
    .dtr-password-dialog__error, .memoranda-dialog__error, .leave-services-dialog__error { min-height: 21px; margin: 8px 0 12px !important; color: #a32121 !important; font-size: 13px; }
    .dtr-password-dialog__actions, .memoranda-dialog__actions, .leave-services-dialog__actions, .school-calendar-dialog__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; }
    .dtr-password-dialog button, .memoranda-dialog button, .memoranda-dialog a, .leave-services-dialog button, .school-calendar-dialog button { padding: 10px 15px; border: 0; border-radius: 7px; font: inherit; font-weight: 700; cursor: pointer; }
    .dtr-password-dialog__cancel, .memoranda-dialog__cancel, .leave-services-dialog__cancel, .school-calendar-dialog__close { background: #eaf4fc; color: #082a56; }
    .dtr-password-dialog__submit, .memoranda-dialog__submit, .memoranda-dialog__option, .leave-services-dialog__submit, .leave-services-dialog__option { background: #144a86; color: #fff; }
    .memoranda-dialog__option, .leave-services-dialog__option { display: block; width: 100%; margin-top: 10px; text-align: left; text-decoration: none; }
    .memoranda-dialog__option:hover, .leave-services-dialog__option:hover { background: #1d78c8; }
    .memoranda-dialog__options, .leave-services-dialog__options { margin: 18px 0; }
    .leave-services-dialog__notice { padding: 15px; border-radius: 8px; background: #eaf4fc; color: #17324d !important; }
    .school-calendar-dialog { width: min(1080px, calc(100% - 24px)); max-height: calc(100vh - 24px); }
    .school-calendar-dialog__content { max-height: calc(100vh - 24px); overflow: auto; }
    .school-calendar-dialog__heading { display: flex; align-items: start; justify-content: space-between; gap: 16px; }
    .school-calendar-dialog table { min-width: 760px; margin-top: 10px; }
    .school-calendar-dialog thead { background: #082a56; }
    .school-calendar-dialog th { color: #fff; position: sticky; top: 0; }
    .school-calendar-dialog tbody tr:nth-child(even) { background: #f5f8fb; }
    .school-calendar-dialog td { vertical-align: top; }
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
    event.preventEventDefault?.();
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

function initializeSchoolCalendar() {
  const card = document.querySelector('.service-card a[href="#calendar"]')?.closest('.service-card');
  const openLink = card?.querySelector('a[href="#calendar"]');
  if (!card || !openLink) return;

  const calendarRows = [
    ['July 2024','3','Enrolment Period',''],
    ['July 2024','4','Enrolment Period',''],
    ['July 2024','17','Brigada Eskwela National Kick-off',''],
    ['July 2024','26','End of Enrolment Period',''],
    ['July 2024','22-26','Oplan Balik Eskwela',''],
    ['July 2024','22-27','Brigada Eskwela 2024',''],
    ['July 2024','29','Beginning of the SY/Opening of Classes',''],
    ['July 2024','26','End of Enrolment',''],
    ['July 2024','28','National Heroes Day',''],
    ['July 2024','29','Opening of Classes SY 2023-2024',''],
    ['August 2024','1','Opening of Buwan ng Wikang Filipino',''],
    ['August 2024','9','First SPTA Meeting/Classroom & Clubs Election',''],
    ['August 2024','21','Ninoy Aquino Day',''],
    ['August 2024','22-23','First Preliminary Examination',''],
    ['August 2024','23','School Learning Action Cell (SLAC)/Faculty Meeting',''],
    ['August 2024','26','National Heroes Day',''],
    ['August 2024','30','Acquaintance Party',''],
    ['August 2024','TBA','National Career Assessment Examination (NCAE)',''],
    ['August 2024','TBA','National Achievement Test for G10 (NAT G10)',''],
    ['August 2024','TBA','Special PEPT',''],
    ['September 2024','1','Opening of Science & Math Month / Election of Clubs/Organizations',''],
    ['September 2024','TBA','Administration of PHIL-IRI Test',''],
    ['September 2024','5','Start of National Teacher’s Day',''],
    ['September 2024','TBA','Oplan Kalusugan sa DepEd',''],
    ['September 2024','TBA','Start of Career Guidance Orientation for Grade 9, 10, 11 and 12',''],
    ['September 2024','22','School Learning Action Cell (SLAC)/Faculty Meeting',''],
    ['September 2024','23-24','First Academic Quarter Examination',''],
    ['September 2024','24','End of Academic Quarter 1',''],
    ['September 2024','25','Start of Academic Quarter 2',''],
    ['September 2024','30','Culmination of Science & Math Month / Alumni Association Meeting',''],
    ['October 2024','5','World Teacher’s Day',''],
    ['October 2024','7','Faculty Meeting / Submission of TOS & Questionnaires',''],
    ['October 2024','12','Parent-Teacher Conference and Distribution of Report Cards',''],
    ['November 2024','1','All Saints Day (Special Working Holiday)',''],
    ['November 2024','18-19','2nd Preliminary Examination',''],
    ['November 2024','25-29','Midyear Break','25-27: Learner shall be on Distance Learning; 28-29: Learners shall enjoy a break from Academic Work'],
    ['November 2024','27','Araw ng Pagbasa',''],
    ['November 2024','30','Bonifacio Day (Regular Holiday)',''],
    ['November 2024','TBA','Administration of RMA',''],
    ['December 2024','2-3','2nd Quarter Examination',''],
    ['December 2024','3','End of Academic Quarter 2',''],
    ['December 2024','4','Start of Academic Quarter 3/Start of 2nd Semester',''],
    ['December 2024','8','Feast of Immaculate Conception (Special Non-Working Holiday)',''],
    ['December 2024','21','Christmas Party',''],
    ['December 2024','25','Christmas Day (Regular Holiday)',''],
    ['December 2024','30','Rizal Day',''],
    ['December 2024','31','Last Day of the Year',''],
    ['January 2025','1','New Year’s Day',''],
    ['January 2025','2','Resumption of Classes',''],
    ['January 2025','16-17','3rd Quarter Preliminary Examination',''],
    ['January 2025','25','Start of Early Registration for incoming K, G1, G7 and G11 for SY 2025-2026',''],
    ['January 2025','TBA','National Achievement Test',''],
    ['January 2025','TBA','Regular PEPT',''],
    ['January 2025','TBA','Accreditation and Equivalency Test (A & E)',''],
    ['February 2025','7 & 10','3rd Quarter Academic Examination',''],
    ['February 2025','10','End of Academic Quarter 3',''],
    ['February 2025','11','Start of Academic Quarter 4',''],
    ['February 2025','15','End of Early Registration for K, G1, G7 & G11',''],
    ['February 2025','22','Parent-Teacher Conference / Distribution of Report Cards',''],
    ['March 2025','1-31','Administration of EOSY RMA, CRLA, PHIL-IRI',''],
    ['March 2025','13-14','4th Preliminary Examination',''],
    ['April 2025','9','The Day of Valor (Regular Holiday)',''],
    ['April 2025','7-8','4th Quarter Academic Examination',''],
    ['April 2025','10-11','Final Deliberation of Honors',''],
    ['April 2025','14-15','End of the School Year Rites',''],
    ['April 2025','16','Start of Teachers’ and Learners EOSY Break',''],
    ['April 2025','17','Maundy Thursday',''],
    ['April 2025','18','Good Friday',''],
    ['April 2025','19','Start of the 30-day Mandatory EOSY Break of Teachers',''],
    ['May 2025','1','Labor Day',''],
    ['May 2025','18','End of the 30-day Mandatory EOSY Break of Teachers',''],
    ['May 2025','19','Start of the National Learning Camp (NLC)',''],
    ['May 2025','TBA','National School Press Conference',''],
    ['May 2025','TBA','National Science & Technology Fair',''],
    ['May 2025','TBA','Palarong Pambansa',''],
    ['May 2025','TBA','Learner’s Convergence',''],
    ['June 2025','6','End of the National Learning Camp (NLC)',''],
    ['June 2025','9-13','Brigada Eskwela 2025',''],
    ['June 2025','16','Opening of SY 2025-2026',''],
    ['June 2025','23','DepEd’s Founding Anniversary','']
  ];

  const dialog = document.createElement('dialog');
  dialog.className = 'school-calendar-dialog';
  dialog.setAttribute('aria-labelledby', 'school-calendar-title');
  const rows = calendarRows.map(row => `
    <tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td></tr>
  `).join('');
  dialog.innerHTML = `
    <div class="school-calendar-dialog__content">
      <div class="school-calendar-dialog__heading">
        <div><h2 id="school-calendar-title">School Calendar 2024–2025</h2><p>Official activities and dates</p></div>
        <button class="school-calendar-dialog__close" type="button">Close</button>
      </div>
      <table>
        <thead><tr><th>Month</th><th>Date</th><th>Activities</th><th>No. of Class Days</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  document.body.append(dialog);
  dialog.querySelector('.school-calendar-dialog__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  openLink.addEventListener('click', event => {
    event.preventDefault();
    if (!dialog.open) dialog.showModal();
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
    initializeSchoolCalendar();
  })
  .catch(error => {
    console.error('Portal features could not be initialized:', error);
    initializeDtrPasswordPrompt();
    initializeMemorandaPasswordFlow();
    initializeLeaveTravelLocatorFlow();
    initializeSchoolCalendar();
  });
