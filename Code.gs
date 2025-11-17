function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index");
}

const SPREADSHEET_ID = "1_bHkhRAlwdKTHnsTuufPTrxBGaid_9IgIbyE8B9gcQ0";

function getStores() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sh = ss.getSheetByName("stores");
  if (!sh) return [];
  const last = sh.getLastRow();
  if (last < 2) return [];
  const values = sh.getRange(2, 1, last - 1, 4).getValues();
  return values.map(function (r) {
    return {
      name: r[0],
      lat: Number(r[1]),
      lng: Number(r[2]),
      brand: r[3]
    };
  });
}

function getPopulation() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sh = ss.getSheetByName("population");
  if (!sh) return { byName: {}, min: 0, max: 0 };
  const last = sh.getLastRow();
  if (last < 2) return { byName: {}, min: 0, max: 0 };
  const values = sh.getRange(2, 1, last - 1, 5).getValues();
  const byName = {};
  let min = Infinity;
  let max = -Infinity;
  values.forEach(function (r) {
    const pref = r[1];
    const pop = Number(r[3]);
    if (!pref || !isFinite(pop)) return;
    const current = byName[pref] || 0;
    const total = current + pop;
    byName[pref] = total;
  });
  Object.keys(byName).forEach(function (k) {
    const v = byName[k];
    if (v < min) min = v;
    if (v > max) max = v;
  });
  if (!isFinite(min) || !isFinite(max)) {
    min = 0;
    max = 0;
  }
  return { byName: byName, min: min, max: max };
}

function getPrefecturesGeoJSON() {
  const html = HtmlService.createHtmlOutputFromFile("prefectures").getContent();
  return JSON.parse(html);
}

function runTestStores() {
  const stores = getStores();
  Logger.log("Stores count: " + stores.length);
  stores.slice(0, 5).forEach(function (s, i) {
    Logger.log(i + ": " + JSON.stringify(s));
  });
}

function runTestPopulation() {
  const pop = getPopulation();
  Logger.log("Population keys: " + Object.keys(pop.byName).length);
  Logger.log("Min: " + pop.min + ", Max: " + pop.max);
  const sample = Object.entries(pop.byName).slice(0, 5);
  sample.forEach(function (entry, i) {
    Logger.log(i + ": " + entry[0] + " = " + entry[1]);
  });
}
