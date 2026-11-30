const ALLOWED_FOLDERS = new Set([
  '1DtkOs-KC6B-mJgvcbTnj1Q99Gb0Vb6UQ', // hero background
  '1-hO-krsNNvx6n6vYiamxVI82Z2KRKnAy', // services carousel
  '17Wzekq1QpqNhRB7rhMdZxxhhNAeWeB1Y' // updates carousel
]);

function doGet(e) {
  const params = (e && e.parameter) || {};
  const callback = params.callback || '';

  // JSONP is needed because the static GitHub Pages site calls this endpoint cross-origin.
  // Restrict callback to a plain JavaScript identifier to prevent script injection.
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput('Invalid or missing callback parameter.')
      .setMimeType(ContentService.MimeType.TEXT);
  }

  try {
    const folderId = params.folder || '';
    if (!ALLOWED_FOLDERS.has(folderId)) {
      throw new Error('Unrecognized Drive folder. Check the folder IDs configured for this site.');
    }

    const folder = DriveApp.getFolderById(folderId);
    const action = params.action || 'list';
    let result;

    if (action === 'list') {
      const files = [];
      const iterator = folder.getFiles();
      while (iterator.hasNext()) {
        const file = iterator.next();
        if (file.getMimeType().startsWith('image/')) {
          files.push({
            id: file.getId(),
            name: file.getName(),
            mimeType: file.getMimeType()
          });
        }
      }
      result = { ok: true, files: files };
    } else if (action === 'image') {
      const fileId = params.id || '';
      if (!fileId) throw new Error('Missing image ID.');

      // Only serve an image that is a direct child of one of the allowlisted folders.
      let file = null;
      const iterator = folder.getFiles();
      while (iterator.hasNext()) {
        const candidate = iterator.next();
        if (candidate.getId() === fileId && candidate.getMimeType().startsWith('image/')) {
          file = candidate;
          break;
        }
      }
      if (!file) throw new Error('Image not found in the selected folder.');

      const blob = file.getBlob();
      result = {
        ok: true,
        mimeType: blob.getContentType() || file.getMimeType(),
        data: Utilities.base64Encode(blob.getBytes())
      };
    } else {
      throw new Error('Unsupported action. Use "list" or "image".');
    }

    return jsonp(callback, result);
  } catch (error) {
    return jsonp(callback, {
      ok: false,
      error: error && error.message ? error.message : String(error)
    });
  }
}

function jsonp(callback, payload) {
  return ContentService.createTextOutput(callback + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
