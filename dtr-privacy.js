(() => {
  'use strict';

  const DESTINATION = 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLNHS%20FILE%20BACK%20UP%2FLNHS%20HRIS%2FLNHS%20HRIS%2FLNHS%20TEACHING%20AND%20NON%2DTEACHING%20PERSONNEL&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb';
  const SUBMISSION_MESSAGE = 'Download your DTR form and submit the hard copy with the required attachments to the AO II on or before the stated deadline.';

  function createNoticeDialog() {
    const dialog = document.createElement('dialog');
    dialog.className = 'privacy-notice-dialog';
    dialog.setAttribute('aria-labelledby', 'dtr-privacy-title');
    dialog.innerHTML = `
      <form class="privacy-notice-dialog__content">
        <div class="privacy-notice-dialog__body">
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
          <label class="privacy-notice-dialog__acknowledgment">
            <input type="checkbox" required>
            <span>I have read and agree to the Data Privacy Notice and consent to the processing of my personal data in connection with accessing and downloading my DTR, 201 File, and other authorized personnel records.</span>
          </label>
          <p class="dtr-privacy-error" role="alert" aria-live="polite"></p>
        </div>
        <div class="privacy-notice-dialog__actions">
          <button class="privacy-notice-dialog__cancel" type="button">Cancel</button>
          <button class="privacy-notice-dialog__continue" type="submit">Agree &amp; Continue</button>
        </div>
      </form>
    `;
    document.body.append(dialog);

    dialog.querySelector('.privacy-notice-dialog__cancel').addEventListener('click', () => dialog.close());
    dialog.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const checkbox = dialog.querySelector('input[type="checkbox"]');
      if (!checkbox.checked) {
        dialog.querySelector('[role="alert"]').textContent = 'Please check the box to confirm your agreement before continuing.';
        checkbox.focus();
        return;
      }
      dialog.close();
      window.alert(SUBMISSION_MESSAGE);
      window.location.assign(DESTINATION);
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    return dialog;
  }

  function initialize() {
    const links = document.querySelectorAll('#main-nav a[href="#attendance"], a[href="#attendance"][data-dtr-privacy]');
    if (!links.length) return;
    const dialog = createNoticeDialog();
    links.forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      dialog.showModal();
    }));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
