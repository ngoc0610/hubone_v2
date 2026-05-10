export const metrics = [
  {
    value: "~40%",
    label: "FMCG market involvement",
    detail: "Projects representing a significant footprint in Vietnam FMCG field execution."
  },
  {
    value: "14+",
    label: "System areas",
    detail: "Field systems, HRM, recruitment, DWH, BI, AI, and automation capability."
  },
  {
    value: "8",
    label: "Capability teams",
    detail: "Field experts, BA, IT, BI, AI, QA/UAT, and data governance working together."
  },
  {
    value: "Daily",
    label: "Live operation",
    detail: "Systems are used, monitored, and optimized through day-to-day operations."
  }
];

export const ecosystemLayers = [
  {
    title: "Field Operation Systems",
    desc: "Apps and workflows for auditors, merchandisers, installers, sales teams, PG teams, activation teams, and surveyors.",
    items: ["Audit / Perfect Store", "Merchandising", "POSM Installation", "Sales / SFA", "PG Management", "Adhoc Activation", "Trade Census"]
  },
  {
    title: "Workforce Management Systems",
    desc: "People operation systems for workforce fulfillment, training, HR administration, payroll, and compliance.",
    items: ["Recruitment", "HRM", "Payroll", "Attendance", "Contract", "E-learning"]
  },
  {
    title: "Data Foundation",
    desc: "A governed data backbone that centralizes operational data and creates one trusted source for analytics.",
    items: ["Data Warehouse", "Data Mart", "Master Data", "Outlet Universe", "Employee Data"]
  },
  {
    title: "BI & Decision Layer",
    desc: "Reporting and dashboard systems that turn field data into performance visibility and decision support.",
    items: ["BI Superset", "BI Power BI", "KPI Dashboard", "Client Report", "Supervisor View"]
  },
  {
    title: "AI & Automation",
    desc: "Intelligence and automation capabilities to reduce manual work, validate data, and accelerate operations.",
    items: ["AI Checking", "OCR", "Image Validation", "Workflow Automation", "Report Automation", "Alerts"]
  },
  {
    title: "Governance & Optimization",
    desc: "Quality controls and feedback loops that keep the ecosystem practical, reliable, and continuously improved.",
    items: ["QA", "UAT", "Data Governance", "Business Rules", "Feedback Loop", "Continuous Improvement"]
  }
];

export const services = [
  {
    id: "audit",
    name: "Auditor / Perfect Store",
    summary: "Outlet scoring, checklist, photo proof, compliance validation, and execution quality dashboard.",
    users: ["Auditor", "Supervisor", "Client reviewer"],
    systems: ["Audit mobile form", "Scoring engine", "Photo proof", "AI checking", "BI dashboard"],
    data: ["Scorecard", "Outlet photo", "SKU presence", "POSM condition", "Visit GPS/time"],
    value: "Higher audit reliability, faster issue detection, and stronger outlet execution visibility."
  },
  {
    id: "merchandising",
    name: "Merchandiser",
    summary: "Display quality, stock, facing, POSM condition, and competitor observation tracking.",
    users: ["Merchandiser", "Supervisor", "Trade marketing"],
    systems: ["Store visit checklist", "Stock/facing form", "POSM photo proof", "Supervisor dashboard"],
    data: ["Display condition", "Facing count", "Stock update", "POSM status", "Competitor notes"],
    value: "Better display compliance, clearer field visibility, and stronger merchandising execution control."
  },
  {
    id: "posm",
    name: "POSM Installation",
    summary: "Task assignment, outlet visit, installation proof, before-after photo, QC approval, and completion tracking.",
    users: ["Installer", "Coordinator", "QC approver"],
    systems: ["Task workflow", "Outlet route", "Before-after proof", "Approval queue", "Completion dashboard"],
    data: ["Task status", "Outlet confirmation", "Before-after images", "POSM type", "Timestamp/geolocation"],
    value: "Clear installation tracking, stronger proof of execution, and faster QC validation."
  },
  {
    id: "sales",
    name: "Sales / SFA",
    summary: "Route planning, outlet visit, sales/order update, SKU coverage, promotion tracking, and KPI monitoring.",
    users: ["Salesperson", "Sales supervisor", "Business manager"],
    systems: ["Route plan", "Outlet visit tracking", "Order/sales form", "KPI dashboard"],
    data: ["Visit frequency", "Order/sales", "SKU coverage", "Promotion", "Outlet issue"],
    value: "Better sales discipline, stronger outlet coverage, and faster sales visibility."
  },
  {
    id: "pg",
    name: "PG Management",
    summary: "Attendance, consumer approach, trial, sampling, gift redemption, sales reporting, and campaign KPI.",
    users: ["PG", "Field supervisor", "Campaign manager"],
    systems: ["Attendance workflow", "Trial/sampling form", "Campaign dashboard", "Performance ranking"],
    data: ["Check-in/out", "Approach count", "Trial", "Sampling", "Sales", "Gift redemption"],
    value: "Clearer campaign performance, reduced manual reporting, and better PG productivity control."
  },
  {
    id: "activation",
    name: "Adhoc Activation",
    summary: "Campaign setup, staff assignment, daily report, sampling/trial/sales tracking, issue escalation, and client report.",
    users: ["Field staff", "Supervisor", "Client reviewer"],
    systems: ["Campaign workflow", "Mobile reporting", "Gift tracking", "Report automation", "KPI dashboard"],
    data: ["Execution log", "Trial/sampling", "Sales", "Gift redemption", "Outlet issue"],
    value: "Faster campaign setup, better execution visibility, and stronger activation governance."
  },
  {
    id: "recruitment",
    name: "Recruitment",
    summary: "Recruitment request, candidate pipeline, screening, interview, onboarding, and fulfillment dashboard.",
    users: ["Recruiter", "Hiring manager", "Operations lead"],
    systems: ["ERM", "Candidate database", "Screening workflow", "Onboarding tracker"],
    data: ["Candidate profile", "Source", "Screening result", "Interview status", "Onboarding status"],
    value: "Faster workforce fulfillment, clearer pipeline control, and stronger staffing readiness."
  },
  {
    id: "elearning",
    name: "E-learning",
    summary: "Course assignment, learning content, testing, completion tracking, certification, and training dashboard.",
    users: ["Learner", "Trainer", "Operations manager"],
    systems: ["Course module", "Test module", "Completion tracker", "Training dashboard"],
    data: ["Enrollment", "Completion", "Test score", "Certification", "Training compliance"],
    value: "Standardized training, faster onboarding, and better knowledge control."
  },
  {
    id: "census",
    name: "Trade Census",
    summary: "On-field survey, outlet profiling, geotagging, channel classification, market data validation, and mapping.",
    users: ["Surveyor", "Supervisor", "Planning team"],
    systems: ["Survey mobile form", "Geotagging", "Outlet profile database", "DWH integration"],
    data: ["Outlet profile", "Location", "Channel", "Category", "Competitor", "Market notes"],
    value: "More reliable outlet universe data, better coverage planning, and stronger market insight."
  },
  {
    id: "hrm",
    name: "HRM",
    summary: "Employee profile, attendance, contract, payroll, bonus, insurance, tax, leave, and compliance control.",
    users: ["HR", "Payroll officer", "Operations manager"],
    systems: ["Employee database", "Attendance", "Contract", "Payroll", "HR dashboard"],
    data: ["Employee profile", "Attendance", "Contract", "Payroll input", "Bonus", "Compliance"],
    value: "Reduced manual HR workload, stronger payroll accuracy, and better workforce control."
  },
  {
    id: "dwh-bi-ai",
    name: "DWH / BI / AI",
    summary: "Data warehouse, Superset, Power BI, AI checking, OCR, workflow automation, and report automation.",
    users: ["Data team", "BI analyst", "Manager", "Client reviewer"],
    systems: ["Data Warehouse", "Superset", "Power BI", "AI checking", "OCR", "Workflow automation"],
    data: ["Field data", "Workforce data", "Survey data", "Dashboard data", "Exception logs"],
    value: "One source of truth, faster analytics, better decision quality, and less manual work."
  }
];

export const journeys = [
  ["Auditor", "Visit outlet → complete scorecard → capture photos → submit result", "Perfect Store dashboard and issue tracking"],
  ["Merchandiser", "Check display → update stock/facing → capture POSM proof", "Display compliance dashboard"],
  ["POSM Installer", "Receive task → install POSM → capture before-after proof", "Completion tracker and QC queue"],
  ["Sales", "Follow route → visit outlet → update order/sales/SKU coverage", "Sales performance and route compliance"],
  ["PG", "Check in → approach consumers → record trial/sampling/sales", "Campaign performance and PG productivity"],
  ["Recruiter", "Track request → screen candidate → manage onboarding", "Recruitment pipeline and staffing readiness"],
  ["HR / Payroll", "Manage attendance → calculate payroll → control contract/compliance", "Workforce cost and payroll dashboard"],
  ["Manager / Client", "Review KPI → drill down exception → trigger action", "Management dashboard and decision support"]
];

export const uxGroups = [
  {
    title: "Executive Overview UX",
    desc: "Help decision makers understand HubOne quickly through hero message, proof metrics, and capability snapshot."
  },
  {
    title: "Service-Based UX",
    desc: "Let clients select their operation challenge first, then show the systems, data, dashboards, and business value behind it."
  },
  {
    title: "User Journey UX",
    desc: "Show how real users work daily, from field task to data capture to management control."
  },
  {
    title: "Ecosystem / Architecture UX",
    desc: "Explain HubOne as a connected operating backbone, not a collection of disconnected tools."
  },
  {
    title: "Data-to-Decision UX",
    desc: "Visualize how field activity becomes validated data, DWH, BI dashboard, AI automation, and business action."
  },
  {
    title: "Proof / Case Study UX",
    desc: "Prove that systems are live, used daily, and continuously optimized."
  },
  {
    title: "Conversion / Consultation UX",
    desc: "Guide clients from interest to action through a service finder or consultation form."
  }
];

export const flow = [
  "Field Activity",
  "Mobile Data Capture",
  "Validation / QC / AI Checking",
  "Data Warehouse",
  "BI Superset / Power BI",
  "Management Dashboard",
  "Action / Optimization"
];
