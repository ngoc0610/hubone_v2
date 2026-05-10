export type ServiceVisual = {
  visualType: string;
  fieldScene: string;
  mobileScreen: string[];
  dashboardSignals: string[];
  evidence: string[];
  aiRedrawPrompt: string;
};

export type Service = {
  id: string;
  name: string;
  summary: string;
  users: string[];
  systems: string[];
  data: string[];
  value: string;
  visual: ServiceVisual;
};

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

export const services: Service[] = [
  {
    id: "audit",
    name: "Auditor / Perfect Store",
    summary: "Outlet scoring, checklist, photo proof, compliance validation, and execution quality dashboard.",
    users: ["Auditor", "Supervisor", "Client reviewer"],
    systems: ["Audit mobile form", "Scoring engine", "Photo proof", "AI checking", "BI dashboard"],
    data: ["Scorecard", "Outlet photo", "SKU presence", "POSM condition", "Visit GPS/time"],
    value: "Higher audit reliability, faster issue detection, and stronger outlet execution visibility.",
    visual: {
      visualType: "Perfect Store scoring board",
      fieldScene: "Auditor checking shelf execution inside a retail outlet with a mobile checklist.",
      mobileScreen: ["Outlet check-in", "Scorecard", "Photo proof", "SKU compliance", "Submit for QC"],
      dashboardSignals: ["Perfect Store score", "Issue by outlet", "Compliance by region"],
      evidence: ["GPS validated", "Photo required", "AI/QC review", "Supervisor approval"],
      aiRedrawPrompt: "Redraw a field auditor checking product display inside a Vietnamese retail outlet, holding a mobile checklist UI, professional FMCG execution context, no brand logos, clean corporate blue tone."
    }
  },
  {
    id: "merchandising",
    name: "Merchandiser",
    summary: "Display quality, stock, facing, POSM condition, and competitor observation tracking.",
    users: ["Merchandiser", "Supervisor", "Trade marketing"],
    systems: ["Store visit checklist", "Stock/facing form", "POSM photo proof", "Supervisor dashboard"],
    data: ["Display condition", "Facing count", "Stock update", "POSM status", "Competitor notes"],
    value: "Better display compliance, clearer field visibility, and stronger merchandising execution control.",
    visual: {
      visualType: "Display compliance mockup",
      fieldScene: "Merchandiser arranging shelves and checking facing, stock, and POSM condition.",
      mobileScreen: ["Visit plan", "Facing count", "Stock update", "POSM status", "Competitor note"],
      dashboardSignals: ["Display compliance", "Stock issue", "POSM health"],
      evidence: ["Before photo", "After photo", "Facing count", "Supervisor comment"],
      aiRedrawPrompt: "Redraw a merchandiser arranging FMCG products on a retail shelf while using a mobile reporting app, no visible brand logos, enterprise website style."
    }
  },
  {
    id: "posm",
    name: "POSM Installation",
    summary: "Task assignment, outlet visit, installation proof, before-after photo, QC approval, and completion tracking.",
    users: ["Installer", "Coordinator", "QC approver"],
    systems: ["Task workflow", "Outlet route", "Before-after proof", "Approval queue", "Completion dashboard"],
    data: ["Task status", "Outlet confirmation", "Before-after images", "POSM type", "Timestamp/geolocation"],
    value: "Clear installation tracking, stronger proof of execution, and faster QC validation.",
    visual: {
      visualType: "Before-after installation proof",
      fieldScene: "POSM installer completing display material setup and capturing before-after evidence.",
      mobileScreen: ["Assigned task", "Outlet detail", "Before photo", "After photo", "Request approval"],
      dashboardSignals: ["Installation coverage", "QC pending", "Completed outlet"],
      evidence: ["Before/after proof", "Geotagged", "QC approved", "Exception logged"],
      aiRedrawPrompt: "Redraw a field team installing POSM display material in a small retail store, with mobile before-after documentation, no real brand logos."
    }
  },
  {
    id: "sales",
    name: "Sales / SFA",
    summary: "Route planning, outlet visit, sales/order update, SKU coverage, promotion tracking, and KPI monitoring.",
    users: ["Salesperson", "Sales supervisor", "Business manager"],
    systems: ["Route plan", "Outlet visit tracking", "Order/sales form", "KPI dashboard"],
    data: ["Visit frequency", "Order/sales", "SKU coverage", "Promotion", "Outlet issue"],
    value: "Better sales discipline, stronger outlet coverage, and faster sales visibility.",
    visual: {
      visualType: "SFA route and outlet visit flow",
      fieldScene: "Salesperson following a route plan, visiting outlets, and updating order/SKU information.",
      mobileScreen: ["Daily route", "Outlet visit", "Order update", "SKU coverage", "Issue report"],
      dashboardSignals: ["Route compliance", "Sales trend", "SKU coverage"],
      evidence: ["Visit timestamp", "Outlet activity", "Order record", "Supervisor follow-up"],
      aiRedrawPrompt: "Redraw a salesperson using a mobile SFA app during outlet visit with route map and order update UI, FMCG market context, no brand logos."
    }
  },
  {
    id: "pg",
    name: "PG Management",
    summary: "Attendance, consumer approach, trial, sampling, gift redemption, sales reporting, and campaign KPI.",
    users: ["PG", "Field supervisor", "Campaign manager"],
    systems: ["Attendance workflow", "Trial/sampling form", "Campaign dashboard", "Performance ranking"],
    data: ["Check-in/out", "Approach count", "Trial", "Sampling", "Sales", "Gift redemption"],
    value: "Clearer campaign performance, reduced manual reporting, and better PG productivity control.",
    visual: {
      visualType: "PG productivity and campaign tracking",
      fieldScene: "Promoter at an activation booth recording consumer approach, sampling, sales, and attendance.",
      mobileScreen: ["Check-in", "Approach count", "Trial/sampling", "Sales report", "End-day summary"],
      dashboardSignals: ["PG productivity", "Sampling result", "Campaign KPI"],
      evidence: ["Attendance", "Outlet proof", "Trial count", "Daily summary"],
      aiRedrawPrompt: "Redraw a product promoter at an in-store activation booth using a mobile reporting app, no real logos, clean blue corporate design."
    }
  },
  {
    id: "activation",
    name: "Adhoc Activation",
    summary: "Campaign setup, staff assignment, daily report, sampling/trial/sales tracking, issue escalation, and client report.",
    users: ["Field staff", "Supervisor", "Client reviewer"],
    systems: ["Campaign workflow", "Mobile reporting", "Gift tracking", "Report automation", "KPI dashboard"],
    data: ["Execution log", "Trial/sampling", "Sales", "Gift redemption", "Outlet issue"],
    value: "Faster campaign setup, better execution visibility, and stronger activation governance.",
    visual: {
      visualType: "Campaign control room",
      fieldScene: "Short-term activation team executing sampling and reporting performance across multiple outlets.",
      mobileScreen: ["Campaign task", "Outlet assignment", "Trial/sampling", "Gift redemption", "Issue escalation"],
      dashboardSignals: ["Daily campaign result", "Gift usage", "Outlet completion"],
      evidence: ["Photo proof", "Gift record", "Issue ticket", "Daily recap"],
      aiRedrawPrompt: "Redraw an FMCG activation campaign in retail environment, field staff using mobile reporting, campaign dashboard overlay, no brand logos."
    }
  },
  {
    id: "recruitment",
    name: "Recruitment",
    summary: "Recruitment request, candidate pipeline, screening, interview, onboarding, and fulfillment dashboard.",
    users: ["Recruiter", "Hiring manager", "Operations lead"],
    systems: ["ERM", "Candidate database", "Screening workflow", "Onboarding tracker"],
    data: ["Candidate profile", "Source", "Screening result", "Interview status", "Onboarding status"],
    value: "Faster workforce fulfillment, clearer pipeline control, and stronger staffing readiness.",
    visual: {
      visualType: "Recruitment pipeline board",
      fieldScene: "Recruitment team managing field workforce hiring pipeline and onboarding readiness.",
      mobileScreen: ["Recruitment request", "Candidate profile", "Screening", "Interview", "Onboarding"],
      dashboardSignals: ["Fulfillment rate", "Pipeline stage", "Hiring source"],
      evidence: ["Candidate status", "Screening note", "Interview result", "Onboarding checklist"],
      aiRedrawPrompt: "Redraw a recruiter managing candidate pipeline for field workforce hiring, dashboard and kanban style UI, professional office setting, no personal data."
    }
  },
  {
    id: "elearning",
    name: "E-learning",
    summary: "Course assignment, learning content, testing, completion tracking, certification, and training dashboard.",
    users: ["Learner", "Trainer", "Operations manager"],
    systems: ["Course module", "Test module", "Completion tracker", "Training dashboard"],
    data: ["Enrollment", "Completion", "Test score", "Certification", "Training compliance"],
    value: "Standardized training, faster onboarding, and better knowledge control.",
    visual: {
      visualType: "Training completion dashboard",
      fieldScene: "Distributed field users learning standard operating procedures through mobile e-learning modules.",
      mobileScreen: ["Assigned course", "Lesson", "Quiz", "Score", "Certificate"],
      dashboardSignals: ["Completion rate", "Average score", "Training compliance"],
      evidence: ["Test result", "Certificate", "Completion date", "Learner status"],
      aiRedrawPrompt: "Redraw field staff learning on a mobile e-learning platform with training dashboard overlay, clean corporate style, no personal details."
    }
  },
  {
    id: "census",
    name: "Trade Census",
    summary: "On-field survey, outlet profiling, geotagging, channel classification, market data validation, and mapping.",
    users: ["Surveyor", "Supervisor", "Planning team"],
    systems: ["Survey mobile form", "Geotagging", "Outlet profile database", "DWH integration"],
    data: ["Outlet profile", "Location", "Channel", "Category", "Competitor", "Market notes"],
    value: "More reliable outlet universe data, better coverage planning, and stronger market insight.",
    visual: {
      visualType: "Outlet universe mapping",
      fieldScene: "Surveyor collecting outlet profile, channel classification, and location data for market universe building.",
      mobileScreen: ["Outlet profile", "GPS capture", "Channel type", "Category check", "Submit survey"],
      dashboardSignals: ["Outlet universe", "Coverage map", "Channel mix"],
      evidence: ["GPS coordinate", "Outlet photo", "Profile completeness", "Validation status"],
      aiRedrawPrompt: "Redraw a field surveyor collecting outlet census data with mobile app, map pins and store profile UI, Vietnam urban retail context, no logos."
    }
  },
  {
    id: "hrm",
    name: "HRM",
    summary: "Employee profile, attendance, contract, payroll, bonus, insurance, tax, leave, and compliance control.",
    users: ["HR", "Payroll officer", "Operations manager"],
    systems: ["Employee database", "Attendance", "Contract", "Payroll", "HR dashboard"],
    data: ["Employee profile", "Attendance", "Contract", "Payroll input", "Bonus", "Compliance"],
    value: "Reduced manual HR workload, stronger payroll accuracy, and better workforce control.",
    visual: {
      visualType: "Workforce operations control",
      fieldScene: "Back-office HR and payroll team managing employee lifecycle, attendance, payroll, and compliance.",
      mobileScreen: ["Employee profile", "Attendance", "Contract", "Payroll", "Compliance"],
      dashboardSignals: ["Workforce cost", "Payroll status", "Contract compliance"],
      evidence: ["Attendance record", "Contract status", "Payroll log", "Approval history"],
      aiRedrawPrompt: "Redraw HR operations team managing payroll and workforce dashboard, employee profile cards and attendance data, no personal information."
    }
  },
  {
    id: "dwh-bi-ai",
    name: "DWH / BI / AI",
    summary: "Data warehouse, Superset, Power BI, AI checking, OCR, workflow automation, and report automation.",
    users: ["Data team", "BI analyst", "Manager", "Client reviewer"],
    systems: ["Data Warehouse", "Superset", "Power BI", "AI checking", "OCR", "Workflow automation"],
    data: ["Field data", "Workforce data", "Survey data", "Dashboard data", "Exception logs"],
    value: "One source of truth, faster analytics, better decision quality, and less manual work.",
    visual: {
      visualType: "Command center dashboard",
      fieldScene: "Data command center connecting field systems, workforce data, BI dashboards, and AI checking flows.",
      mobileScreen: ["Data source", "Validation", "DWH", "BI dashboard", "Automation trigger"],
      dashboardSignals: ["Data quality", "KPI trend", "Exception alert"],
      evidence: ["Data lineage", "Validation log", "Refresh status", "Automation history"],
      aiRedrawPrompt: "Redraw a premium enterprise command center showing data warehouse, BI dashboards, AI automation, and field operation data streams, clean blue-white interface."
    }
  }
];

export const journeys = [
  ["Auditor", "Visit outlet â†’ complete scorecard â†’ capture photos â†’ submit result", "Perfect Store dashboard and issue tracking"],
  ["Merchandiser", "Check display â†’ update stock/facing â†’ capture POSM proof", "Display compliance dashboard"],
  ["POSM Installer", "Receive task â†’ install POSM â†’ capture before-after proof", "Completion tracker and QC queue"],
  ["Sales", "Follow route â†’ visit outlet â†’ update order/sales/SKU coverage", "Sales performance and route compliance"],
  ["PG", "Check in â†’ approach consumers â†’ record trial/sampling/sales", "Campaign performance and PG productivity"],
  ["Recruiter", "Track request â†’ screen candidate â†’ manage onboarding", "Recruitment pipeline and staffing readiness"],
  ["HR / Payroll", "Manage attendance â†’ calculate payroll â†’ control contract/compliance", "Workforce cost and payroll dashboard"],
  ["Manager / Client", "Review KPI â†’ drill down exception â†’ trigger action", "Management dashboard and decision support"]
];

export const uxGroups = [
  {
    title: "Executive Overview UX",
    desc: "Help decision makers understand HubOne quickly through hero message, proof metrics, and capability snapshot."
  },
  {
    title: "Service-Based UX",
    desc: "Let clients select their operation challenge first, then show systems, data, dashboards, and business value."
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

export const visualPrinciples = [
  {
    title: "Redraw, do not copy",
    desc: "Use online references only for operational realism, then redraw as original enterprise illustrations or UI mockups."
  },
  {
    title: "Proof without leakage",
    desc: "Use mock data, abstract outlet names, blurred evidence zones, and no real client logos or personal information."
  },
  {
    title: "Field + system together",
    desc: "Each visual should combine a real field scene, a mobile workflow, and a dashboard or management output."
  },
  {
    title: "Client-facing trust",
    desc: "Visuals should feel practical, controlled, and business-ready, not decorative or generic AI artwork."
  }
];
