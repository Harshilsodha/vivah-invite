/**
 * Vivah Wedding Stories — Google Apps Script Backend
 * -------------------------------------------------
 * 1. Saves RSVP submissions sent as `text/plain` JSON (upsert by mobile number).
 * 2. Protects against bots using a hidden `website` honeypot field.
 * 3. Automatically creates a live `Summary` tab with headcounts per function
 *    and food preference for the caterer.
 * 4. Public `GET ?action=blessings` returns ONLY `name` and `message` for rows
 *    where Status is marked `approved` (never phone numbers or guest list).
 */

var RSVP_SHEET = 'RSVP';
var SUMMARY_SHEET = 'Summary';
var FUNCTIONS = ['mehendi', 'haldi', 'sangeet', 'wedding', 'reception'];

function getOrCreateSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rsvp = ss.getSheetByName(RSVP_SHEET);
  if (!rsvp) {
    rsvp = ss.insertSheet(RSVP_SHEET);
    rsvp.appendRow([
      'Timestamp',
      'Name',
      'Phone',
      'Attending',
      'Adults',
      'Children',
      'TotalGuests',
      'Functions',
      'Food',
      'Message',
      'BlessingStatus', // Mark as "approved" to show on Blessings Wall
      'Language',
    ]);
    rsvp.setFrozenRows(1);
    rsvp.getRange('A1:L1').setFontWeight('bold');
  }

  var summary = ss.getSheetByName(SUMMARY_SHEET);
  if (!summary) {
    summary = ss.insertSheet(SUMMARY_SHEET);
    buildSummaryTab(summary);
  }
  return { rsvp: rsvp, summary: summary };
}

function buildSummaryTab(sheet) {
  sheet.clear();
  var rows = [
    ['WEDDING RSVP SUMMARY (FOR FAMILY & CATERER)', ''],
    ['', ''],
    ['Metric', 'Count'],
    ['Total Families Replied', '=COUNTA(RSVP!B2:B)'],
    ['Attending Families (Yes)', '=COUNTIF(RSVP!D2:D,"Yes")'],
    ['Declined Families (No)', '=COUNTIF(RSVP!D2:D,"No")'],
    ['Total Adults (Attending)', '=SUMIF(RSVP!D2:D,"Yes",RSVP!E2:E)'],
    ['Total Children (Attending)', '=SUMIF(RSVP!D2:D,"Yes",RSVP!F2:F)'],
    ['TOTAL HEADCOUNT', '=SUMIF(RSVP!D2:D,"Yes",RSVP!G2:G)'],
    ['', ''],
    ['HEADCOUNT PER FUNCTION', 'Total Guests'],
    ['Mehendi', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!H2:H,"*mehendi*")'],
    ['Haldi', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!H2:H,"*haldi*")'],
    ['Sangeet', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!H2:H,"*sangeet*")'],
    ['Wedding', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!H2:H,"*wedding*")'],
    ['Reception', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!H2:H,"*reception*")'],
    ['', ''],
    ['FOOD PREFERENCE (ATTENDING GUESTS)', 'Total Guests'],
    ['Veg', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!I2:I,"veg")'],
    ['Jain', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!I2:I,"jain")'],
    ['Other', '=SUMIFS(RSVP!G2:G,RSVP!D2:D,"Yes",RSVP!I2:I,"other")'],
    ['', ''],
    ['APPROVED BLESSINGS COUNT', '=COUNTIF(RSVP!K2:K,"approved")'],
  ];
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
  sheet.getRange('A1:B1').setFontWeight('bold').setFontSize(12);
  sheet.getRange('A3:B3').setFontWeight('bold');
  sheet.getRange('A9:B9').setFontWeight('bold');
  sheet.getRange('A11:B11').setFontWeight('bold');
  sheet.getRange('A18:B18').setFontWeight('bold');
  sheet.autoResizeColumns(1, 2);
}

function normalizePhone(raw) {
  return String(raw || '').replace(/\D/g, '').slice(-10);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var body = JSON.parse((e.postData && e.postData.contents) || '{}');

    // Honeypot spam trap: ignore bots silently
    if (body.website && String(body.website).trim() !== '') {
      return jsonOut({ ok: true });
    }

    var name = String(body.name || '').trim();
    var phoneDigits = normalizePhone(body.phone);
    if (!name || phoneDigits.length < 8) {
      return jsonOut({ ok: false, error: 'invalid_input' });
    }

    var attending = body.attending === 'Yes' ? 'Yes' : 'No';
    var adults = attending === 'Yes' ? Math.max(0, Number(body.adults) || 0) : 0;
    var children = attending === 'Yes' ? Math.max(0, Number(body.children) || 0) : 0;
    var totalGuests = adults + children;
    var functionsList = Array.isArray(body.functions)
      ? body.functions.map(function (f) { return String(f).toLowerCase(); }).filter(function (f) { return FUNCTIONS.indexOf(f) >= 0; })
      : [];
    var food = attending === 'Yes' ? String(body.food || 'veg').toLowerCase() : 'none';
    var message = String(body.message || '').trim().slice(0, 1000);
    var lang = String(body.lang || 'gu');

    var sheets = getOrCreateSheets();
    var rsvp = sheets.rsvp;
    var data = rsvp.getDataRange().getValues();

    var rowIndex = -1;
    var existingStatus = 'pending';
    for (var i = 1; i < data.length; i++) {
      if (normalizePhone(data[i][2]) === phoneDigits) {
        rowIndex = i + 1;
        existingStatus = String(data[i][10] || 'pending');
        break;
      }
    }

    var rowValues = [
      new Date(),
      name,
      "'" + phoneDigits, // store as text so Google Sheets keeps leading zeros
      attending,
      adults,
      children,
      totalGuests,
      functionsList.join(','),
      food,
      message,
      existingStatus, // keep approved status if family already approved it
      lang,
    ];

    if (rowIndex > 0) {
      rsvp.getRange(rowIndex, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      rsvp.appendRow(rowValues);
    }

    return jsonOut({ ok: true, updated: rowIndex > 0 });
  } catch (err) {
    return jsonOut({ ok: false, error: 'server_error' });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Public read endpoint: returns ONLY approved `{ name, message }` entries.
 * Strictly NEVER exposes phone numbers, counts, or guest list.
 */
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || '';
  if (action !== 'blessings') {
    return jsonOut({ ok: true, info: 'Vivah RSVP API ready' });
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rsvp = ss.getSheetByName(RSVP_SHEET);
  if (!rsvp) return jsonOut([]);

  var data = rsvp.getDataRange().getValues();
  var out = [];
  for (var i = 1; i < data.length; i++) {
    var name = String(data[i][1] || '').trim();
    var message = String(data[i][9] || '').trim();
    var status = String(data[i][10] || '').trim().toLowerCase();
    if (status === 'approved' && name && message) {
      out.push({ name: name, message: message });
    }
  }
  return jsonOut(out.reverse());
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run once manually in Apps Script Editor to initialize tabs immediately */
function setupSheets() {
  getOrCreateSheets();
}
