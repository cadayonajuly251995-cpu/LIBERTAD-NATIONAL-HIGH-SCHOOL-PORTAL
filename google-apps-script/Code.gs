// Google Apps Script web app backend for the portal's Drive image carousels.
// Install this file in a Google Apps Script project owned by the developer.
// The folder contents remain private in Drive; the web app reads them as its owner.
// IMPORTANT: since the portal is public, anyone who can access the portal can also
// retrieve the images that the carousel displays through this endpoint.

const CAROUSEL_FOLDERS = Object.freeze({
  services: '1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy',
  updates: '17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y'
});

function doGet(event) {
  const callback = String(event.parameter.callback || '');
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback.').setMimeType(ContentService.MimeType.TEXT);
  }

  try {
    const folderKey = String(event.parameter.folder || '');
    const folderId = CAROUSEL_FOLDERS[folderKey];
    if (!folderId) throw new Error('Unknown image folder.');

    const action = String(event.parameter.action || '');
    let result;
    if (action === 'list') {
      result = listImages_(folderId);
    } else if (action === 'image') {
      result = getImage_(folderId, String(event.parameter.id || ''));
    } else {
      throw new Error('Unknown request.');
    }

    return jsonp_(callback, { ok: true, ...result });
  } catch (error) {
    return jsonp_(callback, { ok: false, error: error.message || 'Drive request failed.' });
  }
}

function listImages_(folderId) {
  const folder = DriveApp.getFolderById(folderId);
  const iterator = folder.getFiles();
  const files = [];
  while (iterator.hasNext()) {
    const file = iterator.next();
    const mimeType = file.getMimeType();
    if (mimeType && mimeType.indexOf('image/') === 0) {
      files.push({ id: file.getId(), name: file.getName() });
    }
  }
  files.sort((a, b) => a.name.localeCompare(b.name));
  return { files };
}

function getImage_(folderId, fileId) {
  if (!fileId) throw new Error('Missing image ID.');
  const file = DriveApp.getFileById(fileId);
  const parents = file.getParents();
  let belongsToFolder = false;
  while (parents.hasNext()) {
    if (parents.next().getId() === folderId) {
      belongsToFolder = true;
      break;
    }
  }
  if (!belongsToFolder) throw new Error('Image is not in the requested carousel folder.');

  const blob = file.getBlob();
  const mimeType = blob.getContentType();
  if (!mimeType || mimeType.indexOf('image/') !== 0) throw new Error('The selected file is not an image.');
  return {
    mimeType,
    data: Utilities.base64Encode(blob.getBytes())
  };
}

function jsonp_(callback, payload) {
  const output = `${callback}(${JSON.stringify(payload)});`;
  return ContentService.createTextOutput(output).setMimeType(ContentService.MimeType.JAVASCRIPT);
}
