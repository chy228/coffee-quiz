/**
 * Coffee Quiz - Google Apps Script
 * Deploy as web app (Execute as: Me, Who has access: Anyone with the link).
 * Set script property PASS_THRESHOLD (e.g. 6) in Project Settings > Script properties.
 */

var SHEET_QUESTIONS = 'Questions';
var SHEET_RESPONSES = 'Responses';

function doGet(e) {
  var mode = (e && e.parameter && e.parameter.mode) ? String(e.parameter.mode).toLowerCase() : '';
  if (mode === 'questions') return handleGetQuestions_(e);
  return ContentService.createTextOutput('{}').setMimeType(ContentService.MimeType.JSON);
}

function handleGetQuestions_(e) {
  var count = Number(e.parameter.count || '10');
  var ss = SpreadsheetApp.getActive();
  var sheet = ss.getSheetByName(SHEET_QUESTIONS);
  if (!sheet) return ContentService.createTextOutput(JSON.stringify({ questions: [] })).setMimeType(ContentService.MimeType.JSON);
  var values = sheet.getDataRange().getValues();
  var rows = values.slice(1);
  if (rows.length === 0) return ContentService.createTextOutput(JSON.stringify({ questions: [] })).setMimeType(ContentService.MimeType.JSON);
  if (count > rows.length) count = rows.length;

  var indices = [];
  for (var i = 0; i < rows.length; i++) indices.push(i);
  shuffle_(indices);
  indices = indices.slice(0, count);

  var questions = indices.map(function (idx) {
    var r = rows[idx];
    return {
      questionNumber: r[0],
      text: r[1],
      options: { A: r[2], B: r[3], C: r[4], D: r[5] }
    };
  });

  return ContentService.createTextOutput(JSON.stringify({ questions: questions }))
    .setMimeType(ContentService.MimeType.JSON);
}

function shuffle_(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
}

function doPost(e) {
  var body = JSON.parse(e.postData.contents);
  if ((body.mode || '').toLowerCase() === 'submit') return handleSubmit_(body);
  return ContentService.createTextOutput('{}').setMimeType(ContentService.MimeType.JSON);
}

function handleSubmit_(payload) {
  var id = payload.id;
  var answers = payload.answers || [];

  var ss = SpreadsheetApp.getActive();
  var qSheet = ss.getSheetByName(SHEET_QUESTIONS);
  var qValues = qSheet.getDataRange().getValues();
  var qRows = qValues.slice(1);

  var answerMap = {};
  for (var qi = 0; qi < qRows.length; qi++) {
    var r = qRows[qi];
    answerMap[r[0]] = r[6];
  }

  var score = 0;
  var incorrectQuestions = [];
  for (var ai = 0; ai < answers.length; ai++) {
    var a = answers[ai];
    if (String(answerMap[a.questionNumber]) === String(a.choice)) {
      score++;
    } else {
      incorrectQuestions.push(a.questionNumber);
    }
  }

  var PASS_THRESHOLD = Number(PropertiesService.getScriptProperties().getProperty('PASS_THRESHOLD') || '0');
  var isPass = score >= PASS_THRESHOLD;

  var resSheet = ss.getSheetByName(SHEET_RESPONSES);
  if (!resSheet) return ContentService.createTextOutput(JSON.stringify({ error: 'Responses sheet not found' })).setMimeType(ContentService.MimeType.JSON);
  var lastRow = resSheet.getLastRow();
  var resValues = lastRow >= 1 ? resSheet.getRange(1, 1, lastRow, 7).getValues() : [];
  var rows = resValues.slice(1);

  var rowIndex = -1;
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === String(id)) { rowIndex = i + 2; break; }
  }

  var attempts, totalScore, highestScore, firstClearScore, clearCount;
  if (rowIndex === -1) {
    attempts = 1;
    totalScore = score;
    highestScore = score;
    firstClearScore = isPass ? score : '';
    clearCount = isPass ? 1 : 0;
    rowIndex = lastRow + 1;
    resSheet.getRange(rowIndex, 1, 1, 7).setValues([[id, attempts, totalScore, highestScore, firstClearScore, clearCount, new Date()]]);
  } else {
    var row = resSheet.getRange(rowIndex, 1, rowIndex, 7).getValues()[0];
    attempts = (row[1] || 0) + 1;
    totalScore = (row[2] || 0) + score;
    highestScore = Math.max(row[3] || 0, score);
    firstClearScore = row[4];
    clearCount = row[5] || 0;
    if (!firstClearScore && isPass) firstClearScore = score;
    if (isPass) clearCount++;
    resSheet.getRange(rowIndex, 1, 1, 7).setValues([[id, attempts, totalScore, highestScore, firstClearScore, clearCount, new Date()]]);
  }

  var latestPlayTime = new Date();
  var response = {
    score: score,
    isPass: isPass,
    passThreshold: PASS_THRESHOLD,
    attempts: attempts,
    totalScore: totalScore,
    highestScore: highestScore,
    clearCount: clearCount,
    incorrectQuestions: incorrectQuestions,
    latestPlayTime: latestPlayTime.toISO ? latestPlayTime.toISOString() : latestPlayTime.toString()
  };

  return ContentService.createTextOutput(JSON.stringify(response)).setMimeType(ContentService.MimeType.JSON);
}
