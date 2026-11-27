import fs from "node:fs";
import path from "node:path";
import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const ROOT = process.cwd();
const STORAGE_DIR = path.join(ROOT, "storage", "products");
const SAMPLES_DIR = path.join(ROOT, "public", "samples");
const PREVIEWS_DIR = path.join(ROOT, "public", "previews");

fs.mkdirSync(STORAGE_DIR, { recursive: true });
fs.mkdirSync(SAMPLES_DIR, { recursive: true });
fs.mkdirSync(PREVIEWS_DIR, { recursive: true });

const FOREST = "FF243B2C";
const LIME = "FFC8F36A";
const SAGE = "FFE5ECD9";
const OFFWHITE = "FFF5F5EF";
const WHITE = "FFFFFFFF";
const BORDER_HEX = "FFCFD9C4";

function styleHeaderRow(row) {
  row.height = 26;
  row.eachCell((cell) => {
    cell.font = { name: "Calibri", size: 11, bold: true, color: { argb: OFFWHITE } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: FOREST } };
    cell.alignment = { vertical: "middle", horizontal: "left" };
    cell.border = {
      top: { style: "thin", color: { argb: BORDER_HEX } },
      bottom: { style: "thin", color: { argb: BORDER_HEX } },
      left: { style: "thin", color: { argb: BORDER_HEX } },
      right: { style: "thin", color: { argb: BORDER_HEX } },
    };
  });
}

function styleDataRows(sheet, startRow, endRow, altFill = true) {
  for (let r = startRow; r <= endRow; r += 1) {
    const row = sheet.getRow(r);
    row.height = 22;
    row.eachCell((cell) => {
      cell.font = { name: "Calibri", size: 10.5, color: { argb: FOREST } };
      if (altFill && r % 2 === 0) {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: SAGE } };
      } else {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: WHITE } };
      }
      cell.border = {
        top: { style: "thin", color: { argb: BORDER_HEX } },
        bottom: { style: "thin", color: { argb: BORDER_HEX } },
        left: { style: "thin", color: { argb: BORDER_HEX } },
        right: { style: "thin", color: { argb: BORDER_HEX } },
      };
      cell.alignment = { vertical: "middle" };
    });
  }
}

function addTitleBanner(sheet, title, subtitle, colSpan = 5) {
  sheet.mergeCells(1, 1, 1, colSpan);
  const titleCell = sheet.getCell(1, 1);
  titleCell.value = `SheetCraft — ${title}`;
  titleCell.font = { name: "Calibri", size: 16, bold: true, color: { argb: OFFWHITE } };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: FOREST } };
  titleCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  sheet.getRow(1).height = 34;

  sheet.mergeCells(2, 1, 2, colSpan);
  const subCell = sheet.getCell(2, 1);
  subCell.value = subtitle;
  subCell.font = { name: "Calibri", size: 10, italic: true, color: { argb: FOREST } };
  subCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
  subCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  sheet.getRow(2).height = 22;
}

async function generateMonthlyBudget() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";

  const dash = wb.addWorksheet("Budget Dashboard");
  dash.columns = [
    { width: 28 },
    { width: 16 },
    { width: 16 },
    { width: 16 },
    { width: 18 },
  ];
  addTitleBanner(dash, "Monthly Budget Planner", "Automated budget vs. actual variance and savings summary", 5);

  const header = dash.getRow(4);
  header.values = ["Category", "Planned ($)", "Actual ($)", "Variance ($)", "Status"];
  styleHeaderRow(header);

  const categories = [
    ["Housing & Utilities", 1450, 1420],
    ["Groceries & Dining", 550, 518.5],
    ["Transportation", 240, 265],
    ["Subscriptions", 95, 89],
    ["Health & Wellness", 160, 145],
    ["Savings & Investing", 800, 850],
  ];

  categories.forEach(([cat, planned, actual], idx) => {
    const r = 5 + idx;
    const row = dash.getRow(r);
    row.getCell(1).value = cat;
    row.getCell(2).value = planned;
    row.getCell(3).value = actual;
    row.getCell(4).value = { formula: `B${r}-C${r}` };
    row.getCell(5).value = { formula: `IF(D${r}>=0,"On Track","Over Budget")` };
    [2, 3, 4].forEach((c) => (row.getCell(c).numFmt = "$#,##0.00"));
  });
  styleDataRows(dash, 5, 10);

  const totalRow = dash.getRow(11);
  totalRow.values = [
    "TOTAL",
    { formula: "SUM(B5:B10)" },
    { formula: "SUM(C5:C10)" },
    { formula: "SUM(D5:D10)" },
    { formula: 'IF(D11>=0,"Under Budget","Over")' },
  ];
  totalRow.height = 24;
  totalRow.eachCell((cell, col) => {
    cell.font = { bold: true, color: { argb: FOREST } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
    if (col >= 2 && col <= 4) cell.numFmt = "$#,##0.00";
  });

  const tx = wb.addWorksheet("Transactions");
  tx.columns = [{ width: 14 }, { width: 28 }, { width: 24 }, { width: 12 }, { width: 16 }];
  addTitleBanner(tx, "Transactions Ledger", "Log income and daily expenses below", 5);
  tx.getRow(4).values = ["Date", "Description", "Category", "Type", "Amount ($)"];
  styleHeaderRow(tx.getRow(4));
  const entries = [
    ["2026-11-01", "Primary Salary", "Income", "Credit", 3800],
    ["2026-11-03", "Apartment Rent", "Housing & Utilities", "Expense", 1250],
    ["2026-11-06", "Fresh Market", "Groceries & Dining", "Expense", 142.5],
    ["2026-11-10", "Freelance Retainer", "Income", "Credit", 800],
  ];
  entries.forEach((e, i) => {
    const r = tx.getRow(5 + i);
    r.values = e;
    r.getCell(5).numFmt = "$#,##0.00";
  });
  styleDataRows(tx, 5, 8);

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "monthly-budget-planner.xlsx"));

  const csvContent = [
    "Category,Planned_USD,Actual_USD,Variance_USD,Status",
    ...categories.map(([c, p, a]) => `"${c}",${p},${a},${(p - a).toFixed(2)},${p - a >= 0 ? "On Track" : "Over Budget"}`),
  ].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "monthly-budget-planner.csv"), csvContent, "utf8");
  fs.writeFileSync(path.join(SAMPLES_DIR, "sheetcraft-monthly-budget-sample.csv"), csvContent, "utf8");
}

async function generateBusinessFinance() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";

  const inv = wb.addWorksheet("Invoice Register");
  inv.columns = [{ width: 14 }, { width: 24 }, { width: 14 }, { width: 14 }, { width: 16 }, { width: 14 }];
  addTitleBanner(inv, "Business Finance Kit — Invoices", "Track client billing, payment status, and receivables", 6);
  inv.getRow(4).values = ["Invoice #", "Client", "Issued", "Due Date", "Amount ($)", "Status"];
  styleHeaderRow(inv.getRow(4));

  const invoices = [
    ["INV-1041", "Northstar Studio", "2026-11-02", "2026-11-16", 1850, "Paid"],
    ["INV-1042", "Cedar Labs", "2026-11-08", "2026-11-22", 2400, "Paid"],
    ["INV-1043", "Kestrel Retail", "2026-11-15", "2026-11-29", 950, "Pending"],
    ["INV-1044", "Verve Media", "2026-10-20", "2026-11-03", 620, "Overdue"],
  ];
  invoices.forEach((rowVals, i) => {
    const r = inv.getRow(5 + i);
    r.values = rowVals;
    r.getCell(5).numFmt = "$#,##0.00";
  });
  styleDataRows(inv, 5, 8);

  const summary = inv.getRow(10);
  summary.values = ["Total Invoiced", { formula: "SUM(E5:E8)" }, "Collected", { formula: 'SUMIF(F5:F8,"Paid",E5:E8)' }, "Outstanding", { formula: "B10-D10" }];
  summary.eachCell((c, col) => {
    c.font = { bold: true, color: { argb: FOREST } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
    if (col === 2 || col === 4 || col === 6) c.numFmt = "$#,##0.00";
  });

  const pl = wb.addWorksheet("Cash-Flow P&L");
  pl.columns = [{ width: 18 }, { width: 16 }, { width: 16 }, { width: 16 }, { width: 14 }];
  addTitleBanner(pl, "Monthly Cash-Flow P&L", "Operating profit and net margin overview", 5);
  pl.getRow(4).values = ["Month", "Revenue ($)", "Expenses ($)", "Net Profit ($)", "Margin"];
  styleHeaderRow(pl.getRow(4));
  const months = [
    ["September", 4900, 1120],
    ["October", 5340, 1280],
    ["November", 5820, 1195],
  ];
  months.forEach(([m, rev, exp], i) => {
    const rNum = 5 + i;
    const r = pl.getRow(rNum);
    r.getCell(1).value = m;
    r.getCell(2).value = rev;
    r.getCell(3).value = exp;
    r.getCell(4).value = { formula: `B${rNum}-C${rNum}` };
    r.getCell(5).value = { formula: `D${rNum}/B${rNum}` };
    [2, 3, 4].forEach((c) => (r.getCell(c).numFmt = "$#,##0.00"));
    r.getCell(5).numFmt = "0.0%";
  });
  styleDataRows(pl, 5, 7);

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "business-finance-kit.xlsx"));
  const csv = [
    "Invoice,Client,Issued,DueDate,Amount_USD,Status",
    ...invoices.map((x) => `"${x[0]}","${x[1]}",${x[2]},${x[3]},${x[4]},${x[5]}`),
  ].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "business-finance-kit.csv"), csv, "utf8");
}

async function generateWeeklyPlanner() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";
  const ws = wb.addWorksheet("Weekly Planner");
  ws.columns = [{ width: 34 }, { width: 16 }, { width: 14 }, { width: 14 }, { width: 16 }];
  addTitleBanner(ws, "Weekly Task & Goal Planner", "Prioritize weekly outcomes and measure completion rate", 5);
  ws.getRow(4).values = ["Task", "Goal Area", "Priority", "Due Date", "Status"];
  styleHeaderRow(ws.getRow(4));

  const tasks = [
    ["Ship Q4 client deck", "Work", "P1 - High", "2026-11-28", "Done"],
    ["Finish Econometrics Ch. 6", "Study", "P1 - High", "2026-11-29", "In Progress"],
    ["Book annual dental check", "Personal", "P2 - Med", "2026-11-30", "To Do"],
    ["Audit cloud billing", "Work", "P2 - Med", "2026-12-01", "Done"],
  ];
  tasks.forEach((t, i) => (ws.getRow(5 + i).values = t));
  styleDataRows(ws, 5, 8);

  const s = ws.getRow(10);
  s.values = ["Total Tasks", { formula: "COUNTA(A5:A8)" }, "Done", { formula: 'COUNTIF(E5:E8,"Done")' }, { formula: "D10/B10" }];
  s.getCell(5).numFmt = "0.0%";
  s.eachCell((c) => {
    c.font = { bold: true, color: { argb: FOREST } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
  });

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "weekly-task-goal-planner.xlsx"));
  const csv = ["Task,GoalArea,Priority,DueDate,Status", ...tasks.map((t) => t.map((v) => `"${v}"`).join(","))].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "weekly-task-goal-planner.csv"), csv, "utf8");
}

async function generateGymTracker() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";
  const ws = wb.addWorksheet("Workout Log");
  ws.columns = [{ width: 26 }, { width: 10 }, { width: 10 }, { width: 14 }, { width: 16 }, { width: 16 }];
  addTitleBanner(ws, "Gym & Workout Tracker", "Automatic session volume and Epley estimated 1RM progression", 6);
  ws.getRow(4).values = ["Exercise", "Sets", "Reps", "Weight (kg)", "Volume (kg)", "Est. 1RM (kg)"];
  styleHeaderRow(ws.getRow(4));

  const lifts = [
    ["Barbell Squat", 4, 6, 110],
    ["Incline Bench Press", 3, 8, 72.5],
    ["Romanian Deadlift", 3, 8, 100],
    ["Weighted Pull-Ups", 4, 7, 85],
  ];
  lifts.forEach(([ex, sets, reps, wt], i) => {
    const rNum = 5 + i;
    const r = ws.getRow(rNum);
    r.getCell(1).value = ex;
    r.getCell(2).value = sets;
    r.getCell(3).value = reps;
    r.getCell(4).value = wt;
    r.getCell(5).value = { formula: `B${rNum}*C${rNum}*D${rNum}` };
    r.getCell(6).value = { formula: `D${rNum}*(1+C${rNum}/30)` };
    r.getCell(5).numFmt = "#,##0";
    r.getCell(6).numFmt = "0.0";
  });
  styleDataRows(ws, 5, 8);

  const s = ws.getRow(10);
  s.values = ["Total Sets", { formula: "SUM(B5:B8)" }, "Total Volume", { formula: "SUM(E5:E8)" }, "Peak 1RM", { formula: "MAX(F5:F8)" }];
  s.getCell(4).numFmt = "#,##0";
  s.getCell(6).numFmt = "0.0";
  s.eachCell((c) => {
    c.font = { bold: true, color: { argb: FOREST } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
  });

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "gym-workout-tracker.xlsx"));
  const csv = [
    "Exercise,Sets,Reps,Weight_kg,Volume_kg,Est_1RM_kg",
    ...lifts.map(([ex, s1, rp, w]) => `"${ex}",${s1},${rp},${w},${s1 * rp * w},${(w * (1 + rp / 30)).toFixed(1)}`),
  ].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "gym-workout-tracker.csv"), csv, "utf8");
}

async function generateSavingsTracker() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";
  const ws = wb.addWorksheet("Savings Goals");
  ws.columns = [{ width: 28 }, { width: 16 }, { width: 16 }, { width: 16 }, { width: 14 }];
  addTitleBanner(ws, "Savings Goal Tracker", "Monitor targets, contributions, and completion percentages", 5);
  ws.getRow(4).values = ["Goal Name", "Target ($)", "Saved ($)", "Remaining ($)", "Progress"];
  styleHeaderRow(ws.getRow(4));

  const goals = [
    ["6-Month Emergency Fund", 12000, 8400],
    ["Japan Autumn Trip", 3500, 2450],
    ["MacBook Upgrade", 1800, 1800],
    ["Tax Reserve", 4000, 2200],
  ];
  goals.forEach(([name, target, saved], i) => {
    const rNum = 5 + i;
    const r = ws.getRow(rNum);
    r.getCell(1).value = name;
    r.getCell(2).value = target;
    r.getCell(3).value = saved;
    r.getCell(4).value = { formula: `MAX(0,B${rNum}-C${rNum})` };
    r.getCell(5).value = { formula: `C${rNum}/B${rNum}` };
    [2, 3, 4].forEach((c) => (r.getCell(c).numFmt = "$#,##0.00"));
    r.getCell(5).numFmt = "0.0%";
  });
  styleDataRows(ws, 5, 8);

  const tot = ws.getRow(10);
  tot.values = ["TOTAL", { formula: "SUM(B5:B8)" }, { formula: "SUM(C5:C8)" }, { formula: "SUM(D5:D8)" }, { formula: "C10/B10" }];
  [2, 3, 4].forEach((c) => (tot.getCell(c).numFmt = "$#,##0.00"));
  tot.getCell(5).numFmt = "0.0%";
  tot.eachCell((c) => {
    c.font = { bold: true, color: { argb: FOREST } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIME } };
  });

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "savings-goal-tracker.xlsx"));
  const csv = [
    "Goal,Target_USD,Saved_USD,Remaining_USD,Progress_Pct",
    ...goals.map(([g, t, s]) => `"${g}",${t},${s},${Math.max(0, t - s)},${((s / t) * 100).toFixed(1)}%`),
  ].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "savings-goal-tracker.csv"), csv, "utf8");
}

async function generateHabitTracker() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SheetCraft";
  const ws = wb.addWorksheet("31-Day Habit Matrix");
  ws.columns = [{ width: 26 }, { width: 12 }, { width: 12 }, { width: 12 }, ...Array.from({ length: 10 }, () => ({ width: 5 }))];
  addTitleBanner(ws, "Habit & Routine Tracker", "Daily consistency matrix & monthly completion rate", 14);
  ws.getRow(4).values = ["Habit", "Target", "Done", "Score", "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"];
  styleHeaderRow(ws.getRow(4));

  const habits = [
    ["30m Morning Walk", 10, [1, 1, 0, 1, 1, 1, 1, 1, 0, 1]],
    ["2h Deep Work Block", 8, [1, 1, 1, 0, 1, 1, 1, 1, 1, 0]],
    ["Read 20 Pages", 10, [1, 1, 1, 1, 1, 0, 1, 1, 1, 1]],
    ["2.5L Hydration", 10, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
  ];
  habits.forEach(([name, target, days], i) => {
    const rNum = 5 + i;
    const r = ws.getRow(rNum);
    r.getCell(1).value = name;
    r.getCell(2).value = target;
    r.getCell(3).value = { formula: `SUM(E${rNum}:N${rNum})` };
    r.getCell(4).value = { formula: `C${rNum}/B${rNum}` };
    r.getCell(4).numFmt = "0.0%";
    days.forEach((d, idx) => {
      r.getCell(5 + idx).value = d;
    });
  });
  styleDataRows(ws, 5, 8);

  await wb.xlsx.writeFile(path.join(STORAGE_DIR, "habit-routine-tracker.xlsx"));
  const csv = [
    "Habit,Target,Completed_Sample_10d",
    ...habits.map(([n, t, d]) => `"${n}",${t},${d.reduce((a, b) => a + b, 0)}`),
  ].join("\n");
  fs.writeFileSync(path.join(STORAGE_DIR, "habit-routine-tracker.csv"), csv, "utf8");
}

async function generatePdfGuides() {
  const guides = [
    {
      filename: "monthly-budget-planner-guide.pdf",
      title: "Monthly Budget Planner — Setup & User Guide",
      steps: [
        "1. Open monthly-budget-planner.xlsx in Microsoft Excel or copy the Google Sheet to your Drive.",
        "2. Set your monthly income and planned category caps in the Budget Dashboard tab.",
        "3. Log daily transactions in the Transactions sheet using matching category names.",
        "4. Review Variance ($) and Savings Rate weekly — green indicates under-budget savings.",
      ],
    },
    {
      filename: "business-finance-kit-guide.pdf",
      title: "Business Finance Kit — Setup & User Guide",
      steps: [
        "1. Open business-finance-kit.xlsx in Excel or make a personal Google Sheets copy.",
        "2. Enter client invoices in the Invoice Register with Issued, Due Date, and Status.",
        "3. Mark Paid when settled — Collected vs. Outstanding receivables recalculate automatically.",
        "4. Use the Cash-Flow P&L sheet to track monthly revenue, expenses, and operating margin.",
      ],
    },
    {
      filename: "weekly-task-goal-planner-guide.pdf",
      title: "Weekly Task & Goal Planner — Setup & User Guide",
      steps: [
        "1. Duplicate the Weekly Planner tab before each Monday planning session.",
        "2. Assign every task a Goal Area (Work, Study, Personal), Priority (P1-P3), and Due Date.",
        "3. Update Status to Done as items complete to track your weekly completion rate.",
      ],
    },
    {
      filename: "gym-workout-tracker-guide.pdf",
      title: "Gym & Workout Tracker — Setup & User Guide",
      steps: [
        "1. Enter each lift's Sets, Reps, and Weight (kg or lb consistently).",
        "2. Total Volume (Sets x Reps x Weight) and Epley Estimated 1RM calculate automatically.",
        "3. Aim to add 1 rep or 1.25-2.5 kg weekly on primary compound movements.",
      ],
    },
    {
      filename: "savings-goal-tracker-guide.pdf",
      title: "Savings Goal Tracker — Setup & User Guide",
      steps: [
        "1. List each savings bucket (Emergency Fund, Travel, Tax Reserve) and Target Amount.",
        "2. Update the Saved ($) column after every monthly transfer.",
        "3. Remaining ($) and Progress (%) update immediately to show how close each goal is.",
      ],
    },
    {
      filename: "habit-routine-tracker-guide.pdf",
      title: "Habit & Routine Tracker — Setup & User Guide",
      steps: [
        "1. Customize up to 20 daily habits and set your target days per month.",
        "2. Enter 1 for completed days in the daily matrix.",
        "3. Monitor consistency percentage across each row to protect your streaks.",
      ],
    },
  ];

  for (const g of guides) {
    const doc = await PDFDocument.create();
    const page = doc.addPage([612, 792]);
    const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await doc.embedFont(StandardFonts.Helvetica);

    page.drawRectangle({ x: 0, y: 700, width: 612, height: 92, color: rgb(0.141, 0.231, 0.173) });
    page.drawRectangle({ x: 0, y: 694, width: 612, height: 6, color: rgb(0.784, 0.953, 0.416) });
    page.drawText("SheetCraft", { x: 48, y: 752, size: 14, font: fontBold, color: rgb(0.784, 0.953, 0.416) });
    page.drawText(g.title, { x: 48, y: 722, size: 18, font: fontBold, color: rgb(0.961, 0.961, 0.937) });

    let y = 650;
    page.drawText("Quick-Start Instructions", { x: 48, y, size: 14, font: fontBold, color: rgb(0.141, 0.231, 0.173) });
    y -= 28;
    for (const step of g.steps) {
      page.drawText(step, { x: 48, y, size: 11, font: fontReg, color: rgb(0.141, 0.231, 0.173), maxWidth: 516 });
      y -= 32;
    }

    y -= 16;
    page.drawRectangle({ x: 48, y: y - 58, width: 516, height: 68, color: rgb(0.898, 0.925, 0.851) });
    page.drawText("Compatibility & Support", { x: 64, y: y - 16, size: 12, font: fontBold, color: rgb(0.141, 0.231, 0.173) });
    page.drawText("Works in Microsoft Excel (.xlsx), Google Sheets (File -> Make a Copy), and CSV.", {
      x: 64,
      y: y - 34,
      size: 10.5,
      font: fontReg,
      color: rgb(0.141, 0.231, 0.173),
    });
    page.drawText("Questions? Visit https://sheetcraft-excel.hatchable.site/contact", {
      x: 64,
      y: y - 50,
      size: 10.5,
      font: fontReg,
      color: rgb(0.141, 0.231, 0.173),
    });

    const pdfBytes = await doc.save();
    fs.writeFileSync(path.join(STORAGE_DIR, g.filename), pdfBytes);
  }
}

function generatePreviewSvgs() {
  const specs = [
    {
      file: "monthly-budget-planner.svg",
      badge: "PERSONAL FINANCE · $9",
      title: "Monthly Budget Planner",
      cols: ["Category", "Planned", "Actual", "Variance"],
      rows: [
        ["Housing", "$1,450", "$1,420", "+$30"],
        ["Groceries", "$550", "$518", "+$32"],
        ["Savings", "$800", "$850", "+$50"],
      ],
      kpi: "31.7% Savings Rate",
    },
    {
      file: "business-finance-kit.svg",
      badge: "BUSINESS · $12",
      title: "Business Finance Kit",
      cols: ["Invoice", "Client", "Amount", "Status"],
      rows: [
        ["INV-1041", "Northstar", "$1,850", "Paid"],
        ["INV-1042", "Cedar Labs", "$2,400", "Paid"],
        ["INV-1043", "Kestrel", "$950", "Pending"],
      ],
      kpi: "79.5% Net Margin",
    },
    {
      file: "weekly-task-goal-planner.svg",
      badge: "PRODUCTIVITY · $8",
      title: "Weekly Task & Goal Planner",
      cols: ["Task", "Area", "Priority", "Status"],
      rows: [
        ["Q4 Client Deck", "Work", "P1", "Done"],
        ["Econometrics Ch.6", "Study", "P1", "Active"],
        ["Cloud Audit", "Work", "P2", "Done"],
      ],
      kpi: "64.3% Completed",
    },
    {
      file: "gym-workout-tracker.svg",
      badge: "FITNESS & HABITS · $9",
      title: "Gym & Workout Tracker",
      cols: ["Exercise", "Sets×Reps", "Load", "Est. 1RM"],
      rows: [
        ["Barbell Squat", "4 × 6", "110 kg", "132.0 kg"],
        ["Incline Bench", "3 × 8", "72.5 kg", "91.8 kg"],
        ["RDL", "3 × 8", "100 kg", "126.7 kg"],
      ],
      kpi: "9,160 kg Volume",
    },
    {
      file: "savings-goal-tracker.svg",
      badge: "PERSONAL FINANCE · $6",
      title: "Savings Goal Tracker",
      cols: ["Goal", "Target", "Saved", "Progress"],
      rows: [
        ["Emergency Fund", "$12,000", "$8,400", "70.0%"],
        ["Japan Trip", "$3,500", "$2,450", "70.0%"],
        ["MacBook Pro", "$1,800", "$1,800", "100%"],
      ],
      kpi: "69.7% Total Funded",
    },
    {
      file: "habit-routine-tracker.svg",
      badge: "FITNESS & HABITS · $7",
      title: "Habit & Routine Tracker",
      cols: ["Habit", "Target", "Done", "Score"],
      rows: [
        ["Morning Walk", "25d", "22d", "88.0%"],
        ["Deep Work 2h", "22d", "19d", "86.4%"],
        ["Hydration 2.5L", "30d", "28d", "93.3%"],
      ],
      kpi: "12-Day Best Streak",
    },
    {
      file: "sheetcraft-starter-bundle.svg",
      badge: "ALL 6 TEMPLATES · $29 (SAVE 43%)",
      title: "SheetCraft Starter Bundle",
      cols: ["Template", "Category", "Format", "Value"],
      rows: [
        ["Budget + Savings", "Finance", ".xlsx + Sheets", "$15"],
        ["Business Finance", "Business", ".xlsx + Sheets", "$12"],
        ["Task + Gym + Habit", "Life & Fit", ".xlsx + Sheets", "$24"],
      ],
      kpi: "$51 Value -> $29 Bundle",
    },
  ];

  const escapeXml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  for (const s of specs) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="${escapeXml(s.title)} spreadsheet preview">
  <rect width="640" height="400" rx="16" fill="#F5F5EF"/>
  <rect x="20" y="20" width="600" height="360" rx="12" fill="#FFFFFF" stroke="#CFD9C4" stroke-width="1.5"/>
  <rect x="20" y="20" width="600" height="58" rx="12" fill="#243B2C"/>
  <rect x="20" y="62" width="600" height="16" fill="#243B2C"/>
  <rect x="38" y="34" width="220" height="22" rx="11" fill="#C8F36A"/>
  <text x="50" y="49" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#243B2C">${escapeXml(s.badge)}</text>
  <text x="274" y="51" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F5F5EF">${escapeXml(s.title)}</text>
  <rect x="38" y="96" width="564" height="34" rx="6" fill="#E5ECD9"/>
  ${s.cols.map((c, i) => `<text x="${52 + i * 140}" y="117" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#243B2C">${escapeXml(c)}</text>`).join("\n  ")}
  ${s.rows
    .map(
      (r, ri) => `
  <rect x="38" y="${138 + ri * 46}" width="564" height="40" rx="4" fill="${ri % 2 === 1 ? "#F5F5EF" : "#FFFFFF"}" stroke="#E5ECD9" stroke-width="1"/>
  ${r.map((cell, ci) => `<text x="${52 + ci * 140}" y="${163 + ri * 46}" font-family="${ci > 0 ? "ui-monospace, monospace" : "system-ui, -apple-system, sans-serif"}" font-size="12.5" font-weight="${ci === 3 ? "700" : "500"}" fill="#243B2C">${escapeXml(cell)}</text>`).join("")}`
    )
    .join("")}
  <rect x="38" y="290" width="564" height="66" rx="10" fill="#243B2C"/>
  <text x="56" y="318" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E5ECD9">AUTOMATED FORMULA SUMMARY</text>
  <text x="56" y="342" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#C8F36A">${escapeXml(s.kpi)}</text>
  <rect x="444" y="308" width="140" height="30" rx="8" fill="#C8F36A"/>
  <text x="466" y="327" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" fill="#243B2C">.xlsx · Sheets · PDF</text>
</svg>`;
    fs.writeFileSync(path.join(PREVIEWS_DIR, s.file), svg, "utf8");
  }
}

await generateMonthlyBudget();
await generateBusinessFinance();
await generateWeeklyPlanner();
await generateGymTracker();
await generateSavingsTracker();
await generateHabitTracker();
await generatePdfGuides();
generatePreviewSvgs();

console.log("Generated all 6 .xlsx, 6 .csv, 6 .pdf guides, 1 sample CSV, and 7 SVG previews.");
