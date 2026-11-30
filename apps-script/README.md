# Google Apps Script image service

`Code.gs` is the backend required by `script.js` to list and read images from the two configured Drive folders. The deployed Apps Script is external to this GitHub repository, so changing this file alone does not change the live web app.

## Install or update the web app

1. Open the Google Apps Script project that owns the web app URL currently configured in `script.js`.
2. Replace its server code with the contents of `Code.gs` and save.
3. In **Deploy → Manage deployments**, edit the existing web-app deployment and select **New version**. This usually preserves that deployment's URL. If you create a new deployment instead, copy its `/exec` URL into `DRIVE_API_URL` in the repository's `script.js`.
4. Set **Execute as** to the account that owns or can read the image folders. Set **Who has access** to **Anyone** so a public GitHub Pages site can call it without signing in.
5. Authorize the requested Google Drive access when prompted, then deploy the new version.
6. Open the `/exec` URL with `action=list`, one of the folder IDs in `Code.gs`, and a callback such as `callback=test`. A successful response starts with `test({"ok":true,"files":...});`. If it returns an error, the JSONP payload contains the specific reason.

The endpoint intentionally allows only the two folder IDs used by the site and only returns image files. Since the site is public, only put images in those folders that are appropriate for public display.
