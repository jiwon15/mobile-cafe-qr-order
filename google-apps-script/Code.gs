const SPREADSHEET_ID = "1lDMhY3bLF9Onx5MErPNJCohW8OEyxG6sIVlI7CSygEk";
const SHEET_NAME = "Orders";

function doPost(e) {
  const order = JSON.parse(e.postData.contents || "{}");
  const sheet = getOrdersSheet_();
  const itemsText = (order.items || [])
    .map((item) => `${item.name} ${item.quantity}잔`)
    .join(", ");

  sheet.appendRow([
    new Date(),
    order.receipt || "",
    order.status || "접수 완료",
    Number(order.total || 0),
    itemsText,
    JSON.stringify(order.items || []),
    order.memo || "",
    order.orderedAt || ""
  ]);

  return json_({ ok: true, receipt: order.receipt || "" });
}

function doGet(e) {
  const rows = getOrdersSheet_().getDataRange().getValues();
  const orders = rows.slice(1).filter((row) => row[1]).map((row) => ({
    orderedAt: row[7] || row[0],
    receipt: row[1],
    status: row[2],
    total: row[3],
    itemsText: row[4],
    items: safeJson_(row[5]),
    memo: row[6]
  }));

  const payload = { ok: true, orders };
  const callback = e.parameter.callback;
  if (callback) {
    return ContentService
      .createTextOutput(`${callback}(${JSON.stringify(payload)});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return json_(payload);
}

function authorize() {
  return getOrdersSheet_().getName();
}

function getOrdersSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error(`Missing sheet: ${SHEET_NAME}`);
  return sheet;
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function safeJson_(value) {
  try {
    return JSON.parse(value || "[]");
  } catch (error) {
    return [];
  }
}
