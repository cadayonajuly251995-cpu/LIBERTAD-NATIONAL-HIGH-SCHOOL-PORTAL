(() => {
  'use strict';

  const SHAREPOINT_FOLDERS = {
    'Leave': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLeave&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
    'Travel Authority': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FTravel%20Authority&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb',
    'Locator Slip': 'https://depedph-my.sharepoint.com/my?id=%2Fpersonal%2Fjoey%5Fcadayona%5Fdeped%5Fgov%5Fph%2FDocuments%2FLibertad%20NHS%20School%20Administration%2FLocator%20Slip&viewid=b7e86598%2D8abd%2D46d4%2D818f%2D634d375f5dcb'
  };
  const APP_TYPES = ['Leave', 'Travel Authority', 'Locator Slip', 'Others'];
  let qrLibraryPromise;

  function addStyles() {
    if (document.getElementById('personnel-services-styles')) return;
    const style = document.createElement('style');
    style.id = 'personnel-services-styles';
    style.textContent = `
      #personnel-services { background: #f5f8fb; }
      .personnel-service-panel { padding: 26px; border: 1px solid #dde8ef; border-radius: 12px; background: #fff; box-shadow: 0 8px 26px rgba(8,42,86,.07); }
      .personnel-service-intro { margin: 0 0 20px; color: #647789; line-height: 1.55; }
      .personnel-service-actions, .personnel-service-types { display: flex; flex-wrap: wrap; gap: 12px; }
      .personnel-service-button, .personnel-type-button, .personnel-service-back, .personnel-service-submit, .personnel-qr-download, .personnel-continue-link { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 10px 16px; border: 1px solid #cbd9e5; border-radius: 8px; background: #fff; color: #144a86; font: inherit; font-weight: 750; text-decoration: none; cursor: pointer; }
      .personnel-service-button.primary, .personnel-type-button[aria-pressed="true"], .personnel-service-submit, .personnel-continue-link { border-color: #144a86; background: #144a86; color: #fff; }
      .personnel-service-button:hover, .personnel-type-button:hover, .personnel-service-back:hover, .personnel-qr-download:hover, .personnel-continue-link:hover { filter: brightness(.95); }
      .personnel-service-subview { margin-top: 24px; }
      .personnel-service-subview[hidden] { display: none; }
      .personnel-application-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 22px; }
      .personnel-application-form label { display: grid; gap: 6px; color: #17324d; font-size: 14px; font-weight: 700; }
      .personnel-application-form input, .personnel-application-form textarea { width: 100%; padding: 10px 12px; border: 1px solid #b9cbd9; border-radius: 7px; color: #17324d; font: inherit; }
      .personnel-application-form input:focus, .personnel-application-form textarea:focus { outline: 3px solid rgba(29,120,200,.18); border-color: #1d78c8; }
      .personnel-application-form .full-width, .personnel-application-form__controls { grid-column: 1 / -1; }
      .personnel-application-form textarea { min-height: 92px; resize: vertical; }
      .personnel-application-form__controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
      .personnel-service-error { min-height: 22px; margin: 0; color: #a32121; }
      .personnel-qr-result { display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: center; gap: 22px; margin-top: 24px; padding: 18px; border: 1px solid #cfe2d7; border-radius: 10px; background: #f6fcf8; }
      .personnel-qr-code { display: grid; min-height: 220px; place-items: center; padding: 10px; border: 1px solid #e0e9e3; border-radius: 8px; background: #fff; }
      .personnel-qr-code canvas, .personnel-qr-code img { max-width: 100%; height: auto; }
      .personnel-qr-result h3 { margin: 0 0 8px; color: #082a56; }
      .personnel-qr-result p { line-height: 1.55; }
      .personnel-qr-result__actions { display: flex; flex-wrap: wrap; gap: 10px; }
      @media (max-width: 650px) {
        .personnel-service-panel { padding: 18px; }
        .personnel-application-form { grid-template-columns: 1fr; }
        .personnel-application-form .full-width, .personnel-application-form__controls { grid-column: auto; }
        .personnel-qr-result { grid-template-columns: 1fr; }
        .personnel-qr-code { width: 220px; max-width: 100%; }
      }
    `;
    document.head.append(style);
  }

  function loadQrLibrary() {
    if (window.QRCode) return Promise.resolve();
    if (qrLibraryPromise) return qrLibraryPromise;
    qrLibraryPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-lnhs-qrcode]');
      if (existing) {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', () => reject(new Error('QR generation library could not be loaded.')), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
      script.async = true;
      script.dataset.lnhsQrcode = 'true';
      script.onload = resolve;
      script.onerror = () => reject(new Error('QR generation library could not be loaded. Check your connection and try again.'));
      document.head.append(script);
    });
    return qrLibraryPromise;
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function buildView(root) {
    root.innerHTML = `
      <div class="personnel-service-panel">
        <p class="personnel-service-intro">Choose an option to submit a personnel application.</p>
        <div class="personnel-service-actions" aria-label="Personnel Services options">
          <button type="button" class="personnel-service-button primary" data-open-application>Application</button>
          <a class="personnel-service-button" href="#personnel-list">Personnel directory</a>
        </div>
        <section class="personnel-service-subview" data-view="application" hidden aria-label="Application options">
          <h3>Choose application type</h3>
          <div class="personnel-service-types">${APP_TYPES.map(type => `<button class="personnel-type-button" type="button" data-application-type="${escapeHtml(type)}" aria-pressed="false">${escapeHtml(type)}</button>`).join('')}</div>
          <div data-form-host></div>
          <div data-result-host></div>
        </section>
      </div>
    `;
    root.querySelector('[data-open-application]').addEventListener('click', event => {
      const applicationView = root.querySelector('[data-view="application"]');
      applicationView.hidden = false;
      event.currentTarget.setAttribute('aria-expanded', 'true');
    });
    root.querySelectorAll('[data-application-type]').forEach(button => {
      button.addEventListener('click', () => {
        root.querySelectorAll('[data-application-type]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
        showApplicationForm(root, button.dataset.applicationType);
      });
    });
  }

  function showApplicationForm(root, type) {
    const formHost = root.querySelector('[data-form-host]');
    const resultHost = root.querySelector('[data-result-host]');
    resultHost.replaceChildren();
    formHost.innerHTML = `
      <form class="personnel-application-form" novalidate>
        <label>Type<input name="type" value="${escapeHtml(type)}" ${type === 'Others' ? '' : 'readonly'} required maxlength="80" ${type === 'Others' ? 'placeholder="Enter application type"' : ''}></label>
        <label>Name<input name="name" autocomplete="name" required maxlength="120"></label>
        <label>Position<input name="position" required maxlength="120"></label>
        <label>Inclusive Date(s)<input name="dates" placeholder="e.g. 06/10/2026 - 06/12/2026" required maxlength="100"></label>
        <label class="full-width">Remarks<textarea name="remarks" maxlength="500" placeholder="Add details or remarks"></textarea></label>
        <div class="personnel-application-form__controls">
          <button class="personnel-service-submit" type="submit">Generate QR code</button>
          <button class="personnel-service-back" type="button" data-back-to-types>Back to application types</button>
          <p class="personnel-service-error" role="alert" aria-live="polite"></p>
        </div>
      </form>
    `;
    const form = formHost.querySelector('form');
    form.elements.name.focus();
    formHost.querySelector('[data-back-to-types]').addEventListener('click', () => {
      formHost.replaceChildren();
      resultHost.replaceChildren();
      root.querySelectorAll('[data-application-type]').forEach(option => option.setAttribute('aria-pressed', 'false'));
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const error = form.querySelector('[role="alert"]');
      error.textContent = '';
      const details = Object.fromEntries(new FormData(form).entries());
      for (const requiredField of ['type', 'name', 'position', 'dates']) {
        if (!String(details[requiredField] || '').trim()) {
          error.textContent = `Please complete the ${requiredField === 'dates' ? 'Inclusive Date(s)' : requiredField} field.`;
          form.elements[requiredField].focus();
          return;
        }
      }
      const request = {
        type: details.type.trim(),
        name: details.name.trim(),
        position: details.position.trim(),
        dates: details.dates.trim(),
        remarks: details.remarks.trim(),
        createdAt: new Date().toISOString()
      };
      try {
        await loadQrLibrary();
        renderQrResult(resultHost, request);
        form.querySelector('button[type="submit"]').disabled = true;
      } catch (qrError) {
        error.textContent = qrError.message;
      }
    });
  }

  function renderQrResult(host, request) {
    const folderUrl = SHAREPOINT_FOLDERS[request.type];
    host.innerHTML = `
      <div class="personnel-qr-result" role="status">
        <div class="personnel-qr-code" data-qr-code aria-label="QR code for the application"></div>
        <div>
          <h3>Application QR code ready</h3>
          <p>Complete the form, attach the QR code, and submit the soft copy to the AO II.</p>
          <p><strong>Application:</strong> ${escapeHtml(request.type)}<br><strong>Name:</strong> ${escapeHtml(request.name)}<br><strong>Position:</strong> ${escapeHtml(request.position)}<br><strong>Inclusive Date(s):</strong> ${escapeHtml(request.dates)}<br><strong>Remarks:</strong> ${escapeHtml(request.remarks || '—')}</p>
          <div class="personnel-qr-result__actions">
            <button type="button" class="personnel-qr-download" data-download-qr>Download QR code</button>
            ${folderUrl ? `<a class="personnel-continue-link" href="${folderUrl}" target="_blank" rel="noopener noreferrer">Continue to ${escapeHtml(request.type)} folder</a>` : ''}
          </div>
        </div>
      </div>
    `;
    const qrContainer = host.querySelector('[data-qr-code]');
    const qrPayload = JSON.stringify({
      type: request.type,
      name: request.name,
      position: request.position,
      inclusiveDates: request.dates,
      remarks: request.remarks
    });
    new window.QRCode(qrContainer, { text: qrPayload, width: 200, height: 200, correctLevel: window.QRCode.CorrectLevel.M });
    host.querySelector('[data-download-qr]').addEventListener('click', () => downloadQr(qrContainer, request));
  }

  function downloadQr(container, request) {
    const canvas = container.querySelector('canvas');
    const image = container.querySelector('img');
    const dataUrl = canvas?.toDataURL('image/png') || image?.src;
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `LNHS-${request.type.replace(/[^a-z0-9]+/gi, '-')}-QR.png`;
    document.body.append(link);
    link.click();
    link.remove();
  }

  function initialize() {
    const root = document.getElementById('personnel-services-app');
    if (!root) return;
    addStyles();
    buildView(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
