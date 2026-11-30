# Google Drive carousel setup

The School Services and Recent Updates carousels read image files from separate Google Drive folders through a Google Apps Script web app. The Drive folders do not need to be shared publicly.

## Important privacy note

The Apps Script web app must run as the developer and be reachable by the public portal. Since the portal itself is public, images displayed by the portal can also be retrieved by its visitors. The Drive folders and files remain private in Drive, but this does not keep carousel image contents private from portal visitors. Do not put sensitive images in these folders. No Google API key or credential is embedded in the website.

## Deploy the Drive service

1. Sign in to the Google account that owns or can access both Drive folders.
2. Create a project at [Google Apps Script](https://script.google.com/).
3. Copy `google-apps-script/Code.gs` into the project and save it.
4. In **Deploy → New deployment**, select **Web app**.
5. Set **Execute as** to **Me** so Drive access uses the developer's authorization.
6. Set access to **Anyone** so the public GitHub Pages website can call the endpoint. This does not make the Drive folders public, but it does allow website visitors to retrieve the images the service returns.
7. Deploy, authorize the requested Drive access, and copy the web app URL ending in `/exec`.
8. In `script.js`, replace `PASTE_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL and commit the change.

If the Apps Script code changes later, create a new deployment version or edit the existing deployment to use the new version.

## Add or change images

Put image files directly in the corresponding folder:

- School Services: `1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy`
- Recent Updates: `17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y`

The carousels list the current folder contents when the page loads. Adding, removing, or renaming an image is reflected after a page reload. Images are ordered by filename. The service returns image data only for the currently displayed slide and caches it in that page session.
