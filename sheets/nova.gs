/**
 * NovaCopilot för Google Sheets (Apache 2.0). Klistra in under Tillägg > Apps Script.
 * =NOVA_ANSWER("eu:gdpr"; "33")  =NOVA_RISK("eu:ai-act"; "9")  =NOVA_CHANGE("eu:dora"; "19")
 * Läser NovaCopilot Intelligence Schema v1 som CSV. Source: NovaCopilot.
 */
var NOVA_API = "https://legal.exploreworldai.com/api/public/v1/intelligence/";

function novaFetch_(dimension, regulation, article) {
  var url = NOVA_API + dimension + "?regulation=" + encodeURIComponent(regulation) + "&article=" + encodeURIComponent(article) + "&format=csv";
  var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { "User-Agent": "NovaOpenAgent/sheets" } });
  if (res.getResponseCode() !== 200) return [["NOT_FOUND"]];
  return Utilities.parseCsv(res.getContentText());
}

/** Hela svaret, en rad per krav. @customfunction */
function NOVA_ANSWER(regulation, article) { return novaFetch_("answer", regulation, article); }
/** Risknivå och poäng. @customfunction */
function NOVA_RISK(regulation, article) {
  var rows = novaFetch_("risk", regulation, article);
  if (rows.length < 2) return "NOT_FOUND";
  var h = rows[0];
  return [[rows[1][h.indexOf("risk_level")], Number(rows[1][h.indexOf("risk_score")])]];
}
/** Status för förändringsbevakning. @customfunction */
function NOVA_CHANGE(regulation, article) {
  var rows = novaFetch_("change", regulation, article);
  return rows.length < 2 ? "NOT_FOUND" : rows[1][rows[0].indexOf("status")];
}
