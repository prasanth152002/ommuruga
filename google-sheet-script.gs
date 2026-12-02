/**
 * Receives sign-ups from the Muruganey Thunai website and adds each one
 * as a new row in the "Visitors" tab of the Google Sheet this script is attached to.
 *
 * Setup: see README.md. In short: open your Sheet, choose Extensions > Apps Script,
 * paste this file, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone) and copy the web app URL into app.js.
 */

var TAB_NAME = "Visitors";
var HEADERS = ["Received at", "Name", "Phone", "Town or city", "Consent", "Browser language"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      clean_(data.name, 80),
      clean_(data.phone, 20),
      clean_(data.place, 80),
      data.consent === true ? "yes" : "no",
      clean_(data.lang, 20)
    ]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

/* Opening the web app URL in a browser shows this, which is a quick way to check it is live. */
function doGet() {
  return ContentService.createTextOutput("Muruganey Thunai sign-up endpoint is running.");
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(TAB_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

/* Trims, caps the length, and stops a value from being run as a formula. */
function clean_(value, max) {
  var s = String(value == null ? "" : value).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
