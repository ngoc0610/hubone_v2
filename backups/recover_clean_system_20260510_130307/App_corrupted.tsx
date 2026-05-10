import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Database,
  Eye,
  GraduationCap,
  MapPinned,
  Megaphone,
  Monitor,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";

type FlowStep = {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
};

type Solution = {
  name: string;
  short: string;
  businessNeed: string;
  support: string;
  value: string;
  role: string;
  prefix: string;
  icon: LucideIcon;
  tags: string[];
  clients: string[];
};

type GalleryItem = {
  title: string;
  subtitle: string;
  prefix: string;
  group: string;
};

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const clientNames = [
  "Unilever",
  "Marico",
  "L'Oréal",
  "Heineken",
  "Carlsberg",
  "Suntory PepsiCo",
  "Coca-Cola",
  "THP Group",
  "Mondelez",
  "Acecook",
  "Trung Nguyên",
  "Vinamilk",
  "Abbott",
  "Samsung",
  "Panasonic",
  "LG",
  "Toshiba",
  "AQUA",
  "TP-Link",
];

const flowSteps: FlowStep[] = [
  {
    title: "Field Activity",
    subtitle: "Capture what happens in market",
    description:
      "Capture visits, tasks, photos, GPS, attendance, audits, sales activity, training, and execution updates from the field.",
    icon: Activity,
  },
  {
    title: "Evidence Control",
    subtitle: "Improve trust before reporting",
    description:
      "Validate field evidence through QC logic, supervisor review, compliance checks, and approval workflows.",
    icon: ShieldCheck,
  },
  {
    title: "Data Foundation",
    subtitle: "Centralize execution data",
    description:
      "Centralize field, outlet, workforce, and operation data into a structured reporting foundation.",
    icon: Database,
  },
  {
    title: "BI Visibility",
    subtitle: "Turn data into management views",
    description:
      "Turn operational data into dashboards, KPI views, supervisor tracking, and client reports.",
    icon: BarChart3,
  },
  {
    title: "AI Assistance",
    subtitle: "Reduce manual checking workload",
    description:
      "Use AI checking, OCR, alerts, and automation to reduce manual review and improve operation speed.",
    icon: BrainCircuit,
  },
  {
    title: "Action Follow-up",
    subtitle: "Close execution gaps faster",
    description:
      "Help managers identify gaps, assign follow-up actions, and improve execution performance continuously.",
    icon: Target,
  },
];

const comparisonRows = [
  ["Feature list", "Workflow fit"],
  ["Nice interface", "Daily user adoption"],
  ["Captured data", "Trusted evidence"],
  ["Standard reports", "Actionable visibility"],
  ["Go-live milestone", "Continuous optimization"],
];

const solutions: Solution[] = [
  {
    name: "E-learning",
    short:
      "Standardize field training, track completion, manage certification, and improve team readiness before execution.",
    businessNeed:
      "Field teams need consistent training, faster onboarding, and clear readiness tracking before they execute in market.",
    support:
      "HubOne helps manage course content, completion status, certification, learning progress, and training compliance by team or project.",
    value:
      "Improve workforce readiness, reduce repeated training follow-up, and give managers better visibility before field deployment.",
    role:
      "People & Capability layer supporting training readiness, compliance, and field team capability.",
    prefix: "elearning",
    icon: GraduationCap,
    tags: ["Training", "Certification", "Readiness"],
    clients: ["FMCG", "Electronics", "Activation Teams"],
  },
  {
    name: "Audit / Perfect Store",
    short:
      "Measure outlet execution quality, validate photo evidence, detect compliance gaps, and improve Perfect Store performance.",
    businessNeed:
      "Commercial teams need reliable outlet-level visibility to know whether execution standards are being followed.",
    support:
      "HubOne supports audit checklists, photo proof, outlet scoring, QC review, compliance tracking, and supervisor follow-up.",
    value:
      "Improve execution quality, increase evidence trust, and help managers act on gaps faster.",
    role:
      "Market Execution layer supporting outlet audit, Perfect Store evaluation, and execution compliance.",
    prefix: "audit",
    icon: ClipboardCheck,
    tags: ["Audit", "QC", "Perfect Store"],
    clients: ["Unilever", "Heineken", "Abbott"],
  },
  {
    name: "Merchandising",
    short:
      "Track display quality, stock, facing, POSM condition, and competitor visibility at outlet level.",
    businessNeed:
      "Brand teams need to control display execution, product presence, stock condition, and competitor visibility across stores.",
    support:
      "HubOne supports merchandiser task assignment, visit tracking, shelf/photo evidence, facing checks, stock updates, and issue reporting.",
    value:
      "Create better outlet visibility, reduce manual follow-up, and improve display execution discipline.",
    role:
      "Market Execution layer supporting daily merchandising control and outlet execution visibility.",
    prefix: "merchandising",
    icon: PackageCheck,
    tags: ["Display", "Stock", "Facing"],
    clients: ["FMCG", "Nutrition", "Electronics"],
  },
  {
    name: "POSM Installation",
    short:
      "Assign installation tasks, capture before-after proof, manage QC approval, and monitor outlet completion.",
    businessNeed:
      "Trade teams need to know where POSM is installed, whether installation is correct, and which outlets still need follow-up.",
    support:
      "HubOne supports task assignment, before-after evidence, installation status, QC review, approval flow, and completion monitoring.",
    value:
      "Improve installation control, reduce missing proof, and help managers monitor completion by outlet, area, and project.",
    role:
      "Market Execution layer supporting POSM deployment control and evidence-based completion tracking.",
    prefix: "posm",
    icon: Monitor,
    tags: ["POSM", "Installation", "Proof"],
    clients: ["FMCG", "Retail Execution", "Activation"],
  },
  {
    name: "Sales / SFA",
    short:
      "Support route planning, outlet visits, order updates, SKU coverage, promotion tracking, and sales KPI visibility.",
    businessNeed:
      "Sales teams need structured outlet visits, route discipline, order tracking, and clear KPI visibility.",
    support:
      "HubOne supports route planning, visit logs, outlet activity, order updates, SKU coverage, promotion tracking, and sales reporting.",
    value:
      "Improve sales execution discipline, outlet coverage, and management visibility across sales operations.",
    role:
      "Market Execution layer supporting salesforce automation and field sales operating control.",
    prefix: "sales",
    icon: MapPinned,
    tags: ["SFA", "Route", "Sales KPI"],
    clients: ["FMCG", "Beverage", "Consumer Goods"],
  },
  {
    name: "Activation",
    short:
      "Manage campaign setup, staff assignment, sampling, trial activity, daily reports, issue escalation, and client reporting.",
    businessNeed:
      "Activation programs need strong daily control over people, locations, sampling, trial activity, issues, and reporting.",
    support:
      "HubOne supports campaign setup, staff assignment, activity capture, daily reports, issue escalation, and client visibility.",
    value:
      "Improve campaign control, reduce reporting delay, and help clients understand execution performance during activation.",
    role:
      "Market Execution layer supporting campaign operation, field activity, and client reporting.",
    prefix: "activation",
    icon: Megaphone,
    tags: ["Campaign", "Sampling", "Daily Report"],
    clients: ["FMCG", "Nutrition", "Consumer Activation"],
  },
  {
    name: "Trade Census",
    short:
      "Build a structured outlet universe through field surveys, GPS capture, channel classification, and outlet profiling.",
    businessNeed:
      "Commercial teams need a reliable outlet universe to plan coverage, understand market structure, and improve route or channel decisions.",
    support:
      "HubOne supports field surveys, GPS capture, outlet profiling, channel classification, validation, and structured data collection.",
    value:
      "Create a stronger outlet data foundation for planning, segmentation, reporting, and commercial decision-making.",
    role:
      "Data & Intelligence layer supporting outlet universe creation and field-based market mapping.",
    prefix: "trade_census",
    icon: Search,
    tags: ["Outlet Universe", "GPS", "Profiling"],
    clients: ["FMCG", "Trade Marketing", "Sales Planning"],
  },
  {
    name: "BI Platform",
    short:
      "Help management teams monitor KPIs, review field performance, track execution gaps, and make faster decisions.",
    businessNeed:
      "Management teams need clear KPI visibility across people, outlets, regions, projects, and execution performance.",
    support:
      "HubOne connects operating data into BI dashboards, performance views, gap tracking, and client-ready reporting.",
    value:
      "Improve decision speed, reduce manual reporting, and create a shared performance view for clients and internal teams.",
    role:
      "Data & Intelligence layer supporting reporting, dashboarding, and commercial performance visibility.",
    prefix: "bi",
    icon: BarChart3,
    tags: ["Dashboard", "KPI", "Visibility"],
    clients: ["Commercial Teams", "Client Reporting", "Operations"],
  },
  {
    name: "AI / Automation",
    short:
      "Automate checking, validate evidence, detect exceptions, trigger alerts, and reduce manual operation workload.",
    businessNeed:
      "Operation teams need to reduce repetitive checking, detect exceptions faster, and improve response speed.",
    support:
      "HubOne supports AI-assisted checking, OCR, exception detection, alerts, workflow automation, and follow-up triggers.",
    value:
      "Reduce manual workload, improve operation speed, and support continuous improvement at daily operating level.",
    role:
      "Data & Intelligence layer supporting automation, exception management, and AI-enabled operation support.",
    prefix: "ai",
    icon: BrainCircuit,
    tags: ["AI Checking", "OCR", "Alerts"],
    clients: ["Operations", "QA Teams", "BI Teams"],
  },
];

const galleryItems: GalleryItem[] = [
  {
    title: "Field App / Task Execution",
    subtitle: "Daily task capture, visit activity, GPS, photos, and outlet updates.",
    prefix: "field_app",
    group: "Field",
  },
  {
    title: "Supervisor Control",
    subtitle: "Review execution status, team progress, issues, and approval flow.",
    prefix: "supervisor",
    group: "Control",
  },
  {
    title: "Evidence Checking",
    subtitle: "Photo proof, QC logic, compliance review, and validation workflow.",
    prefix: "evidence",
    group: "QC",
  },
  {
    title: "BI Dashboard",
    subtitle: "KPI visibility, performance tracking, gap analysis, and client reporting.",
    prefix: "bi",
    group: "BI",
  },
  {
    title: "AI / Automation",
    subtitle: "Automated checking, OCR support, alerts, and exception detection.",
    prefix: "ai",
    group: "AI",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-700 shadow-sm shadow-sky-100">
      <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
      {children}
    </div>
  );
}

function SectionHeader({
  label,
  title,
  body,
  align = "left",
}: {
  label: string;
  title: string;
  body: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mx-auto max-w-4xl",
        align === "center" ? "text-center" : "text-left"
      )}
    >
      <SectionLabel>{label}</SectionLabel>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
        {body}
      </p>
    </motion.div>
  );
}

function MetricCard({
  value,
  label,
  icon: Icon,
}: {
  value: string;
  label: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-xl shadow-slate-200/70 backdrop-blur">
      <Icon className="mb-4 h-6 w-6 text-sky-600" />
      <p className="text-3xl font-semibold text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

function PreviewFrame({
  prefix,
  title,
  compact = false,
}: {
  prefix: string;
  title: string;
  compact?: boolean;
}) {
  const candidates = useMemo(
    () => [
      `/assets/previews/${prefix}_01.jpg`,
      `/assets/previews/${prefix}_02.png`,
      `/assets/previews/${prefix}_03.webp`,
      `/assets/previews/${prefix}_04.avif`,
    ],
    [prefix]
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [prefix]);

  const hasCandidate = index < candidates.length;
  const src = candidates[index];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 shadow-2xl shadow-slate-200",
        compact ? "min-h-[260px]" : "min-h-[430px]"
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
            System Proof
          </p>
          <p className="mt-1 text-sm font-medium text-white">{title}</p>
        </div>
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
      </div>

      {hasCandidate ? (
        <img
          key={src}
          src={src}
          alt={title}
          className="h-full min-h-[330px] w-full object-cover opacity-95"
          onError={() => setIndex((current) => current + 1)}
        />
      ) : (
        <div className="flex min-h-[330px] flex-col items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.28),transparent_34%),linear-gradient(135deg,#0f172a,#111827_48%,#0f172a)] px-8 text-center">
          <div className="mb-6 grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-white/10">
            <Monitor className="h-9 w-9 text-sky-200" />
          </div>
          <p className="text-lg font-semibold text-white">{title}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            Add preview images to public/assets/previews/ using names such as{" "}
            <span className="font-semibold text-white">{prefix}_01.jpg</span>,{" "}
            <span className="font-semibold text-white">{prefix}_02.png</span>, or{" "}
            <span className="font-semibold text-white">{prefix}_03.webp</span>.
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
    </div>
  );
}

export default function App() {
  const [selectedSolution, setSelectedSolution] = useState<Solution>(solutions[0]);
  const [activeFlowIndex, setActiveFlowIndex] = useState(0);
  const [activeGallery, setActiveGallery] = useState<GalleryItem>(galleryItems[0]);

  const ActiveFlowIcon = flowSteps[activeFlowIndex].icon;
  const SelectedIcon = selectedSolution.icon;

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fbff] text-slate-950 antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(34,197,94,0.13),transparent_28%),linear-gradient(180deg,#f8fbff_0%,#eef7ff_48%,#ffffff_100%)]" />

      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-300">
              <Workflow className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-slate-950">
                HubOne
              </p>
              <p className="text-xs text-slate-500">
                Commercial Execution Control
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a className="hover:text-sky-700" href="#proof">Proof</a>
            <a className="hover:text-sky-700" href="#flow">Operating Flow</a>
            <a className="hover:text-sky-700" href="#solutions">Solutions</a>
            <a className="hover:text-sky-700" href="#gallery">Gallery</a>
          </nav>

          <a
            href="#solutions"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-sky-700"
          >
            Explore
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section id="top" className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.03fr_0.97fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-medium text-sky-700 shadow-sm shadow-sky-100">
              <Sparkles className="h-4 w-4" />
              Built from field reality. Connected across execution.
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold tracking-[-0.045em] text-slate-950 md:text-7xl">
              Field-Driven Ecosystem for Commercial Excellence Execution
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
              HubOne connects field execution, people operations, outlet data, BI
              visibility, and AI-enabled workflows into one ecosystem that helps
              commercial teams manage execution with better control and speed.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-700"
              >
                Explore Ecosystem
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#proof"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-lg shadow-slate-200/70 transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
              >
                View Client Proof
                <Eye className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <MetricCard value="3" label="Core Domains" icon={Building2} />
              <MetricCard value="13+" label="Connected Solutions" icon={Workflow} />
              <MetricCard value="Daily" label="Operating Control" icon={Activity} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-slate-950 p-5 shadow-2xl shadow-slate-300">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-200">
                    HubOne Command Center
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Execution system view
                  </p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  Live Control
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-sky-300/20 bg-sky-300/10 p-5">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky-400/20 text-sky-100">
                    <Workflow className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">HubOne Core</p>
                    <p className="mt-1 text-sm text-slate-300">
                      Commercial Control Layer
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {["Workflow", "Rules", "Approval"].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-center text-xs font-semibold text-sky-100"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                {[
                  {
                    title: "Market Execution",
                    icon: Activity,
                    items: ["Audit", "Merchandising", "POSM", "Sales", "Activation"],
                  },
                  {
                    title: "People & Capability",
                    icon: GraduationCap,
                    items: ["Recruitment", "HRM", "E-learning"],
                  },
                  {
                    title: "Data & Intelligence",
                    icon: BrainCircuit,
                    items: ["Trade Census", "BI", "DWH", "AI"],
                  },
                ].map((group) => {
                  const Icon = group.icon;

                  return (
                    <div
                      key={group.title}
                      className="rounded-3xl border border-white/10 bg-white/[0.07] p-4"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-sky-200">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="font-semibold text-white">{group.title}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1.5 text-xs font-medium text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {["Task", "Evidence", "BI", "Action"].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-3 text-center"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-200">
                      0{index + 1}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-3xl border border-sky-300/20 bg-sky-300/10 p-5">
                <p className="text-sm font-semibold text-sky-100">
                  HubOne is not just a technology platform.
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  It is a field-driven ecosystem that connects execution, people,
                  data, BI, and AI to support commercial excellence execution at
                  daily operating level.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="proof" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeader
          label="Client Proof"
          title="Trusted across commercial execution programs."
          body="HubOne is designed for real field operation across FMCG, electronics, nutrition, retail execution, activation, salesforce, merchandising, and commercial visibility programs."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-2xl shadow-slate-200/70 md:p-8"
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {clientNames.map((client) => (
              <div
                key={client}
                className="flex min-h-16 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white hover:text-sky-700 hover:shadow-lg hover:shadow-slate-200"
              >
                {client}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            label="Beyond the Demo"
            title="What matters after go-live."
            body="A platform should not be judged by screens alone. Clients need workflow fit, evidence trust, supervisor control, data readiness, and continuous improvement in daily operation."
          />

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] border border-white/70 bg-white p-5 shadow-2xl shadow-slate-200/70 md:p-7"
          >
            <div className="mb-4 grid grid-cols-2 gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <div className="rounded-2xl bg-slate-100 px-4 py-3">
                Demo Checklist
              </div>
              <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sky-700">
                Execution Assurance
              </div>
            </div>

            <div className="space-y-3">
              {comparisonRows.map(([demo, assurance]) => (
                <div
                  key={demo}
                  className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                    {demo}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900">
                    <CheckCircle2 className="h-4 w-4 text-sky-600" />
                    {assurance}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-white">
              <p className="text-lg font-semibold">
                The value is not only launching a system.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                It is making execution more visible, reliable, and actionable
                every day.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="flow" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeader
          label="Operating Flow"
          title="From field activity to management action."
          body="HubOne connects field workflows, evidence validation, data foundation, BI dashboards, AI checking, and action follow-up into one commercial execution flow."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="space-y-3"
          >
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeFlowIndex === index;

              return (
                <button
                  key={step.title}
                  onClick={() => setActiveFlowIndex(index)}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-3xl border p-4 text-left transition",
                    isActive
                      ? "border-sky-200 bg-white shadow-xl shadow-slate-200"
                      : "border-white/70 bg-white/60 hover:border-sky-100 hover:bg-white"
                  )}
                >
                  <div
                    className={cn(
                      "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition",
                      isActive
                        ? "bg-sky-600 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-sky-50 group-hover:text-sky-700"
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-950">{step.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{step.subtitle}</p>
                  </div>
                  <ChevronRight
                    className={cn(
                      "h-5 w-5 transition",
                      isActive ? "text-sky-600" : "text-slate-300"
                    )}
                  />
                </button>
              );
            })}
          </motion.div>

          <motion.div
            key={activeFlowIndex}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-slate-950 p-7 shadow-2xl shadow-slate-300 md:p-9"
          >
            <div className="relative">
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-sky-400/15 text-sky-200">
                <ActiveFlowIcon className="h-8 w-8" />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
                Step {activeFlowIndex + 1} / {flowSteps.length}
              </p>
              <h3 className="mt-3 text-4xl font-semibold tracking-tight text-white">
                {flowSteps[activeFlowIndex].title}
              </h3>
              <p className="mt-4 text-xl text-slate-300">
                {flowSteps[activeFlowIndex].subtitle}
              </p>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300">
                {flowSteps[activeFlowIndex].description}
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {["Workflow", "Evidence", "Visibility"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 text-sm font-semibold text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-10 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-sky-400 transition-all duration-500"
                  style={{
                    width: `${((activeFlowIndex + 1) / flowSteps.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeader
          label="Solution Explorer"
          title="Choose a commercial execution need. See how HubOne supports it."
          body="Review each HubOne solution by business value, client usage, ecosystem role, and system screen."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.36fr_0.64fr]">
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-slate-200/70"
          >
            <div className="mb-4 flex items-center justify-between px-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Solutions
              </p>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                {solutions.length}
              </span>
            </div>

            <div className="space-y-2">
              {solutions.map((solution) => {
                const Icon = solution.icon;
                const isActive = selectedSolution.name === solution.name;

                return (
                  <button
                    key={solution.name}
                    onClick={() => setSelectedSolution(solution)}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition",
                      isActive
                        ? "bg-slate-950 text-white shadow-xl shadow-slate-200"
                        : "text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    <div
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition",
                        isActive
                          ? "bg-white/10 text-sky-200"
                          : "bg-slate-100 text-slate-500 group-hover:bg-sky-50 group-hover:text-sky-700"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{solution.name}</p>
                      <p
                        className={cn(
                          "mt-0.5 truncate text-xs",
                          isActive ? "text-slate-300" : "text-slate-500"
                        )}
                      >
                        {solution.tags.join(" · ")}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            key={selectedSolution.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[2.5rem] border border-white/70 bg-white p-5 shadow-2xl shadow-slate-200/70 md:p-7"
          >
            <div className="grid gap-7 xl:grid-cols-[0.95fr_1.05fr]">
              <div>
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-sky-700">
                    <SelectedIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Selected Solution
                    </p>
                    <h3 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">
                      {selectedSolution.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-6 text-base leading-8 text-slate-600">
                  {selectedSolution.short}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedSolution.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    ["Business Need", selectedSolution.businessNeed],
                    ["How HubOne Supports", selectedSolution.support],
                    ["Operating Value", selectedSolution.value],
                    ["Role in the Ecosystem", selectedSolution.role],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-3xl border border-slate-100 bg-slate-50 p-5"
                    >
                      <p className="text-sm font-semibold text-slate-950">{label}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
                  <p className="text-sm font-semibold">Clients Using This Solution</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedSolution.clients.map((client) => (
                      <span
                        key={client}
                        className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <PreviewFrame
                prefix={selectedSolution.prefix}
                title={`${selectedSolution.name} System Screen`}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeader
          label="System Proof Gallery"
          title="Show the operating system behind execution."
          body="Use system screens to make HubOne feel real, practical, and ready for daily commercial execution control."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.35fr_0.65fr]">
          <div className="space-y-3">
            {galleryItems.map((item) => {
              const isActive = activeGallery.title === item.title;

              return (
                <button
                  key={item.title}
                  onClick={() => setActiveGallery(item)}
                  className={cn(
                    "w-full rounded-3xl border p-5 text-left transition",
                    isActive
                      ? "border-sky-200 bg-white shadow-xl shadow-slate-200"
                      : "border-white/70 bg-white/60 hover:border-sky-100 hover:bg-white"
                  )}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                    {item.group}
                  </p>
                  <p className="mt-2 font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <PreviewFrame
            key={activeGallery.prefix}
            prefix={activeGallery.prefix}
            title={activeGallery.title}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="overflow-hidden rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-100">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                Next Step
              </div>

              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Turn commercial execution challenges into a connected operating model.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                HubOne helps clients connect people, field workflows, data,
                dashboards, AI, and continuous improvement into one practical
                commercial execution ecosystem.
              </p>
              <p className="mt-8 text-xl font-semibold text-sky-100">
                Not just a software demo. A field-driven ecosystem for commercial
                excellence execution.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">
                Consultation Checklist
              </p>

              {[
                "Business challenge",
                "Relevant HubOne solution",
                "Field workflow",
                "Data / BI / AI output",
                "Business impact",
              ].map((item) => (
                <div
                  key={item}
                  className="mb-3 flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-4 text-sm font-semibold text-white"
                >
                  <CheckCircle2 className="h-5 w-5 text-sky-200" />
                  {item}
                </div>
              ))}

              <a
                href="#solutions"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-100"
              >
                Map a Business Need
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

