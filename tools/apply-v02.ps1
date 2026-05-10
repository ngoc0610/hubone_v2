$ErrorActionPreference = "Stop"

$root = "D:\HuboneSpecs"
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupRoot = Join-Path $root "backups"
$backup = Join-Path $backupRoot "backup_before_v02_$timestamp"

Write-Host "HubOne v0.2 patch starting..." -ForegroundColor Cyan

if (!(Test-Path $root)) {
  throw "Project folder not found: $root"
}

New-Item -ItemType Directory -Force -Path $backup | Out-Null

Write-Host "Creating backup: $backup" -ForegroundColor Cyan

Copy-Item "$root\src\App.tsx" "$backup\App.tsx" -Force -ErrorAction SilentlyContinue
Copy-Item "$root\src\data\huboneContent.ts" "$backup\huboneContent.ts" -Force -ErrorAction SilentlyContinue
Copy-Item "$root\src\index.css" "$backup\index.css" -Force -ErrorAction SilentlyContinue

Set-Content -Encoding UTF8 -Path "$backup\RESTORE_THIS_BACKUP.ps1" -Value @"
`$ErrorActionPreference = "Stop"
`$root = "D:\HuboneSpecs"
`$backup = "$backup"

Write-Host "Restoring backup from: `$backup" -ForegroundColor Yellow

Copy-Item "`$backup\App.tsx" "`$root\src\App.tsx" -Force
Copy-Item "`$backup\huboneContent.ts" "`$root\src\data\huboneContent.ts" -Force
Copy-Item "`$backup\index.css" "`$root\src\index.css" -Force -ErrorAction SilentlyContinue

Write-Host "Restore completed. Run: npm run dev" -ForegroundColor Green
"@

Write-Host "Writing v0.2 data file..." -ForegroundColor Cyan

Set-Content -Encoding UTF8 -Path "$root\src\data\huboneContent.ts" -Value @'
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
'@

Write-Host "Writing v0.2 App file..." -ForegroundColor Cyan

Set-Content -Encoding UTF8 -Path "$root\src\App.tsx" -Value @'
import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Eye,
  Image,
  Layers3,
  MapPinned,
  Menu,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow
} from "lucide-react";
import {
  ecosystemLayers,
  flow,
  journeys,
  metrics,
  services,
  uxGroups,
  visualPrinciples,
  type ServiceVisual
} from "./data/huboneContent";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

export default function App() {
  const [selectedService, setSelectedService] = useState(services[0].id);

  const currentService = useMemo(() => {
    return services.find((service) => service.id === selectedService) ?? services[0];
  }, [selectedService]);

  return (
    <div className="min-h-screen text-slate-950">
      <Header />

      <main>
        <section id="overview" className="section-shell">
          <div className="container-shell">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.45 }}
              className="glass-panel overflow-hidden p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="kicker">HubOne Capability Website v0.2</div>
                  <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                    Field-Driven Technology for Real FMCG Execution
                  </h1>
                  <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    HubOne connects field operations, workforce workflows, outlet data,
                    dashboards, AI, and continuous optimization into one operating
                    ecosystem for better visibility, control, and execution speed.
                  </p>

                  <div className="mt-6 inline-flex rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800">
                    Built from field reality. Proven at FMCG scale. Optimized every day.
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#services" className="btn-primary">
                      Explore Services <ArrowRight className="ml-2" size={16} />
                    </a>
                    <a href="#visual-lab" className="btn-secondary">
                      View Visual Proof Lab
                    </a>
                  </div>
                </div>

                <HeroSystemVisual />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="pb-12">
          <div className="container-shell grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric, index) => (
              <AnimatedCard key={metric.label} delay={index * 0.05}>
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                  {metric.label}
                </div>
                <div className="mt-4 text-4xl font-semibold tracking-tight">
                  {metric.value}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {metric.detail}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </section>

        <section className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="Strategic difference"
              title="Not only tech. Field experts, live operation, data, BI, AI, and continuous optimization."
              body="The strongest message is that HubOne is not a demo platform or standalone software. It is an operating ecosystem shaped by real field execution and used in daily business operations."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <ValueCard
                icon={<MapPinned />}
                title="Field reality"
                body="Systems are designed from real outlet, route, supervisor, PG, merchandiser, auditor, and back-office workflows."
              />
              <ValueCard
                icon={<Workflow />}
                title="Operating systems"
                body="HubOne supports field operation, workforce, HRM, recruitment, training, BI, DWH, AI, and automation."
              />
              <ValueCard
                icon={<BarChart3 />}
                title="Data-to-decision"
                body="Field activity flows into validated data, data warehouse, dashboards, and action-oriented management views."
              />
              <ValueCard
                icon={<Sparkles />}
                title="Daily optimization"
                body="Live usage creates feedback loops from real users, helping improve workflows, data quality, and output."
              />
            </div>
          </div>
        </section>

        <section id="ecosystem" className="section-shell">
          <div className="container-shell">
            <SectionTitle
              kicker="HubOne ecosystem"
              title="The operating backbone behind field execution services."
              body="HubOne should be understood as a connected ecosystem: field systems, workforce systems, data warehouse, BI dashboards, AI automation, governance, and continuous improvement."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <AnimatedCard>
                <div className="kicker">Operating stack</div>
                <div className="space-y-3">
                  <StackItem icon={<Bot />} title="AI & Automation" text="AI checking, OCR, alerts, workflow and report automation." />
                  <StackItem icon={<BarChart3 />} title="BI & Decision Layer" text="Superset, Power BI, KPI dashboards, client reports." />
                  <StackItem icon={<Database />} title="Data Foundation" text="Data Warehouse, data marts, master data, store universe." />
                  <StackItem icon={<Users />} title="Workforce Management" text="Recruitment, HRM, payroll, attendance, e-learning." />
                  <StackItem icon={<MapPinned />} title="Field Operation Systems" text="Audit, merchandising, POSM, sales, PG, activation, trade census." />
                </div>
              </AnimatedCard>

              <div className="grid gap-4 md:grid-cols-2">
                {ecosystemLayers.map((layer, index) => (
                  <AnimatedCard key={layer.title} delay={index * 0.04}>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">{layer.title}</h3>
                      <div className="rounded-2xl bg-sky-50 p-3 text-sky-700">
                        {index === 0 ? <MapPinned size={18} /> : index === 1 ? <Users size={18} /> : index === 2 ? <Database size={18} /> : index === 3 ? <BarChart3 size={18} /> : index === 4 ? <Bot size={18} /> : <ShieldCheck size={18} />}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{layer.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {layer.items.map((item) => (
                        <span key={item} className="chip">{item}</span>
                      ))}
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="Service-first UX"
              title="Choose the operation challenge. See how HubOne supports it."
              body="Clients usually think by service or business pain point. This section maps each service to users, systems, captured data, business value, and now practical visual proof direction."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
              <AnimatedCard>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        currentService.id === service.id
                          ? "border-slate-950 bg-slate-950 text-white shadow-card"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="font-semibold">{service.name}</div>
                      <p className={`mt-2 text-sm leading-6 ${currentService.id === service.id ? "text-slate-200" : "text-slate-600"}`}>
                        {service.summary}
                      </p>
                    </button>
                  ))}
                </div>
              </AnimatedCard>

              <AnimatedCard>
                <div className="grid gap-8 2xl:grid-cols-[0.95fr_1.05fr]">
                  <div>
                    <div className="kicker">Selected service</div>
                    <h3 className="text-3xl font-semibold tracking-tight">{currentService.name}</h3>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                      {currentService.summary}
                    </p>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                      <InfoBox title="Users involved" items={currentService.users} />
                      <InfoBox title="HubOne systems" items={currentService.systems} />
                      <InfoBox title="Data captured" items={currentService.data} />
                      <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                        <div className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                          Business value
                        </div>
                        <p className="mt-3 text-sm leading-7 text-slate-700">
                          {currentService.value}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ServiceVisualPreview serviceName={currentService.name} visual={currentService.visual} />
                </div>
              </AnimatedCard>
            </div>
          </div>
        </section>

        <section id="visual-lab" className="section-shell">
          <div className="container-shell">
            <SectionTitle
              kicker="Visual proof lab"
              title="Practical visual placeholders for each service."
              body="v0.2 adds a visual system that can later be replaced by sanitized real screenshots, AI-redrawn field scenes, or custom UI mockups. Each visual combines field context, mobile workflow, evidence, and dashboard output."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {services.map((service, index) => (
                <AnimatedCard key={service.id} delay={index * 0.025}>
                  <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="kicker mb-0">Visual slot</div>
                        <span className="chip">{service.visual.visualType}</span>
                      </div>
                      <h3 className="mt-5 text-xl font-semibold tracking-tight">{service.name}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {service.visual.fieldScene}
                      </p>

                      <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                          <Image size={14} />
                          AI redraw direction
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                          {service.visual.aiRedrawPrompt}
                        </p>
                      </div>
                    </div>

                    <MiniVisualSystem visual={service.visual} />
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        <section id="journeys" className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="User Journey UX"
              title="Designed around real field users and daily workflows."
              body="This section makes the website practical. It shows how each user role operates daily and how the system turns their actions into data and management control."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {journeys.map(([role, task, output], index) => (
                <AnimatedCard key={role} delay={index * 0.035}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    {index % 4 === 0 ? <ClipboardCheck size={18} /> : index % 4 === 1 ? <MonitorSmartphone size={18} /> : index % 4 === 2 ? <Users size={18} /> : <BarChart3 size={18} />}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{role}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{task}</p>
                  <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                    <span className="font-semibold">Output:</span> {output}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell">
          <div className="container-shell">
            <SectionTitle
              kicker="Data-to-decision UX"
              title="From field activity to business decision."
              body="This is the core logic for proving HubOne's value: field actions become validated data, governed DWH, BI visibility, and action."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-7">
              {flow.map((step, index) => (
                <motion.div
                  key={step}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="panel relative p-5 lg:col-span-1"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <div className="mt-4 text-sm font-semibold">{step}</div>
                  {index < flow.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-slate-300 lg:block" size={24} />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <DashboardMock title="Power BI Executive View" desc="Client-facing visibility for KPI, trend, regional performance, and drill-down analysis." />
              <DashboardMock title="Superset Operational View" desc="Fast internal monitoring for daily operation, issue tracking, and performance slicing." />
              <DashboardMock title="AI Checking & Automation" desc="Validation, OCR, image review, exception alerts, and report automation." />
            </div>
          </div>
        </section>

        <section id="ux" className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="Recommended UX groups"
              title="Service-first, ecosystem-backed, data-driven UX."
              body="These are the UX groups recommended for applying HubOne Specs v1.0 into a real website, demo, or client-facing experience."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {uxGroups.map((item, index) => (
                <AnimatedCard key={item.title} delay={index * 0.04}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                      <Layers3 size={18} />
                    </div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.desc}</p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell">
          <div className="container-shell">
            <SectionTitle
              kicker="Visual governance"
              title="How to use research and AI-redrawn visuals safely."
              body="This website can use references from market images, retail execution photos, and software screenshots, but the final assets should be original redraws, mockups, or sanitized screenshots."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {visualPrinciples.map((item, index) => (
                <AnimatedCard key={item.title} delay={index * 0.04}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    {index === 0 ? <Image size={18} /> : index === 1 ? <ShieldCheck size={18} /> : index === 2 ? <MonitorSmartphone size={18} /> : <Eye size={18} />}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.desc}</p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell pt-8">
          <div className="container-shell">
            <div className="glass-panel p-6 sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="kicker">v0.3 direction</div>
                  <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                    Next step: turn placeholders into 3 distinct website UX/UI directions.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                    v0.2 gives the practical visual layer. The next version can fork this into three clearly different experiences:
                    Command Center UX, Service Marketplace UX, and Field Journey Storytelling UX.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#visual-lab" className="btn-primary">Review visual placeholders</a>
                    <a href="#services" className="btn-secondary">Back to service map</a>
                  </div>
                </div>

                <div className="panel p-6">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    v0.2 added
                  </div>
                  <div className="mt-5 space-y-3">
                    {["Service-specific visual mockups", "Mobile workflow preview", "Dashboard signal preview", "Field evidence chips", "AI redraw prompt per service"].map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 text-emerald-600" size={17} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <Layers3 size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold">HubOne</div>
            <div className="text-xs text-slate-500">Field-Driven Technology</div>
          </div>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#ecosystem">Ecosystem</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#services">Services</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#visual-lab">Visual Lab</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#ux">UX Groups</a>
          <a className="btn-primary py-2" href="#contact">Next</a>
        </nav>
        <div className="lg:hidden">
          <Menu size={22} />
        </div>
      </div>
    </header>
  );
}

function SectionTitle({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div>
      <div className="kicker">{kicker}</div>
      <h2 className="max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{body}</p>
    </div>
  );
}

function AnimatedCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.38, delay }}
      className="panel p-6"
    >
      {children}
    </motion.div>
  );
}

function HeroSystemVisual() {
  return (
    <div className="panel p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Operating ecosystem
          </div>
          <div className="mt-2 text-lg font-semibold">HubOne Control Layer</div>
        </div>
        <span className="chip">Live operation</span>
      </div>

      <div className="space-y-3">
        <StackItem icon={<Bot />} title="AI & Automation" text="AI checking, OCR, alerts, automation" />
        <StackItem icon={<BarChart3 />} title="BI Superset / Power BI" text="Dashboards, reports, KPI visibility" />
        <StackItem icon={<Database />} title="Data Warehouse" text="DWH, data marts, master data" />
        <StackItem icon={<Users />} title="Workforce Systems" text="Recruitment, HRM, payroll, e-learning" />
        <StackItem icon={<MapPinned />} title="Field Systems" text="Audit, merchandiser, POSM, sales, PG, activation" />
      </div>

      <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        v0.2 direction: replace this slot with an AI-redrawn ecosystem scene or sanitized command-center screenshot.
      </div>
    </div>
  );
}

function StackItem({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-1 text-sm leading-6 text-slate-600">{text}</div>
      </div>
    </div>
  );
}

function ValueCard({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <AnimatedCard>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
    </AnimatedCard>
  );
}

function InfoBox({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{title}</div>
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
            <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={16} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceVisualPreview({ serviceName, visual }: { serviceName: string; visual: ServiceVisual }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Practical visual
          </div>
          <div className="mt-1 text-lg font-semibold">{visual.visualType}</div>
        </div>
        <span className="chip">{serviceName}</span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
        <PhoneMock visual={visual} />
        <div className="space-y-4">
          <DashboardSignal visual={visual} />
          <EvidencePanel visual={visual} />
        </div>
      </div>
    </div>
  );
}

function MiniVisualSystem({ visual }: { visual: ServiceVisual }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div className="grid gap-4 sm:grid-cols-[0.75fr_1.25fr]">
        <PhoneMock visual={visual} compact />
        <div className="space-y-4">
          <DashboardSignal visual={visual} />
          <EvidencePanel visual={visual} />
        </div>
      </div>
    </div>
  );
}

function PhoneMock({ visual, compact = false }: { visual: ServiceVisual; compact?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[220px] rounded-[2rem] border border-slate-300 bg-slate-950 p-2 shadow-card">
      <div className="rounded-[1.45rem] bg-white p-3">
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-slate-300" />
        <div className="rounded-2xl bg-slate-950 p-3 text-white">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200">
            Field App
          </div>
          <div className="mt-2 text-sm font-semibold">{visual.visualType}</div>
        </div>

        <div className="mt-3 space-y-2">
          {visual.mobileScreen.slice(0, compact ? 4 : 5).map((item, index) => (
            <div key={item} className="flex items-center gap-2 rounded-xl bg-slate-50 p-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-[11px] font-semibold text-sky-700">
                {index + 1}
              </div>
              <div className="text-xs font-medium text-slate-700">{item}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-[11px] leading-5 text-slate-500">
          Mock data only. Replace later with sanitized screenshot or AI-redrawn UI.
        </div>
      </div>
    </div>
  );
}

function DashboardSignal({ visual }: { visual: ServiceVisual }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Dashboard signals
        </div>
        <BarChart3 size={18} className="text-sky-700" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {visual.dashboardSignals.map((signal, index) => (
          <div key={signal} className="rounded-xl bg-slate-50 p-3">
            <div className="text-lg font-semibold text-slate-950">
              {index === 0 ? "92%" : index === 1 ? "+12" : "24"}
            </div>
            <div className="mt-1 text-[11px] leading-4 text-slate-500">{signal}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EvidencePanel({ visual }: { visual: ServiceVisual }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Evidence layer
        </div>
        <ShieldCheck size={18} className="text-emerald-600" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {visual.evidence.map((item) => (
          <span key={item} className="chip">{item}</span>
        ))}
      </div>
    </div>
  );
}

function DashboardMock({ title, desc }: { title: string; desc: string }) {
  return (
    <AnimatedCard>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Dashboard mockup</div>
          <h3 className="mt-2 text-lg font-semibold">{title}</h3>
        </div>
        <BarChart3 className="text-sky-700" size={22} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-500">KPI</div>
          <div className="mt-2 text-xl font-semibold">92%</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-500">Trend</div>
          <div className="mt-2 text-xl font-semibold">+12%</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-xs text-slate-500">Issue</div>
          <div className="mt-2 text-xl font-semibold">24</div>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-600">{desc}</p>
    </AnimatedCard>
  );
}
'@

Write-Host "v0.2 patch applied." -ForegroundColor Green
Write-Host "Backup created at: $backup" -ForegroundColor Yellow
Write-Host "Restore file: $backup\RESTORE_THIS_BACKUP.ps1" -ForegroundColor Yellow

if (!(Test-Path "$root\node_modules")) {
  Write-Host "node_modules not found. Running npm install..." -ForegroundColor Cyan
  Set-Location $root
  npm install
}

Write-Host "Starting dev server..." -ForegroundColor Green
Set-Location $root
npm run dev