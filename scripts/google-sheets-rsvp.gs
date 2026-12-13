const RSVP_HEADERS = ["Antwort-ID", "Eingang", "Rückmeldung", "Person", "Name", "Essenswunsch"];
const RSVP_DIETS = ["", "Keine besonderen Wünsche", "Vegetarisch", "Vegan"];

class RsvpSetupError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function configureRsvp() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Open Apps Script from the destination spreadsheet.");

  const properties = PropertiesService.getScriptProperties();
  withRsvpLock_(() => {
    prepareRsvpTab_(SpreadsheetApp.openById(spreadsheet.getId()), properties);
    SpreadsheetApp.flush();
    properties.setProperty("RSVP_SPREADSHEET_ID", spreadsheet.getId());
  });
  console.log("RSVP setup complete. The response tab is ready.");
}

function doPost(event) {
  let submission;
  try {
    submission = parseRsvp_(event.postData.contents);
  } catch {
    return rsvpJson_({ ok: false, error: "invalid_response" });
  }

  try {
    saveRsvp_(submission);
    return rsvpJson_({ ok: true, id: submission.id });
  } catch (error) {
    console.error("RSVP could not be saved", error.message);
    const code = error instanceof RsvpSetupError ? error.code : "storage_unavailable";
    return rsvpJson_({ ok: false, error: code });
  }
}

function parseRsvp_(body) {
  if (typeof body !== "string" || body.length > 16000) throw new Error("Invalid request body");

  const { id, attendance, guests } = JSON.parse(body);
  if (
    typeof id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id) ||
    (attendance !== "yes" && attendance !== "no") ||
    !Array.isArray(guests) || guests.length === 0 || (attendance === "no" && guests.length !== 1)
  ) {
    throw new Error("Invalid response");
  }

  return {
    id: id.toLowerCase(),
    attendance,
    guests: guests.map(({ name, diet }) => {
      if (typeof name !== "string" || !name.trim() || !RSVP_DIETS.includes(diet)) {
        throw new Error("Invalid guest");
      }

      return { name: name.trim(), diet: attendance === "yes" ? diet : "" };
    }),
  };
}

function saveRsvp_({ id, attendance, guests }) {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = properties.getProperty("RSVP_SPREADSHEET_ID");
  if (!spreadsheetId) {
    throw new RsvpSetupError("spreadsheet_not_configured", "Run configureRsvp in the Apps Script editor.");
  }

  withRsvpLock_(() => {
    let spreadsheet;
    try {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } catch (error) {
      throw new RsvpSetupError("spreadsheet_unavailable", error.message);
    }

    const tab = prepareRsvpTab_(spreadsheet, properties);
    const lastRow = tab.getLastRow();
    if (lastRow > 1 && tab.getRange(2, 1, lastRow - 1, 1).createTextFinder(id).matchEntireCell(true).findNext()) {
      return;
    }

    const received = new Date();
    const rows = guests.map(({ name, diet }, index) => [
      id,
      received,
      attendance === "yes" ? "Zusage" : "Absage",
      index + 1,
      // The leading apostrophe stores the name as text, even when it starts with '='.
      "'" + name,
      diet,
    ]);
    const firstRow = Math.max(lastRow + 1, 2);
    const extraRows = firstRow + rows.length - 1 - tab.getMaxRows();
    if (extraRows > 0) tab.insertRowsAfter(tab.getMaxRows(), extraRows);

    tab.getRange(firstRow, 1, rows.length, RSVP_HEADERS.length).setValues(rows);
    SpreadsheetApp.flush();
  });
}

function prepareRsvpTab_(spreadsheet, properties) {
  const tabName = properties.getProperty("RSVP_SHEET_NAME") || "RSVP";
  const tab = spreadsheet.getSheetByName(tabName) || spreadsheet.insertSheet(tabName);
  const header = tab.getRange(1, 1, 1, RSVP_HEADERS.length);

  if (tab.getLastRow() === 0) {
    header.setValues([RSVP_HEADERS]);
  } else if (header.getValues()[0].some((value, index) => value !== RSVP_HEADERS[index])) {
    throw new RsvpSetupError("rsvp_tab_headers", "The RSVP tab has unexpected columns. Choose an empty tab for RSVP_SHEET_NAME.");
  }

  return tab;
}

function withRsvpLock_(callback) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    callback();
  } finally {
    lock.releaseLock();
  }
}

function rsvpJson_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
