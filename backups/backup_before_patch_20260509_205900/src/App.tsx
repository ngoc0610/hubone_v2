import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  Layers3,
  MapPinned,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow
} from "lucide-react";
import { metrics } from "./data/huboneContent";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

type ServiceMeta = {
  id: string;
  title: string;
  menuSubtitle: string;
  valueStatement: string;
  ecosystemLayer: string;
  ecosystemFlow: string;
  tags: string[];
  prefix: string;
  previewTitles: string[];
};

type ServiceGroup = {
  id: string;
  title: string;
  subtitle: string;
  serviceIds: string[];
};

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "market-execution",
    title: "Market Execution Systems",
    subtitle: "Systems for outlet-level execution, field activities, and market operation control.",
    serviceIds: ["audit", "merchandising", "posm", "sales", "pg", "activation"]
  },
  {
    id: "people-capability",
    title: "People & Capability Systems",
    subtitle: "Systems for workforce fulfillment, people operation, training, and field readiness.",
    serviceIds: ["recruitment", "hrm", "elearning"]
  },
  {
    id: "data-intelligence",
    title: "Data & Intelligence Systems",
    subtitle: "Systems for outlet data, BI visibility, data warehouse, and AI automation.",
    serviceIds: ["census", "bi-platform", "data-warehouse", "ai-automation"]
  }
];

const SERVICE_CLIENTS: Record<string, { name: string; logo?: string }[]> = {
  audit: [
    { name: "Heineken" },
    { name: "SABECO" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  merchandising: [
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  posm: [
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Panasonic" }
  ],
  sales: [
    { name: "Heineken" },
    { name: "SABECO" },
    { name: "Regional Distributor" }
  ],
  pg: [
    { name: "Abbott" },
    { name: "L'Oréal" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  activation: [
    { name: "Heineken" },
    { name: "Abbott" },
    { name: "L'Oréal" }
  ],
  recruitment: [
    { name: "Unilever", logo: "/assets/logos/unilever.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "ACACY Internal" }
  ],
  hrm: [
    { name: "ACACY Internal" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" }
  ],
  elearning: [
    { name: "Mondelez Kinh Đô", logo: "/assets/logos/mondelez-kinhdo.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  census: [
    { name: "Heineken" },
    { name: "SABECO" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  "bi-platform": [
    { name: "ACACY Internal" },
    { name: "Heineken" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  "data-warehouse": [
    { name: "ACACY Internal" },
    { name: "Heineken" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  "ai-automation": [
    { name: "ACACY Internal" },
    { name: "Heineken" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ]
};

const SERVICE_META: Record<string, ServiceMeta> = {
  audit: {
    id: "audit",
    title: "Audit / Perfect Store",
    menuSubtitle: "Outlet compliance audit",
    valueStatement:
      "Helps clients audit outlet execution quality, validate evidence, detect compliance gaps, and improve Perfect Store performance.",
    ecosystemLayer: "Field Audit & Compliance Layer",
    ecosystemFlow: "Outlet Visit → Scorecard → Photo Proof → QC Review",
    tags: ["Audit", "Perfect Store", "Scorecard", "Photo Proof", "QC"],
    prefix: "audit",
    previewTitles: ["Outlet Checklist", "Scorecard", "Photo Proof", "QC Review"]
  },
  merchandising: {
    id: "merchandising",
    title: "Merchandising",
    menuSubtitle: "Retail display execution",
    valueStatement:
      "Helps field teams monitor display quality, stock, facing, POSM condition, and competitor visibility at outlet level.",
    ecosystemLayer: "Market Execution Layer",
    ecosystemFlow: "Outlet Visit → Display Check → Issue Capture → Supervisor Review",
    tags: ["Merchandising", "Stock", "Facing", "POSM", "Retail Display"],
    prefix: "merchandising",
    previewTitles: ["Display Check", "Stock & Facing", "POSM Condition", "Supervisor Review"]
  },
  posm: {
    id: "posm",
    title: "POSM Installation",
    menuSubtitle: "Installation tracking",
    valueStatement:
      "Helps teams assign installation tasks, capture before-after proof, control QC approval, and track completion by outlet.",
    ecosystemLayer: "Market Execution Layer",
    ecosystemFlow: "Task Assignment → Installation Proof → QC Approval → Completion",
    tags: ["POSM", "Installation", "Photo Proof", "QC", "Completion"],
    prefix: "posm",
    previewTitles: ["Task Assignment", "Before Photo", "After Photo", "QC Approval"]
  },
  sales: {
    id: "sales",
    title: "Sales / SFA",
    menuSubtitle: "Outlet visit & sales tracking",
    valueStatement:
      "Helps sales teams plan routes, update outlet visits, monitor order activity, track SKU coverage, and follow sales KPIs.",
    ecosystemLayer: "Sales Execution Layer",
    ecosystemFlow: "Route Plan → Outlet Visit → Sales Update → KPI Tracking",
    tags: ["Sales / SFA", "Outlet Visit", "Order", "SKU Coverage", "KPI"],
    prefix: "sales",
    previewTitles: ["Route Plan", "Outlet Visit", "Order Update", "Sales KPI"]
  },
  pg: {
    id: "pg",
    title: "PG Management",
    menuSubtitle: "PG activity control",
    valueStatement:
      "Helps manage PG attendance, consumer approach, trial, sampling, gift redemption, and campaign performance reporting.",
    ecosystemLayer: "Consumer Activation Layer",
    ecosystemFlow: "Attendance → Consumer Approach → Trial → Sales Report",
    tags: ["PG", "Attendance", "Trial", "Sampling", "Sales"],
    prefix: "pg",
    previewTitles: ["Attendance", "Consumer Approach", "Trial & Sampling", "Campaign KPI"]
  },
  activation: {
    id: "activation",
    title: "Activation",
    menuSubtitle: "Campaign execution",
    valueStatement:
      "Helps activation teams set up campaigns, assign staff, track daily execution, escalate issues, and prepare client reports.",
    ecosystemLayer: "Activation Operation Layer",
    ecosystemFlow: "Campaign Setup → Staff Assignment → Daily Report → Client Review",
    tags: ["Activation", "Campaign", "Sampling", "Trial", "Client Report"],
    prefix: "activation",
    previewTitles: ["Campaign Setup", "Staff Assignment", "Daily Report", "Client Review"]
  },
  recruitment: {
    id: "recruitment",
    title: "Recruitment",
    menuSubtitle: "Staffing pipeline",
    valueStatement:
      "Helps operations manage recruitment requests, candidate pipelines, interview status, onboarding, and staffing fulfillment.",
    ecosystemLayer: "People & Capability Layer",
    ecosystemFlow: "Request → Candidate Pipeline → Interview → Onboarding",
    tags: ["Recruitment", "Pipeline", "Interview", "Onboarding"],
    prefix: "recruitment",
    previewTitles: ["Request Pipeline", "Candidate Profile", "Interview Tracking", "Onboarding"]
  },
  hrm: {
    id: "hrm",
    title: "HRM",
    menuSubtitle: "People operation",
    valueStatement:
      "Helps manage employee profiles, attendance, contracts, payroll input, leave, compliance, and workforce administration.",
    ecosystemLayer: "People & Capability Layer",
    ecosystemFlow: "Employee Profile → Attendance → Contract → Payroll",
    tags: ["HRM", "Attendance", "Contract", "Payroll", "Compliance"],
    prefix: "hrm",
    previewTitles: ["Employee Profile", "Attendance", "Contract", "Payroll"]
  },
  elearning: {
    id: "elearning",
    title: "E-learning",
    menuSubtitle: "Training readiness",
    valueStatement:
      "Helps distributed field teams complete required training, track readiness, and standardize knowledge before execution.",
    ecosystemLayer: "People & Capability Layer",
    ecosystemFlow: "HRM → Recruitment → E-learning → Field Readiness",
    tags: ["Training", "Completion", "Certification", "Readiness"],
    prefix: "elearning",
    previewTitles: ["Mobile Home", "Learner Progress", "Course Library", "Manager View"]
  },
  census: {
    id: "census",
    title: "Trade Census",
    menuSubtitle: "Outlet universe",
    valueStatement:
      "Helps build a structured outlet universe through on-field survey, GPS capture, channel classification, and market coverage mapping.",
    ecosystemLayer: "Data Foundation Layer",
    ecosystemFlow: "Outlet Survey → GPS Capture → Classification → Master Data",
    tags: ["Trade Census", "Outlet Universe", "GPS", "Survey", "Master Data"],
    prefix: "census",
    previewTitles: ["Outlet Survey", "GPS Capture", "Outlet Profile", "Coverage Map"]
  },
  "bi-platform": {
    id: "bi-platform",
    title: "BI Platform",
    menuSubtitle: "Power BI + Superset",
    valueStatement:
      "Helps management teams monitor KPIs, review field performance, track execution gaps, and make faster decisions through Power BI and Superset dashboards.",
    ecosystemLayer: "Data & Intelligence Layer",
    ecosystemFlow: "Validated Data → KPI Model → Dashboard → Management Action",
    tags: ["Power BI", "Superset", "KPI", "Dashboard", "Client Report"],
    prefix: "bi",
    previewTitles: ["Executive Dashboard", "Supervisor View", "KPI Drilldown", "Client Report"]
  },
  "data-warehouse": {
    id: "data-warehouse",
    title: "Data Warehouse",
    menuSubtitle: "Central data layer",
    valueStatement:
      "Helps centralize field activity, workforce data, outlet universe, operation logs, and reporting marts into a governed data foundation.",
    ecosystemLayer: "Data & Intelligence Layer",
    ecosystemFlow: "Source Systems → Data Warehouse → Data Mart → BI / AI Output",
    tags: ["DWH", "Data Mart", "Master Data", "Governance", "Reporting Layer"],
    prefix: "dwh",
    previewTitles: ["Data Flow", "Data Model", "Master Data", "Reporting Mart"]
  },
  "ai-automation": {
    id: "ai-automation",
    title: "AI / Automation",
    menuSubtitle: "Evidence automation",
    valueStatement:
      "Helps teams validate field evidence, detect exceptions, automate checking, and reduce manual review workload.",
    ecosystemLayer: "Data & Intelligence Layer",
    ecosystemFlow: "Field Evidence → AI Checking → Exception Alert → Action Follow-up",
    tags: ["AI Checking", "OCR", "Image Validation", "Exception Alert", "Report Automation"],
    prefix: "ai",
    previewTitles: ["AI Evidence Review", "Image Validation", "OCR Checking", "Exception Alert", "Report Automation", "Workflow Control"]
  }
};

function getServiceMeta(serviceId: string): ServiceMeta {
  return SERVICE_META[serviceId] ?? SERVICE_META.elearning;
}

function getServiceClients(serviceId: string) {
  return SERVICE_CLIENTS[serviceId] ?? [{ name: "Leading FMCG Client" }, { name: "Regional Client" }];
}

function getPreviewSources(prefix: string, screenIndex: number) {
  const no = String(screenIndex + 1).padStart(2, "0");
  const simpleNo = String(screenIndex + 1);

  return [
    `/assets/previews/${prefix}_${no}.jpg`,
    `/assets/previews/${prefix}_${no}.png`,
    `/assets/previews/${prefix}_${no}.jpeg`,
    `/assets/previews/${prefix}_${no}.webp`,
    `/assets/${prefix}_${no}.jpg`,
    `/assets/${prefix}_${no}.png`,
    `/assets/${prefix}_${no}.jpeg`,
    `/assets/${prefix}_${no}.webp`,
    `/assets/${prefix}_${simpleNo}.jpg`,
    `/assets/${prefix}_${simpleNo}.png`,
    `/assets/${prefix}_${simpleNo}.jpeg`,
    `/assets/${prefix}_${simpleNo}.webp`
  ];
}

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState("elearning");

  const currentService = useMemo(() => {
    return getServiceMeta(selectedServiceId);
  }, [selectedServiceId]);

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
              <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                <div>
                  <div className="kicker">HubOne Commercial Excellence Ecosystem</div>
                  <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                    Field-Driven Technology for Real FMCG Execution
                  </h1>
                  <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    HubOne connects commercial operations, field execution, workforce workflows,
                    outlet data, dashboards, AI, and continuous optimization into one operating
                    ecosystem for better visibility, control, and execution speed.
                  </p>

                  <div className="mt-6 inline-flex rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800">
                    Built from field reality. Proven at FMCG scale. Optimized every day.
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#services" className="btn-primary">
                      Explore Services <ArrowRight className="ml-2" size={16} />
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

        <section id="services" className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="Service-first UX"
              title="Choose the operation challenge. See how HubOne supports it."
              body="This section is structured as an interactive system explorer: grouped service navigation, business proof, client usage, and system screen preview."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[320px_420px_minmax(0,1fr)] 2xl:grid-cols-[340px_460px_minmax(0,1fr)]">
              <AnimatedCard className="xl:sticky xl:top-24 xl:self-start">
                <GroupedServiceSelector
                  groups={SERVICE_GROUPS}
                  currentServiceId={currentService.id}
                  onSelect={setSelectedServiceId}
                />
              </AnimatedCard>

              <AnimatedCard className="xl:sticky xl:top-24 xl:self-start">
                <ServiceProofPanel service={currentService} />
              </AnimatedCard>

              <AnimatedCard>
                <SystemScreenPanel service={currentService} />
              </AnimatedCard>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell pt-8">
          <div className="container-shell">
            <div className="glass-panel p-6 sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="kicker">Next step</div>
                  <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                    Map client operation challenges into HubOne service solutions.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                    The website now focuses on the key proposal narrative: strategic difference,
                    service use cases, client usage, and system interface preview.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#services" className="btn-primary">Explore services</a>
                  </div>
                </div>

                <div className="panel p-6">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    Website focus
                  </div>
                  <div className="mt-5 space-y-3">
                    {[
                      "Commercial excellence positioning",
                      "Strategic difference",
                      "Grouped system explorer",
                      "Client usage examples",
                      "System screen previews"
                    ].map((item) => (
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
            <div className="text-xs text-slate-500">Commercial Excellence Ecosystem</div>
          </div>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#services">Services</a>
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

function AnimatedCard({
  children,
  delay = 0,
  className = ""
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.38, delay }}
      className={`panel p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function HeroSystemVisual() {
  const systems = [
    {
      title: "HRM System",
      text: "Employee profile, attendance, contract, payroll input, leave, compliance, and workforce operation control."
    },
    {
      title: "Recruitment System",
      text: "Recruitment request, candidate pipeline, screening, interview, onboarding, and staffing fulfillment visibility."
    },
    {
      title: "E-learning System",
      text: "Course assignment, mobile learning, testing, completion tracking, certification, and training readiness dashboard."
    },
    {
      title: "Trade Census System",
      text: "Outlet profiling, on-field survey, GPS capture, channel classification, and outlet universe development."
    },
    {
      title: "Fieldforce Management System",
      text: "Daily task assignment, route execution, attendance, field reporting, supervisor review, and issue escalation."
    },
    {
      title: "Merchandising System",
      text: "Display quality, stock, facing, POSM condition, competitor observation, and retail execution visibility."
    },
    {
      title: "Activation System",
      text: "Campaign setup, staff assignment, sampling, trial, sales reporting, gift control, and client reporting."
    },
    {
      title: "Field Audit & Compliance System",
      text: "Perfect Store audit, outlet scoring, photo proof, GPS validation, QC workflow, and compliance dashboard."
    },
    {
      title: "Business Intelligence Platform",
      text: "Power BI and Superset dashboards for KPI tracking, client reporting, supervisor view, and management decision support."
    },
    {
      title: "HubOne Data Warehouse",
      text: "Centralized data foundation connecting field activity, workforce data, outlet universe, operation logs, and reporting marts."
    },
    {
      title: "AI / Automation",
      text: "AI checking, OCR, image validation, workflow automation, alerts, report automation, and data quality control."
    }
  ];

  return (
    <div className="panel p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            HubOne Control Layer
          </div>
          <div className="mt-2 text-lg font-semibold">Commercial Excellence Operating Systems</div>
        </div>
        <span className="chip">Live operation</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {systems.map((system) => (
          <div key={system.title} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <div className="text-sm font-semibold text-slate-950">{system.title}</div>
            <div className="mt-1 text-xs leading-5 text-slate-600">{system.text}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        HubOne connects commercial teams, field users, supervisors, back-office teams,
        data platforms, BI dashboards, and AI automation into one operating backbone
        for real FMCG execution control.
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

function GroupedServiceSelector({
  groups,
  currentServiceId,
  onSelect
}: {
  groups: ServiceGroup[];
  currentServiceId: string;
  onSelect: (serviceId: string) => void;
}) {
  return (
    <div>
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          System groups
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">Choose a system area</h3>
      </div>

      <div className="space-y-4">
        {groups.map((group) => {
          const isActiveGroup = group.serviceIds.includes(currentServiceId);

          return (
            <div
              key={group.id}
              className={`rounded-3xl border p-3 transition ${
                isActiveGroup
                  ? "border-slate-300 bg-slate-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-3 flex items-start gap-3 px-1">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${
                    isActiveGroup ? "bg-slate-950 text-white" : "bg-sky-50 text-sky-700"
                  }`}
                >
                  <GroupIcon groupId={group.id} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-950">{group.title}</div>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <div className="space-y-2">
                {group.serviceIds.map((serviceId) => {
                  const service = getServiceMeta(serviceId);
                  const isActive = currentServiceId === serviceId;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onSelect(service.id)}
                      className={`relative w-full overflow-hidden rounded-2xl border p-3 text-left transition ${
                        isActive
                          ? "border-slate-950 text-white"
                          : "border-slate-200 bg-white text-slate-950 hover:bg-slate-50"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="active-service-pill"
                          className="absolute inset-0 rounded-2xl bg-slate-950"
                          transition={{ duration: 0.25, ease: "easeOut" }}
                        />
                      )}

                      <div className="relative z-10">
                        <div className="text-sm font-semibold">{service.title}</div>
                        <div className={`mt-1 text-xs leading-5 ${isActive ? "text-slate-200" : "text-slate-500"}`}>
                          {service.menuSubtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GroupIcon({ groupId }: { groupId: string }) {
  if (groupId === "market-execution") return <MapPinned size={17} />;
  if (groupId === "people-capability") return <Users size={17} />;
  return <Database size={17} />;
}

function ServiceProofPanel({ service }: { service: ServiceMeta }) {
  const clients = getServiceClients(service.id);

  return (
    <div>
      <div className="kicker">Selected service</div>
      <h3 className="text-3xl font-semibold tracking-tight">{service.title}</h3>
      <p className="mt-4 text-base leading-7 text-slate-600">{service.valueStatement}</p>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Ecosystem position
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <ShieldCheck size={17} />
          </div>

          <div className="mt-3 text-sm font-semibold text-slate-950">
            {service.ecosystemLayer}
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            {service.ecosystemFlow}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {service.tags.map((tag) => (
            <span key={tag} className="chip">{tag}</span>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Clients using this solution
          </div>
          <span className="chip">{clients.length} clients</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {clients.map((client) => (
            <ClientLogoCard key={client.name} client={client} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ClientLogoCard({ client }: { client: { name: string; logo?: string } }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:bg-white hover:shadow-card">
      {client.logo && !hasError ? (
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          className="max-h-10 max-w-[130px] object-contain"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="text-center text-sm font-extrabold tracking-tight text-slate-700">
          {client.name}
        </div>
      )}
    </div>
  );
}

function SystemScreenPanel({ service }: { service: ServiceMeta }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = service.previewTitles.map((title, index) => ({
    title,
    screen: String(index + 1).padStart(2, "0"),
    sources: getPreviewSources(service.prefix, index)
  }));

  const activeSlide = slides[activeIndex] ?? slides[0];

  const goPrev = () => {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const goNext = () => {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  };

  return (
    <div>
      <PreviewHeader
        title={activeSlide.title}
        slides={slides.map((slide) => slide.screen)}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        goPrev={goPrev}
        goNext={goNext}
      />

      <div className="mt-5">
        <MultiSourceImageSlide
          key={`${service.prefix}-${activeIndex}`}
          title={activeSlide.title}
          sources={activeSlide.sources}
          fallback={`Place ${service.prefix}_${activeSlide.screen}.jpg inside public/assets/previews.`}
        />
      </div>
    </div>
  );
}

function PreviewHeader({
  title,
  slides,
  activeIndex,
  setActiveIndex,
  goPrev,
  goNext
}: {
  title: string;
  slides: string[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  goPrev: () => void;
  goNext: () => void;
}) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            System screen
          </div>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
            {title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide}
          </button>
        ))}
      </div>
    </div>
  );
}

function MultiSourceImageSlide({
  title,
  sources,
  fallback
}: {
  title: string;
  sources: string[];
  fallback: string;
}) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <FallbackVisual title={title} body={fallback} />;
  }

  return (
    <div className="rounded-3xl bg-white p-4">
      <div className="flex min-h-[680px] items-center justify-center overflow-hidden">
        <img
          src={sources[sourceIndex]}
          alt={title}
          className="max-h-[680px] w-full object-contain"
          onError={() => {
            if (sourceIndex < sources.length - 1) {
              setSourceIndex((current) => current + 1);
            } else {
              setMissing(true);
            }
          }}
        />
      </div>
    </div>
  );
}

function FallbackVisual({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex min-h-[620px] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white">
        <Bot size={28} />
      </div>
      <h5 className="mt-5 text-2xl font-semibold">{title}</h5>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
