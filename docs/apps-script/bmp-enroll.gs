/**
 * BMP enrollment form receiver (Google Apps Script, bound to a Google Sheet).
 * Deploy: Extensions > Apps Script > paste > Deploy > New deployment > Web app,
 * Execute as: Me, Who has access: Anyone. Put the /exec URL in NEXT_PUBLIC_BMP_APPS_SCRIPT_URL.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Header row grows as new keys appear, so form changes never drop fields.
    let headers = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    if (!headers.length) headers = ["timestamp"];
    Object.keys(data).forEach(function (k) {
      if (headers.indexOf(k) === -1) headers.push(k);
    });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

    data.timestamp = new Date();
    sheet.appendRow(headers.map(function (h) { return data[h] !== undefined ? data[h] : ""; }));

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
