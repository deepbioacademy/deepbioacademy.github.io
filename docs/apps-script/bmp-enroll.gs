/**
 * BMP Cohort 04 enrollment receiver (Google Apps Script, bound to a Google Sheet).
 *
 * Setup:
 * 1. Create a Google Sheet > Extensions > Apps Script > replace Code.gs with this file > Save.
 * 2. Deploy > New deployment > type "Web app" > Execute as: Me > Who has access: Anyone > Deploy.
 * 3. Approve permissions, copy the /exec URL into Vercel as NEXT_PUBLIC_BMP_APPS_SCRIPT_URL, redeploy the site.
 * After editing this script: Deploy > Manage deployments > Edit > Version: New version (URL stays the same).
 */

const SHEET_NAME = "BMP Cohort 04";

// Columns staff care about come first; any other field the form sends is appended after these.
const COLUMNS = [
  "timestamp", "paymentStatus", "duplicateTrxId",
  "firstName", "lastName", "email", "phone",
  "bkashSender", "bkashTrxId", "paymentReference", "paymentAmountBDT",
  "university", "department", "year", "researchArea", "plans",
  "program", "cohort",
  "gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_();

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const newKeys = Object.keys(data).filter(function (k) { return headers.indexOf(k) === -1; });
    if (newKeys.length) {
      sheet.getRange(1, headers.length + 1, 1, newKeys.length).setValues([newKeys]);
      headers.push.apply(headers, newKeys);
    }

    const trxId = String(data.bkashTrxId || "").trim().toUpperCase();
    data.bkashTrxId = trxId;
    data.timestamp = new Date();
    data.paymentStatus = "Pending";
    data.duplicateTrxId = trxId && isDuplicateTrx_(sheet, headers, trxId) ? "YES - check" : "";

    sheet.appendRow(headers.map(function (h) { return clean_(data[h]); }));
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Open the /exec URL in a browser to confirm the deployment is live.
function doGet() {
  return json_({ ok: true, service: "BMP enrollment" });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    // Dropdown so staff can mark each payment after checking bKash.
    sheet.getRange(2, 2, sheet.getMaxRows() - 1, 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(["Pending", "Verified", "Rejected"], true).build()
    );
  }
  return sheet;
}

function isDuplicateTrx_(sheet, headers, trxId) {
  const col = headers.indexOf("bkashTrxId") + 1;
  const rows = sheet.getLastRow() - 1;
  if (!col || rows < 1) return false;
  return sheet.getRange(2, col, rows, 1).getValues().some(function (r) {
    return String(r[0]).toUpperCase() === trxId;
  });
}

// Keep user text as plain text: stops "+880..." becoming a number and "=..." becoming a formula.
function clean_(v) {
  if (v === undefined || v === null) return "";
  if (v instanceof Date) return v;
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
