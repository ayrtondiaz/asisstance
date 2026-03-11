// ============================================================
// INSTRUCCIONES:
// Hojas necesarias (pestanas):
//   students    → id | name | dni | email | createdAt
//   attendance  → subject | date | dnis
//   grades      → subject | dni | field | value
//   codes       → subject | code | expiresAt
// ============================================================

function doGet(e) {
  var action = e.parameter.action;
  var data = e.parameter.data ? JSON.parse(e.parameter.data) : null;
  var result;

  try {
    switch (action) {
      case "getStudents":    result = getStudents(); break;
      case "saveStudents":   result = saveStudents(data); break;
      case "getAttendance":  result = getAttendance(); break;
      case "saveAttendance": result = saveAttendance(data); break;
      case "getGrades":      result = getGrades(); break;
      case "saveGrades":     result = saveGrades(data); break;
      case "getCodes":       result = getCodes(); break;
      case "saveCodes":      result = saveCodes(data); break;
      default: result = { error: "Accion no valida" };
    }
  } catch (err) {
    result = { error: err.toString() };
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

// --- STUDENTS ---
function getStudents() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("students");
  var data = sheet.getDataRange().getValues();
  var students = [];
  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      students.push({
        id: data[i][0].toString(),
        name: data[i][1],
        dni: data[i][2].toString(),
        email: data[i][3] || "",
        createdAt: data[i][4]
      });
    }
  }
  return { ok: true, data: students };
}

function saveStudents(students) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("students");
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).clearContent();
  }
  for (var i = 0; i < students.length; i++) {
    var st = students[i];
    sheet.getRange(i + 2, 1, 1, 5).setValues([[st.id, st.name, st.dni, st.email || "", st.createdAt]]);
  }
  return { ok: true };
}

// --- ATTENDANCE (nested: { subject: { date: [dnis] } }) ---
function getAttendance() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("attendance");
  var data = sheet.getDataRange().getValues();
  var attendance = {};
  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      var subj = data[i][0].toString();
      var date = data[i][1].toString();
      var dnis = data[i][2] ? data[i][2].toString().split(",") : [];
      if (!attendance[subj]) attendance[subj] = {};
      attendance[subj][date] = dnis;
    }
  }
  return { ok: true, data: attendance };
}

function saveAttendance(attendance) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("attendance");
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).clearContent();
  }
  var row = 2;
  var subjects = Object.keys(attendance);
  for (var i = 0; i < subjects.length; i++) {
    var subj = subjects[i];
    var dates = Object.keys(attendance[subj]);
    for (var j = 0; j < dates.length; j++) {
      var dnis = attendance[subj][dates[j]].join(",");
      sheet.getRange(row, 1, 1, 3).setValues([[subj, dates[j], dnis]]);
      row++;
    }
  }
  return { ok: true };
}

// --- GRADES (nested: { subject: { dni: { field: value } } }) ---
function getGrades() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("grades");
  var data = sheet.getDataRange().getValues();
  var grades = {};
  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      var subj = data[i][0].toString();
      var dni = data[i][1].toString();
      var field = data[i][2];
      var value = data[i][3];
      if (!grades[subj]) grades[subj] = {};
      if (!grades[subj][dni]) grades[subj][dni] = {};
      grades[subj][dni][field] = value === "" || value === null ? null : Number(value);
    }
  }
  return { ok: true, data: grades };
}

function saveGrades(grades) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("grades");
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 4).clearContent();
  }
  var row = 2;
  var subjects = Object.keys(grades);
  for (var i = 0; i < subjects.length; i++) {
    var subj = subjects[i];
    var dnis = Object.keys(grades[subj]);
    for (var j = 0; j < dnis.length; j++) {
      var dni = dnis[j];
      var fields = Object.keys(grades[subj][dni]);
      for (var k = 0; k < fields.length; k++) {
        var val = grades[subj][dni][fields[k]];
        sheet.getRange(row, 1, 1, 4).setValues([[subj, dni, fields[k], val !== null ? val : ""]]);
        row++;
      }
    }
  }
  return { ok: true };
}

// --- CODES (active codes per subject: { subject: { code, expiresAt } | null }) ---
function getCodes() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("codes");
  var data = sheet.getDataRange().getValues();
  var codes = {};
  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      var subj = data[i][0].toString();
      codes[subj] = {
        code: data[i][1].toString(),
        expiresAt: data[i][2].toString()
      };
    }
  }
  return { ok: true, data: codes };
}

function saveCodes(codes) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("codes");
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).clearContent();
  }
  var row = 2;
  var subjects = Object.keys(codes);
  for (var i = 0; i < subjects.length; i++) {
    var subj = subjects[i];
    if (codes[subj]) {
      sheet.getRange(row, 1, 1, 3).setValues([[subj, codes[subj].code, codes[subj].expiresAt]]);
      row++;
    }
  }
  return { ok: true };
}
