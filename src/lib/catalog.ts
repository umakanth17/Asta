export type Category =
  | "Personal Finance"
  | "Business"
  | "Productivity"
  | "Fitness & Habits"
  | "Bundle";

export interface SpreadsheetPreviewTab {
  name: string;
  columns: string[];
  rows: (string | number)[][];
  summaryMetrics: { label: string; value: string; formula?: string }[];
}

export interface ProductSeed {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  priceCents: number;
  compareAtCents?: number;
  category: Category;
  badge?: string;
  audience: string;
  previewImage: string;
  googleSheetsViewUrl: string;
  googleSheetsCopyUrl: string;
  features: string[];
  instructions: string[];
  compatibility: string[];
  files: {
    format: "xlsx" | "csv" | "pdf";
    filename: string;
    label: string;
  }[];
  previewTabs: SpreadsheetPreviewTab[];
}

export const CATEGORIES: Exclude<Category, "Bundle">[] = [
  "Personal Finance",
  "Business",
  "Productivity",
  "Fitness & Habits",
];

export const CATALOG_PRODUCTS: ProductSeed[] = [
  {
    id: "prod_monthly_budget",
    slug: "monthly-budget-planner",
    title: "Monthly Budget Planner",
    shortDescription:
      "Track monthly income, fixed and variable expenses, budget vs. actual variance, and net savings at a glance.",
    description:
      "Designed for individuals, students, and households who want clarity over every dollar without wrestling with complex accounting software. Pre-built formulas automatically roll up category totals, highlight overspending, and calculate your monthly savings rate.",
    priceCents: 900,
    category: "Personal Finance",
    badge: "Bestseller",
    audience: "Personal users & employees",
    previewImage: "/previews/monthly-budget-planner.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-budget-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-budget-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "Automated monthly income vs. expense summary dashboard",
      "12 customizable spending categories with budget vs. actual variance",
      "Built-in savings rate and remaining cashflow formulas",
      "12-month duplicate-ready tab structure + sample entries",
    ],
    instructions: [
      "Download the .xlsx file for Excel or click the Google Sheets Copy link to save an editable copy to your Drive.",
      "Open the Setup tab to customize your currency symbol and monthly category targets.",
      "Log income and daily expenses in the Transactions tab — summary totals update automatically.",
      "Review the Monthly Dashboard tab each week to stay ahead of budget variance.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "monthly-budget-planner.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "monthly-budget-planner.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "monthly-budget-planner-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "Budget Dashboard",
        columns: ["Category", "Planned ($)", "Actual ($)", "Variance ($)", "Status"],
        rows: [
          ["Housing & Utilities", "$1,450.00", "$1,420.00", "+$30.00", "On Track"],
          ["Groceries & Dining", "$550.00", "$518.50", "+$31.50", "On Track"],
          ["Transportation", "$240.00", "$265.00", "-$25.00", "Over Budget"],
          ["Subscriptions", "$95.00", "$89.00", "+$6.00", "On Track"],
          ["Savings & Investing", "$800.00", "$850.00", "+$50.00", "Exceeded"],
        ],
        summaryMetrics: [
          { label: "Monthly Income", value: "$4,600.00", formula: "=SUM(Income!C2:C10)" },
          { label: "Total Spent", value: "$3,142.50", formula: "=SUM(C2:C6)" },
          { label: "Savings Rate", value: "31.7%", formula: "=(B8-B9)/B8" },
        ],
      },
      {
        name: "Transactions",
        columns: ["Date", "Description", "Category", "Type", "Amount ($)"],
        rows: [
          ["2026-11-01", "Primary Salary", "Income", "Credit", "$3,800.00"],
          ["2026-11-03", "Apartment Rent", "Housing & Utilities", "Expense", "$1,250.00"],
          ["2026-11-06", "Fresh Market", "Groceries & Dining", "Expense", "$142.50"],
          ["2026-11-10", "Freelance Retainer", "Income", "Credit", "$800.00"],
        ],
        summaryMetrics: [
          { label: "Logged Entries", value: "42", formula: "=COUNTA(A2:A43)" },
          { label: "Net Cashflow", value: "+$1,457.50", formula: "=SUMIF(D:D,\"Credit\",E:E)-SUMIF(D:D,\"Expense\",E:E)" },
        ],
      },
    ],
  },
  {
    id: "prod_business_finance",
    slug: "business-finance-kit",
    title: "Business Finance Kit",
    shortDescription:
      "All-in-one invoice register, client payment tracker, business expenses, and monthly P&L cash-flow summary.",
    description:
      "Built for freelancers, solo founders, and small businesses who need an audit-ready ledger without monthly SaaS fees. Track unpaid invoices, aging days, deductible expenses, and net profit margins in seconds.",
    priceCents: 1200,
    category: "Business",
    badge: "Most Popular",
    audience: "Freelancers & small businesses",
    previewImage: "/previews/business-finance-kit.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-bizkit-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-bizkit-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "Automated invoice register with Paid / Pending / Overdue status logic",
      "Client revenue breakdown and outstanding receivables tracker",
      "Categorized business expense ledger for tax-ready reporting",
      "12-month Profit & Loss and operating cash-flow summary",
    ],
    instructions: [
      "Enter your business name, tax rate, and invoice currency in the Settings sheet.",
      "Record client invoices in the Invoice Register with due dates and payment dates.",
      "Log operational costs in Expenses — net profit and margin update automatically on the Cash-Flow Dashboard.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "business-finance-kit.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "business-finance-kit.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "business-finance-kit-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "Invoice Register",
        columns: ["Invoice #", "Client", "Issued", "Due Date", "Amount ($)", "Status"],
        rows: [
          ["INV-1041", "Northstar Studio", "2026-11-02", "2026-11-16", "$1,850.00", "Paid"],
          ["INV-1042", "Cedar Labs", "2026-11-08", "2026-11-22", "$2,400.00", "Paid"],
          ["INV-1043", "Kestrel Retail", "2026-11-15", "2026-11-29", "$950.00", "Pending"],
          ["INV-1044", "Verve Media", "2026-10-20", "2026-11-03", "$620.00", "Overdue"],
        ],
        summaryMetrics: [
          { label: "Total Invoiced", value: "$5,820.00", formula: "=SUM(E2:E5)" },
          { label: "Collected", value: "$4,250.00", formula: "=SUMIF(F:F,\"Paid\",E:E)" },
          { label: "Outstanding", value: "$1,570.00", formula: "=E7-E8" },
        ],
      },
      {
        name: "Cash-Flow P&L",
        columns: ["Month", "Revenue ($)", "Expenses ($)", "Net Profit ($)", "Margin"],
        rows: [
          ["September", "$4,900.00", "$1,120.00", "$3,780.00", "77.1%"],
          ["October", "$5,340.00", "$1,280.00", "$4,060.00", "76.0%"],
          ["November", "$5,820.00", "$1,195.00", "$4,625.00", "79.5%"],
        ],
        summaryMetrics: [
          { label: "Q4 Net Profit", value: "$12,465.00", formula: "=SUM(D2:D4)" },
          { label: "Avg Margin", value: "77.5%", formula: "=AVERAGE(E2:E4)" },
        ],
      },
    ],
  },
  {
    id: "prod_weekly_task",
    slug: "weekly-task-goal-planner",
    title: "Weekly Task & Goal Planner",
    shortDescription:
      "Plan weekly priorities, track task statuses and due dates, and measure milestone completion cleanly.",
    description:
      "Built for students, remote professionals, and project leads who prefer a calm, distraction-free weekly command center. Prioritize top 3 outcomes, track deadlines with overdue alerts, and review weekly completion rates.",
    priceCents: 800,
    category: "Productivity",
    audience: "Students & professionals",
    previewImage: "/previews/weekly-task-goal-planner.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-weekly-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-weekly-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "Weekly Top-3 priorities block + task backlog table",
      "Dynamic status dropdowns (To Do, In Progress, Done, Blocked)",
      "Automatic completion percentage bar per goal area",
      "Study & assignment deadline countdown column",
    ],
    instructions: [
      "Start Monday by filling your Top 3 Weekly Outcomes at the top of the planner.",
      "Add tasks with category, priority (P1–P3), and due date.",
      "Toggle status to Done as you finish — weekly progress recalculates in real time.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "weekly-task-goal-planner.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "weekly-task-goal-planner.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "weekly-task-goal-planner-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "Weekly Planner",
        columns: ["Task", "Goal Area", "Priority", "Due Date", "Status"],
        rows: [
          ["Ship Q4 client deck", "Work", "P1 - High", "2026-11-28", "Done"],
          ["Finish Econometrics Ch. 6", "Study", "P1 - High", "2026-11-29", "In Progress"],
          ["Book annual dental check", "Personal", "P2 - Med", "2026-11-30", "To Do"],
          ["Audit cloud billing", "Work", "P2 - Med", "2026-12-01", "Done"],
        ],
        summaryMetrics: [
          { label: "Total Tasks", value: "14", formula: "=COUNTA(A2:A15)" },
          { label: "Completed", value: "9", formula: "=COUNTIF(E2:E15,\"Done\")" },
          { label: "Completion Rate", value: "64.3%", formula: "=B8/B7" },
        ],
      },
    ],
  },
  {
    id: "prod_gym_workout",
    slug: "gym-workout-tracker",
    title: "Gym & Workout Tracker",
    shortDescription:
      "Log exercises, sets, reps, and weights with automatic progressive overload and weekly volume summaries.",
    description:
      "Track strength sessions without bloated mobile subscriptions. Built-in formulas calculate total training volume (sets × reps × weight), estimated 1RM, and week-over-week progression per lift.",
    priceCents: 900,
    category: "Fitness & Habits",
    badge: "Athlete Pick",
    audience: "Fitness enthusiasts & lifters",
    previewImage: "/previews/gym-workout-tracker.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-gym-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-gym-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "Structured Push / Pull / Legs & Full-Body workout log",
      "Automatic session volume (Sets × Reps × Weight) calculation",
      "Epley estimated 1RM formula and personal record (PR) tracker",
      "Weekly muscle-group volume summary table",
    ],
    instructions: [
      "Select your preferred weight unit (kg or lb) in the Profile tab.",
      "Log each set's exercise, target reps, actual reps, and load.",
      "Check the Weekly Volume & PR Summary tab to plan progressive overload next week.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "gym-workout-tracker.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "gym-workout-tracker.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "gym-workout-tracker-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "Workout Log",
        columns: ["Exercise", "Sets", "Reps", "Weight (kg)", "Volume (kg)", "Est. 1RM"],
        rows: [
          ["Barbell Squat", 4, 6, 110, 2640, "132.0 kg"],
          ["Incline Bench Press", 3, 8, 72.5, 1740, "91.8 kg"],
          ["Romanian Deadlift", 3, 8, 100, 2400, "126.7 kg"],
          ["Weighted Pull-Ups", 4, 7, 85, 2380, "104.8 kg"],
        ],
        summaryMetrics: [
          { label: "Session Volume", value: "9,160 kg", formula: "=SUM(E2:E5)" },
          { label: "Total Working Sets", value: "14", formula: "=SUM(B2:B5)" },
          { label: "Top Est. 1RM", value: "132.0 kg", formula: "=MAX(F2:F5)" },
        ],
      },
    ],
  },
  {
    id: "prod_savings_goal",
    slug: "savings-goal-tracker",
    title: "Savings Goal Tracker",
    shortDescription:
      "Set target amounts, log monthly contributions, and visualize exact progress percentages toward every goal.",
    description:
      "Whether saving for an emergency fund, travel, tuition, or a home deposit, this lightweight spreadsheet keeps every goal visible with target dates, required monthly pace, and percentage completion.",
    priceCents: 600,
    category: "Personal Finance",
    audience: "Savers & students",
    previewImage: "/previews/savings-goal-tracker.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-savings-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-savings-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "Multi-goal tracker for up to 15 simultaneous savings buckets",
      "Automatic % funded, remaining balance, and target pace metrics",
      "Monthly contribution history log linked to each goal",
      "Milestone completion status badges",
    ],
    instructions: [
      "Define each savings bucket, target amount, and target date in the Goals tab.",
      "Record deposits in the Contributions log whenever you transfer savings.",
      "Monitor the Progress % and Monthly Needed columns to stay on schedule.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "savings-goal-tracker.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "savings-goal-tracker.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "savings-goal-tracker-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "Savings Goals",
        columns: ["Goal Name", "Target ($)", "Saved ($)", "Remaining ($)", "Progress"],
        rows: [
          ["6-Month Emergency Fund", "$12,000.00", "$8,400.00", "$3,600.00", "70.0%"],
          ["Japan Autumn Trip", "$3,500.00", "$2,450.00", "$1,050.00", "70.0%"],
          ["MacBook Upgrade", "$1,800.00", "$1,800.00", "$0.00", "100.0%"],
          ["Tax Reserve", "$4,000.00", "$2,200.00", "$1,800.00", "55.0%"],
        ],
        summaryMetrics: [
          { label: "Total Targets", value: "$21,300.00", formula: "=SUM(B2:B5)" },
          { label: "Total Saved", value: "$14,850.00", formula: "=SUM(C2:C5)" },
          { label: "Overall Progress", value: "69.7%", formula: "=C7/B7" },
        ],
      },
    ],
  },
  {
    id: "prod_habit_routine",
    slug: "habit-routine-tracker",
    title: "Habit & Routine Tracker",
    shortDescription:
      "Build consistent daily habits with a 31-day grid, monthly completion scores, and streak monitoring.",
    description:
      "A clean, tactile 31-day habit matrix that turns daily routines into measurable consistency. Track morning/evening habits, weekly completion scores, and best streaks without app notifications cluttering your phone.",
    priceCents: 700,
    category: "Fitness & Habits",
    audience: "Personal growth & students",
    previewImage: "/previews/habit-routine-tracker.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-habit-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-habit-demo/copy",
    compatibility: [
      "Microsoft Excel (.xlsx)",
      "Google Sheets (Make a Copy)",
      "CSV Data Export (.csv)",
      "PDF Setup Guide (.pdf)",
    ],
    features: [
      "31-day interactive checkbox / completion matrix",
      "Daily score % and monthly habit consistency score",
      "Morning, Deep Work, and Evening routine grouping",
      "Zero-clutter print-ready & mobile-viewable layout",
    ],
    instructions: [
      "List up to 20 daily habits and their weekly target days in Column A–B.",
      "Mark completed days with 1 (or checkbox in Google Sheets).",
      "Track daily consistency % across the bottom row and per-habit scores on the right.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "habit-routine-tracker.xlsx",
        label: "Excel Workbook (.xlsx)",
      },
      {
        format: "csv",
        filename: "habit-routine-tracker.csv",
        label: "Raw Data Template (.csv)",
      },
      {
        format: "pdf",
        filename: "habit-routine-tracker-guide.pdf",
        label: "Quick-Start Guide (.pdf)",
      },
    ],
    previewTabs: [
      {
        name: "31-Day Matrix",
        columns: ["Habit", "Target/Mo", "Completed", "Score", "Current Streak"],
        rows: [
          ["30m Morning Walk", 25, 22, "88.0%", "6 days"],
          ["2h Deep Work Block", 22, 19, "86.4%", "4 days"],
          ["Read 20 Pages", 30, 26, "86.7%", "9 days"],
          ["2.5L Hydration", 30, 28, "93.3%", "12 days"],
        ],
        summaryMetrics: [
          { label: "Monthly Consistency", value: "88.6%", formula: "=AVERAGE(D2:D5)" },
          { label: "Best Streak", value: "12 days", formula: "=MAX(E2:E5)" },
        ],
      },
    ],
  },
  {
    id: "prod_starter_bundle",
    slug: "sheetcraft-starter-bundle",
    title: "SheetCraft Starter Bundle",
    shortDescription:
      "All 6 complete Excel & Google Sheets templates in one combined purchase — save $22 (43% off individual prices).",
    description:
      "Get instant lifetime access to the entire SheetCraft v1 collection: Monthly Budget Planner, Business Finance Kit, Weekly Task & Goal Planner, Gym & Workout Tracker, Savings Goal Tracker, and Habit & Routine Tracker — including all Excel (.xlsx), Google Sheets copy links, CSV datasets, and PDF guides.",
    priceCents: 2900,
    compareAtCents: 5100,
    category: "Bundle",
    badge: "Best Value · Save 43%",
    audience: "All audiences — complete productivity & finance suite",
    previewImage: "/previews/sheetcraft-starter-bundle.svg",
    googleSheetsViewUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-bundle-demo/view",
    googleSheetsCopyUrl: "https://docs.google.com/spreadsheets/d/sheetcraft-bundle-demo/copy",
    compatibility: [
      "All 6 Excel Workbooks (.xlsx)",
      "All 6 Google Sheets Copy Links",
      "All 6 CSV Templates (.csv)",
      "All 6 PDF Quick-Start Guides (.pdf)",
    ],
    features: [
      "Includes every individual SheetCraft template ($51 total value) for $29",
      "Instant access to 18 downloadable files + 6 Google Sheets copy links",
      "Consistent visual design & formula conventions across all workbooks",
      "One-time payment — zero recurring fees",
    ],
    instructions: [
      "Complete checkout once to unlock all six template packages inside My Downloads.",
      "Download any .xlsx workbook or .pdf guide individually, or copy any Google Sheet to your Drive.",
      "Share across your desktop and mobile devices for personal, study, fitness, and business workflows.",
    ],
    files: [
      {
        format: "xlsx",
        filename: "monthly-budget-planner.xlsx",
        label: "Monthly Budget Planner (.xlsx)",
      },
      {
        format: "xlsx",
        filename: "business-finance-kit.xlsx",
        label: "Business Finance Kit (.xlsx)",
      },
      {
        format: "xlsx",
        filename: "weekly-task-goal-planner.xlsx",
        label: "Weekly Task & Goal Planner (.xlsx)",
      },
      {
        format: "xlsx",
        filename: "gym-workout-tracker.xlsx",
        label: "Gym & Workout Tracker (.xlsx)",
      },
      {
        format: "xlsx",
        filename: "savings-goal-tracker.xlsx",
        label: "Savings Goal Tracker (.xlsx)",
      },
      {
        format: "xlsx",
        filename: "habit-routine-tracker.xlsx",
        label: "Habit & Routine Tracker (.xlsx)",
      },
    ],
    previewTabs: [
      {
        name: "Bundle Breakdown",
        columns: ["Included Template", "Category", "Formats", "Individual Price"],
        rows: [
          ["Monthly Budget Planner", "Personal Finance", ".xlsx, Sheets, .csv, .pdf", "$9.00"],
          ["Business Finance Kit", "Business", ".xlsx, Sheets, .csv, .pdf", "$12.00"],
          ["Weekly Task & Goal Planner", "Productivity", ".xlsx, Sheets, .csv, .pdf", "$8.00"],
          ["Gym & Workout Tracker", "Fitness & Habits", ".xlsx, Sheets, .csv, .pdf", "$9.00"],
          ["Savings Goal Tracker", "Personal Finance", ".xlsx, Sheets, .csv, .pdf", "$6.00"],
          ["Habit & Routine Tracker", "Fitness & Habits", ".xlsx, Sheets, .csv, .pdf", "$7.00"],
        ],
        summaryMetrics: [
          { label: "Individual Total", value: "$51.00", formula: "=SUM(D2:D7)" },
          { label: "Bundle Price", value: "$29.00", formula: "=29" },
          { label: "You Save", value: "$22.00 (43%)", formula: "=D9-D10" },
        ],
      },
    ],
  },
];

export const FREE_SAMPLE = {
  title: "Monthly Budget Sample (.csv)",
  filename: "sheetcraft-monthly-budget-sample.csv",
  href: "/samples/sheetcraft-monthly-budget-sample.csv",
  description:
    "Try our formula-ready category structure for free before buying any full Excel or Google Sheets workbook.",
};

export const EXTERNAL_PRODUCT_URLS: Record<string, string> = {
  "sheetcraft-starter-bundle":
    "https://whop.com/yuno-b9f6/asta-excel-google-sheets-templates-9d/",
};

export function getExternalCheckoutUrl(slug: string): string | null {
  return EXTERNAL_PRODUCT_URLS[slug] ?? null;
}

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}
