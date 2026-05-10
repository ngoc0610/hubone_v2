import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Eye,
  Layers3,
  MapPinned,
  Maximize2,
  Menu,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  X,
  Zap
} from "lucide-react";



/* LOGO_ASSET_HELPER_START */
type LogoCandidate = {
  name?: string;
  title?: string;
  label?: string;
  displayName?: string;
  logo?: string;
  logoUrl?: string;
  image?: string;
};

const LOGO_ASSET_BY_BRAND: Record<string, string> = {
  "unilever": "/assets/logos/unilever.svg?v=202605102029",
  "marico": "/assets/logos/marico.svg?v=202605102029",
  "heineken": "/assets/logos/heineken.svg?v=202605102029",
  "carlsberg": "/assets/logos/carlsberg.svg?v=202605102029",
  "suntory pepsico": "/assets/logos/pepsico.svg?v=202605102029",
  "pepsico": "/assets/logos/pepsico.svg?v=202605102029",
  "coca cola": "/assets/logos/cocacola.svg?v=202605102029",
  "cocacola": "/assets/logos/cocacola.svg?v=202605102029",
  "galderma": "/assets/logos/galderma.svg?v=202605102029",
  "acecook": "/assets/logos/acecook.jpg?v=202605102029",
  "vinamilk": "/assets/logos/vinamilk.png?v=202605102029",
  "mondelez": "/assets/logos/mondelez.svg?v=202605102029",
  "abbott": "/assets/logos/abbott.svg?v=202605102029",
  "jti": "/assets/logos/jti.svg?v=202605102029",
  "pernord ricard": "/assets/logos/pernord ricard.png?v=202605102029",
  "toshiba": "/assets/logos/toshiba.png?v=202605102029",
  "aqua": "/assets/logos/aqua.png?v=202605102029",
  "tefal": "/assets/logos/tefal.png?v=202605102029",
  "thp": "/assets/logos/thp.svg?v=202605102029"
};

function getLogoScale(brandName: string): string {
  const name = normalizeBrandName(brandName);
  if (name === "mondelez") return "scale(1.4)";
  if (name === "unilever") return "scale(1.15)";
  if (name === "loreal") return "scale(0.85)";
  if (name === "vinamilk") return "scale(1.1)";
  if (name === "acecook") return "scale(1.1)";
  if (name === "marico") return "scale(0.95)";
  return "scale(1)";
}

function normalizeBrandName(value?: string) {
  return (value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getBrandLogo(brand: LogoCandidate) {
  const key = normalizeBrandName(
    brand.name || brand.title || brand.label || brand.displayName || ""
  );

  return (
    LOGO_ASSET_BY_BRAND[key] ||
    brand.logo ||
    brand.logoUrl ||
    brand.image ||
    ""
  );
}
/* LOGO_ASSET_HELPER_END */

type ClientLogo = {
  name: string;
  logo?: string;
};

type HeroGroup = {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  systems: string[];
};

type TrustedIndustry = {
  title: string;
  subtitle: string;
  brands: ClientLogo[];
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

type PipelineStep = {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  chips: string[];
  icon: "field" | "evidence" | "dwh" | "bi" | "ai" | "action";
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 }
};

const HERO_GROUPS: HeroGroup[] = [
  {
    id: "market-execution",
    title: "Market Execution Systems",
    shortTitle: "Market Execution",
    subtitle: "Outlet-level execution, field activities, retail quality, sales visibility, and activation control.",
    systems: ["Audit / Perfect Store System", "Merchandising System", "POSM Installation System", "Sales / SFA System", "PG Management", "Activation System"]
  },
  {
    id: "people-capability",
    title: "People & Capability Systems",
    shortTitle: "People & Capability",
    subtitle: "Workforce fulfillment, people operation, training, and readiness before field execution.",
    systems: ["Recruitment", "HRM", "E-learning System"]
  },
  {
    id: "data-intelligence",
    title: "Data & Intelligence Systems",
    shortTitle: "Data & Intelligence",
    subtitle: "Outlet universe, BI visibility, data warehouse, AI checking, automation, and management action.",
    systems: ["Trade Census System", "BI Platform", "Data Warehouse", "AI / Automation System"]
  }
];

const TRUSTED_INDUSTRIES: TrustedIndustry[] = [
  {
    title: "FMCG / Personal Care",
    subtitle: "Commercial operation, retail execution, channel visibility, and brand activation.",
    brands: [
      { name: "Unilever", logo: "/assets/logos/unilever.svg" },
      { name: "Marico", logo: "/assets/logos/marico.svg" },
      { name: "L'Oréal", logo: "/assets/logos/loreal.svg" },
      { name: "Galderma", logo: "/assets/logos/galderma.svg" }
    ]
  },
  {
    title: "Dark Market",
    subtitle: "Execution-heavy categories requiring route, outlet, display, sales, and visibility control.",
    brands: [
      { name: "Heineken", logo: "/assets/logos/heineken.svg" },
      { name: "Carlsberg", logo: "/assets/logos/carlsberg.svg" },
      { name: "Suntory PepsiCo", logo: "/assets/logos/pepsico.svg" },
      { name: "Coca-Cola", logo: "/assets/logos/cocacola.svg" },
      { name: "THP Group", logo: "/assets/logos/thp.svg" },
      { name: "JTI", logo: "/assets/logos/jti.svg" },
      { name: "Pernord Ricard", logo: "/assets/logos/pernord ricard.png" }
    ]
  },
  {
    title: "Food / Nutrition",
    subtitle: "Nationwide distribution, outlet universe, training, sales tracking, and BI reporting.",
    brands: [
      { name: "Vinamilk", logo: "/assets/logos/vinamilk.png" },
      { name: "Abbott", logo: "/assets/logos/abbott.svg" },
      { name: "Mondelez", logo: "/assets/logos/mondelez.svg" },
      { name: "Acecook", logo: "/assets/logos/acecook.jpg" }
    ]
  },
  {
    title: "Consumer Electronics",
    subtitle: "Promoter, retail display, field audit, store visibility, and execution performance.",
    brands: [
      { name: "Samsung", logo: "/assets/logos/samsung.svg" },
      { name: "Panasonic", logo: "/assets/logos/panasonic.svg" },
      { name: "LG", logo: "/assets/logos/lg.svg" },
      { name: "Toshiba", logo: "/assets/logos/toshiba.png" },
      { name: "AQUA", logo: "/assets/logos/aqua.png" },
      { name: "Tefal", logo: "/assets/logos/tefal.png" }
    ]
  }
];

const SERVICE_MENU_ORDER = [
  "elearning",
  "audit",
  "Merchandising System",
  "posm",
  "sales",
  "Activation System",
  "census",
  "bi-platform",
  "ai-automation"
];

const SERVICE_CLIENTS: Record<string, ClientLogo[]> = {
  audit: [
    { name: "Heineken", logo: "/assets/logos/heineken.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" },
    { name: "Abbott", logo: "/assets/logos/abbott.svg" }
  ],
  merchandising: [
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  posm: [
    { name: "Panasonic", logo: "/assets/logos/panasonic.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" }
  ],
  sales: [
    { name: "Heineken", logo: "/assets/logos/heineken.svg" },
    { name: "Suntory PepsiCo", logo: "/assets/logos/suntory-pepsico.svg" },
    { name: "PepsiCo", logo: "/assets/logos/pepsico.svg" }
  ],
  activation: [
    { name: "Abbott", logo: "/assets/logos/abbott.svg" },
    { name: "L'Oréal", logo: "/assets/logos/loreal.svg" },
    { name: "Galderma", logo: "/assets/logos/galderma.svg" },
    { name: "Heineken", logo: "/assets/logos/heineken.svg" }
  ],
  elearning: [
    { name: "Mondelez", logo: "/assets/logos/mondelez.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  census: [
    { name: "Heineken", logo: "/assets/logos/heineken.svg" },
    { name: "Coca-Cola", logo: "/assets/logos/coca-cola.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  "bi-platform": [
    { name: "Heineken", logo: "/assets/logos/heineken.svg" },
    { name: "Carlsberg", logo: "/assets/logos/carlsberg.svg" },
    { name: "Suntory PepsiCo", logo: "/assets/logos/suntory-pepsico.svg" },
    
    { name: "Coca-Cola", logo: "/assets/logos/coca-cola.svg" },
    { name: "THP Group", logo: "/assets/logos/thp-group.svg" },
    { name: "Mondelez", logo: "/assets/logos/mondelez.svg" },
    { name: "Acecook", logo: "/assets/logos/acecook.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "Panasonic", logo: "/assets/logos/panasonic.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Toshiba", logo: "/assets/logos/toshiba.svg" },
    { name: "AQUA", logo: "/assets/logos/aqua.svg" },
    { name: "TP-Link", logo: "/assets/logos/tp-link.svg" },
    { name: "Abbott", logo: "/assets/logos/abbott.svg" },
    { name: "Trung Nguyên", logo: "/assets/logos/trung-nguyen.svg" },
    { name: "VPMilk", logo: "/assets/logos/vpmilk.svg" },
      { name: "Vinamilk", logo: "/assets/logos/vinamilk.svg" }
  ],
  "ai-automation": [
    { name: "ACACY Internal" },
    { name: "Heineken", logo: "/assets/logos/heineken.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ]
};

const ALL_PREVIEW_FILES = [
  "activation_01.jpg", "activation_02.jpg", "activation_03.jpg", "activation_04.jpg",
  "ai_1.jpg", "ai_2.jpg", "ai_3.jpg", "ai_4.jpg", "ai_5.jpg", "ai_6.jpg",
  "audit_1.jpg", "bi_01.jpg", "bi_02.jpg", "bi_03.jpg", "bi_04.jpg", "bi_05.png",
  "census_01.jpg", "census_02.jpg", "Display.jpg", "Display.png",
  "elearning_01.jpg", "elearning_01.png", "elearning_02.jpg", "elearning_02.png", "elearning_03.jpg", "elearning_05.jpg", "elearning_05.png",
  "FF2.jpg", "FF3.jpg", "mer5.jpg", "mer5.png", "mer6.jpg", "mer6.png", "mer7.jpg", "mer7.png",
  "merchandising_01.jpg", "merchandising_01.png", "merchandising_02.jpg", "merchandising_02.png", "merchandising_03.jpg", "merchandising_03.png",
  "posm_01.jpg", "posm_01.png", "sales_01.jpg", "sales_01.png", "sales_02.jpg", "sales_03.jpg"
];

const SERVICE_META: Record<string, ServiceMeta> = {
  audit: {
    id: "audit",
    title: "Audit / Perfect Store System",
    menuSubtitle: "Outlet compliance audit",
    valueStatement:
      "Helps audit outlet execution quality, validate evidence, detect compliance gaps, and improve Perfect Store performance.",
    ecosystemLayer: "Market Execution Systems",
    ecosystemFlow: "Outlet Visit → Scorecard → Photo Proof → QC Review",
    tags: ["Audit", "Perfect Store", "Scorecard", "Photo Proof", "QC"],
    prefix: "audit",
    previewTitles: ["Outlet Checklist", "Scorecard", "Photo Proof", "QC Review"]
  },
  merchandising: {
    id: "Merchandising System",
    title: "Merchandising System",
    menuSubtitle: "Retail display execution",
    valueStatement:
      "Helps teams monitor display quality, stock, facing, POSM condition, and competitor visibility at outlet level.",
    ecosystemLayer: "Market Execution Systems",
    ecosystemFlow: "Outlet Visit → Display Check → Issue Capture → Supervisor Review",
    tags: ["Merchandising System", "Stock", "Facing", "POSM", "Retail Display"],
    prefix: "merchandising",
    previewTitles: ["Display Check", "Stock & Facing", "POSM Condition", "Supervisor Review"]
  },
  posm: {
    id: "posm",
    title: "POSM Installation System",
    menuSubtitle: "Installation tracking",
    valueStatement:
      "Helps assign installation tasks, capture before-after proof, control QC approval, and track completion by outlet.",
    ecosystemLayer: "Market Execution Systems",
    ecosystemFlow: "Task Assignment → Installation Proof → QC Approval → Completion",
    tags: ["POSM", "Installation", "Photo Proof", "QC", "Completion"],
    prefix: "posm",
    previewTitles: ["Task Assignment", "Before Photo", "After Photo", "QC Approval"]
  },
  sales: {
    id: "sales",
    title: "Sales / SFA System",
    menuSubtitle: "Outlet visit & sales tracking",
    valueStatement:
      "Helps sales teams plan routes, update outlet visits, monitor order activity, track SKU coverage, and follow sales KPIs.",
    ecosystemLayer: "Market Execution Systems",
    ecosystemFlow: "Route Plan → Outlet Visit → Sales Update → KPI Tracking",
    tags: ["Sales / SFA System", "Route", "Visit", "Order", "KPI"],
    prefix: "sales",
    previewTitles: ["Route Plan", "Outlet Visit", "Order Update", "Sales KPI"]
  },
  activation: {
    id: "Activation System",
    title: "Activation System",
    menuSubtitle: "Campaign execution",
    valueStatement:
      "Helps activation teams set up campaigns, assign staff, track daily execution, escalate issues, and prepare client reports.",
    ecosystemLayer: "Market Execution Systems",
    ecosystemFlow: "Campaign Setup → Staff Assignment → Daily Report → Client Review",
    tags: ["Activation System", "Campaign", "Sampling", "Trial", "Client Report"],
    prefix: "activation",
    previewTitles: ["Campaign Setup", "Staff Assignment", "Daily Report", "Client Review"]
  },
  elearning: {
    id: "elearning",
    title: "E-learning System",
    menuSubtitle: "Training readiness",
    valueStatement:
      "Helps distributed field teams complete required training, track readiness, and standardize knowledge before execution.",
    ecosystemLayer: "People & Capability Systems",
    ecosystemFlow: "Recruitment → Training Completion → Certification → Field Readiness",
    tags: ["Training", "Completion", "Certification", "Readiness"],
    prefix: "elearning",
    previewTitles: ["Mobile Home", "Learner Progress", "Course Library", "Manager View"]
  },
  census: {
    id: "census",
    title: "Trade Census System",
    menuSubtitle: "Outlet universe",
    valueStatement:
      "Helps build a structured outlet universe through on-field survey, GPS capture, channel classification, and coverage mapping.",
    ecosystemLayer: "Data & Intelligence Systems",
    ecosystemFlow: "Outlet Survey → GPS Capture → Classification → Master Data",
    tags: ["Trade Census System", "Outlet Universe", "GPS", "Survey", "Master Data"],
    prefix: "census",
    previewTitles: ["Outlet Survey", "GPS Capture", "Outlet Profile", "Coverage Map"]
  },
  "bi-platform": {
    id: "bi-platform",
    title: "BI Platform",
    menuSubtitle: "Power BI + Superset",
    valueStatement:
      "Helps management teams monitor KPIs, review field performance, track execution gaps, and make faster decisions through Power BI and Superset dashboards.",
    ecosystemLayer: "Data & Intelligence Systems",
    ecosystemFlow: "Validated Data → KPI Model → Dashboard → Management Action",
    tags: ["Power BI", "Superset", "KPI", "Dashboard", "Client Report"],
    prefix: "bi",
    previewTitles: ["Executive Dashboard", "Supervisor View", "KPI Drilldown", "Client Report"]
  },
  "ai-automation": {
    id: "ai-automation",
    title: "AI / Automation System",
    menuSubtitle: "Evidence automation",
    valueStatement:
      "Helps teams validate field evidence, detect exceptions, automate checking, and reduce manual review workload.",
    ecosystemLayer: "Data & Intelligence Systems",
    ecosystemFlow: "Field Evidence → AI Checking → Exception Alert → Action Follow-up",
    tags: ["AI Checking", "OCR", "Image Validation", "Alert", "Automation"],
    prefix: "ai",
    previewTitles: ["AI Evidence Review", "AI Evidence Review 02"]
  }
};

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "field",
    title: "Field App",
    subtitle: "Execution starts in the market",
    body: "Tasks, visits, audits, training activity, installation proof, attendance, and photo evidence are captured by field users in daily workflows.",
    chips: ["Visit", "Task", "Photo", "GPS", "Attendance"],
    icon: "field"
  },
  {
    id: "evidence",
    title: "Validation & QC",
    subtitle: "Evidence becomes reliable",
    body: "Supervisor review, compliance logic, photo validation, QC flows, and approval control help improve data trust before management review.",
    chips: ["QC", "Approval", "Exception", "Compliance", "Review"],
    icon: "evidence"
  },
  {
    id: "dwh",
    title: "Data Warehouse",
    subtitle: "Structured data foundation",
    body: "Operational data is centralized into a governed layer that supports reporting marts, outlet universe, workforce data, and historical tracking.",
    chips: ["Structured Data", "Master Data", "Outlet Universe", "Reporting Mart"],
    icon: "dwh"
  },
  {
    id: "bi",
    title: "BI Platform",
    subtitle: "Management visibility",
    body: "Power BI and Superset dashboards transform field operation into KPI visibility, supervisor views, execution gap tracking, and client reporting.",
    chips: ["Power BI", "Superset", "KPI", "Dashboard", "Client Report"],
    icon: "bi"
  },
  {
    id: "ai",
    title: "AI / Automation System",
    subtitle: "Smarter operation control",
    body: "AI checking, OCR, exception alerting, report automation, and workflow acceleration reduce manual effort and improve operating speed.",
    chips: ["AI Checking", "OCR", "Alert", "Automation", "Validation"],
    icon: "ai"
  },
  {
    id: "action",
    title: "Management Action",
    subtitle: "Faster operational decisions",
    body: "Managers, supervisors, and clients can act faster because performance, issues, and execution gaps are visible in one connected operating ecosystem.",
    chips: ["Action", "Escalation", "Optimization", "Management", "Control"],
    icon: "action"
  }
];

function getServiceMeta(serviceId: string): ServiceMeta {
  return SERVICE_META[serviceId] ?? SERVICE_META.elearning;
}

function getServiceClients(serviceId: string): ClientLogo[] {
  return SERVICE_CLIENTS[serviceId] ?? [{ name: "Leading FMCG Client" }];
}

function getPreviewSlidesForService(service: ServiceMeta) {
  const prefix = service.prefix.toLowerCase();
  
  // Find all files that start with the prefix or known aliases
  const matchingFiles = ALL_PREVIEW_FILES.filter(f => {
    const lowerFile = f.toLowerCase();
    const isMain = lowerFile.startsWith(prefix + '_') || lowerFile.startsWith(prefix + '-');
    
    // Add legacy/alias matching
    let isAlias = false;
    if (prefix === "merchandising") isAlias = lowerFile.startsWith("mer") || lowerFile.startsWith("display");
    if (prefix === "audit") isAlias = lowerFile.startsWith("ff") || lowerFile.startsWith("audit");
    
    return isMain || isAlias;
  });

  // Group files by their sequence number or name
  const screenGroups: Record<string, string[]> = {};
  matchingFiles.forEach(f => {
    const namePart = f.split('.')[0];
    const parts = namePart.split(/_|-/);
    const lastPart = parts[parts.length - 1];
    
    // Try to extract number, or use the last part as key
    const index = parseInt(lastPart.replace(/[^0-9]/g, '')) || 0;
    const key = index > 0 ? index.toString() : namePart;
    
    if (!screenGroups[key]) screenGroups[key] = [];
    screenGroups[key].push(`/assets/previews/${f}`);
  });

  const keys = Object.keys(screenGroups).sort((a, b) => {
    const na = parseInt(a), nb = parseInt(b);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return a.localeCompare(b);
  });
  
  if (keys.length === 0) {
    return service.previewTitles.map((title, index) => ({
      title,
      screen: String(index + 1).padStart(2, "0"),
      sources: [`/assets/previews/${service.prefix}_${String(index + 1).padStart(2, "0")}.jpg`]
    }));
  }

  return keys.map((key, i) => {
    const title = service.previewTitles[i] || `${service.title} - ${key}`;
    return {
      title,
      screen: !isNaN(parseInt(key)) ? String(key).padStart(2, "0") : key,
      sources: screenGroups[key]
    };
  });
}

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState("elearning");
  const currentService = useMemo(() => getServiceMeta(selectedServiceId), [selectedServiceId]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#eef4f8] text-slate-950">
      <Header />

      <main>
        <HeroCommandCenter />
        <TrustedProofWall />
        <FailureContrast />
        <FieldDecisionEngine />
        <ServiceExplorer
          selectedServiceId={selectedServiceId}
          currentService={currentService}
          onSelectService={setSelectedServiceId}
        />
        <ClosingSection />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 lg:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white shadow-[0_16px_40px_rgba(2,6,23,0.18)]">
            <Layers3 size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold">HubOne</div>
            <div className="text-xs text-slate-500">Operating Proof Experience</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          <a href="#trusted" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">
            Client Proof
          </a>
          <a href="#engine" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">
            Data Engine
          </a>
          <a href="#service" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">
            Services
          </a>
          <a
            href="#service"
            className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(2,6,23,0.16)] transition hover:-translate-y-0.5"
          >
            Explore
          </a>
        </nav>

        <button className="lg:hidden">
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}

function HeroCommandCenter() {
  return (
    <section id="hero" className="relative px-4 pt-8 lg:px-8 lg:pt-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.20),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(99,102,241,0.16),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1680px]">
        <div className="grid min-h-[780px] overflow-hidden rounded-[40px] border border-white/75 bg-white/80 shadow-[0_40px_100px_rgba(15,23,42,0.10)] backdrop-blur-2xl xl:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between p-7 sm:p-10 xl:p-12"
          >
            <div>
              <div className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-800">
                HubOne Commercial Excellence Ecosystem
              </div>

              <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl xl:text-7xl">
                Field-Driven Technology for Real FMCG Execution
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                A proof-driven operating ecosystem connecting field execution, workforce readiness,
                outlet data, BI dashboards, AI checking, and continuous optimization.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <HeroStat value="3" label="Operating layers" />
                <HeroStat value="13" label="System modules" />
                <HeroStat value="Live" label="Day-to-day operation" />
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#engine"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_44px_rgba(2,6,23,0.18)] transition hover:-translate-y-0.5"
              >
                See Operating Engine <ArrowRight className="ml-2" size={16} />
              </a>
              <a
                href="#trusted"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                View Client Proof
              </a>
            </div>
          </motion.div>

          <div className="relative min-h-[720px] overflow-hidden bg-[linear-gradient(135deg,#f8fbff_0%,#eef6fb_100%)] p-5 sm:p-8">
            <CommandCenterGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white/80 p-4 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
      <div className="text-3xl font-semibold tracking-tight text-slate-950">{value}</div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</div>
    </div>
  );
}

function CommandCenterGraphic() {
  return (
    <div className="relative h-full min-h-[780px] overflow-hidden rounded-[32px] border border-white/70 bg-white/72 p-6 shadow-inner">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.024)_1px,transparent_1px)] bg-[size:34px_34px]" />

      <CommandConnectorSvg />

      <div className="relative z-10 grid min-h-[720px] grid-rows-[auto_1fr_auto] gap-10">
        <div className="grid grid-cols-2 gap-16">
          <OrbitGroupCard group={HERO_GROUPS[0]} />
          <OrbitGroupCard group={HERO_GROUPS[1]} />
        </div>

        <div className="flex items-center justify-center">
          <CommandCoreCard />
        </div>

        <div className="mx-auto w-full max-w-[620px]">
          <OrbitGroupCard group={HERO_GROUPS[2]} featured />
        </div>
      </div>
    </div>
  );
}

function CommandConnectorSvg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 1000 780"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="huboneSignalLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.22" />
        </linearGradient>

        <filter id="softGlow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle
        cx="500"
        cy="392"
        r="230"
        fill="none"
        stroke="#7dd3fc"
        strokeOpacity="0.14"
        strokeDasharray="4 8"
      />

      <circle
        cx="500"
        cy="392"
        r="315"
        fill="none"
        stroke="#c7d2fe"
        strokeOpacity="0.12"
        strokeDasharray="4 10"
      />

      <motion.path
        d="M255 205 C330 265 395 320 470 370"
        fill="none"
        stroke="url(#huboneSignalLine)"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#softGlow)"
        animate={{ pathLength: [0.12, 1, 0.12], opacity: [0.28, 0.78, 0.28] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.path
        d="M745 205 C670 265 605 320 530 370"
        fill="none"
        stroke="url(#huboneSignalLine)"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#softGlow)"
        animate={{ pathLength: [0.12, 1, 0.12], opacity: [0.28, 0.78, 0.28] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
      />

      <motion.path
        d="M500 635 C500 565 500 505 500 438"
        fill="none"
        stroke="url(#huboneSignalLine)"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#softGlow)"
        animate={{ pathLength: [0.12, 1, 0.12], opacity: [0.28, 0.78, 0.28] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
      />
    </svg>
  );
}

function CommandCoreCard() {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.22 }}
      className="relative z-20 w-[260px] rounded-[30px] border border-slate-900/10 bg-slate-950 p-5 text-white shadow-[0_30px_90px_rgba(2,6,23,0.30)]"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10">
          <Layers3 size={17} />
        </div>

        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sky-200">
            HubOne Core
          </div>
          <div className="mt-1 text-xl font-semibold tracking-tight">
            Operating Orchestration Layer
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs leading-6 text-slate-300">
        The central control layer that connects systems, routes workflows, applies business rules,
        and coordinates execution across field, workforce, and intelligence operations.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {["Workflow", "Rules", "Approval"].map((item) => (
          <div key={item} className="rounded-2xl bg-white/10 px-2 py-2 text-center text-[10px] font-bold leading-4 text-white">
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function OrbitGroupCard({
  group,
  featured = false
}: {
  group: HeroGroup;
  featured?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.22 }}
      className={
        "relative rounded-[30px] border bg-white/94 p-5 shadow-[0_24px_64px_rgba(15,23,42,0.08)] " +
        (featured ? "border-sky-200" : "border-white")
      }
    >
      <div className="flex items-start gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-950 text-white">
          <HeroGroupIcon id={group.id} />
        </div>

        <div>
          <div className="text-xl font-semibold tracking-tight text-slate-950">
            {group.shortTitle}
          </div>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {group.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {group.systems.map((system) => (
          <span
            key={system}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700"
          >
            {system}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function DataPulse({ className }: { className: string }) {
  return null;
}

function HeroGroupIcon({ id }: { id: string }) {
  if (id === "market-execution") return <MapPinned size={18} />;
  if (id === "people-capability") return <Users size={18} />;
  return <Database size={18} />;
}

function TrustedProofWall() {
  return (
    <section id="trusted" className="px-4 pt-10 lg:px-8">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          kicker="Client proof wall"
          title="Trusted across execution-heavy industries."
          body="A premium proof wall that helps clients immediately understand that HubOne supports real commercial execution environments across multiple categories."
        />

        <div className="mt-8 grid gap-5 xl:grid-cols-4">
          {TRUSTED_INDUSTRIES.map((industry, index) => (
            <motion.div
              key={industry.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="group overflow-hidden rounded-[32px] border border-white/75 bg-white/86 p-5 shadow-[0_26px_70px_rgba(15,23,42,0.07)] backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-2xl font-semibold tracking-tight text-slate-950">{industry.title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{industry.subtitle}</p>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500">
                  {industry.brands.length}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {industry.brands.map((brand) => (
                  <LogoTile key={brand.name} brand={brand} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoTile({ brand }: { brand: ClientLogo }) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.18 }}
      className="flex h-32 flex-col items-center justify-center gap-3 rounded-[22px] border border-slate-200 bg-slate-50/90 px-4 py-3 shadow-[0_12px_28px_rgba(15,23,42,0.04)]"
    >
      {getBrandLogo(brand) && !hasError ? (
        <img
          src={getBrandLogo(brand)}
          alt={brand.name + " logo"}
          className="max-h-[64px] max-w-[150px] object-contain transition-transform duration-300"
          style={{ transform: getLogoScale(brand.name) }}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="text-center text-sm font-extrabold tracking-tight text-slate-700">{""}</div>
      )}

      <div className="text-center text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
        {""}
      </div>
    </motion.div>
  );
}

function FailureContrast() {
  const rows = [
    ["Feature-first system", "Built from real field workflows"],
    ["Demo-focused delivery", "Live-operation-backed platform"],
    ["Data collection only", "Validated data-to-decision flow"],
    ["Dashboard afterthought", "BI layer designed for management action"],
    ["Go-live then stop", "Continuous optimization from daily usage"]
  ];

  return (
    <section className="px-4 pt-10 lg:px-8">
      <div className="mx-auto max-w-[1680px]">
        <div className="overflow-hidden rounded-[38px] border border-white/75 bg-white/86 shadow-[0_32px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="bg-slate-950 p-7 text-white sm:p-9 lg:p-10">
              <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">
                Why systems fail
              </div>
              <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Most systems fail after the demo, not during the demo.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                Field execution systems fail when they are built around features instead of real workflows,
                evidence trust, supervisor control, data governance, and daily operation ownership.
              </p>

              <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold text-white">Client thought we want to trigger</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  “We should not choose the vendor with the nicest demo. We should choose the partner who can make field execution work every day.”
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid gap-4">
                {rows.map(([vendor, hubone], index) => (
                  <motion.div
                    key={vendor}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className="grid gap-3 rounded-[26px] border border-slate-200 bg-slate-50/90 p-4 md:grid-cols-[1fr_44px_1fr] md:items-center"
                  >
                    <div className="rounded-[20px] border border-slate-200 bg-white p-4">
                      <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">Typical vendor</div>
                      <div className="mt-2 text-base font-semibold text-slate-700">{vendor}</div>
                    </div>

                    <div className="grid place-items-center text-slate-400">
                      <ArrowRight size={20} />
                    </div>

                    <div className="rounded-[20px] border border-sky-100 bg-sky-50 p-4">
                      <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky-700">HubOne approach</div>
                      <div className="mt-2 flex items-start gap-2 text-base font-semibold text-slate-950">
                        <CheckCircle2 className="mt-0.5 text-emerald-600" size={18} />
                        <span>{hubone}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldDecisionEngine() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PIPELINE_STEPS[activeIndex];

  return (
    <section id="engine" className="px-4 pt-10 lg:px-8">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          kicker="Field-to-decision engine"
          title="Field activity becomes structured data, BI visibility, AI checking, and management action."
          body="This is the operating story that separates HubOne from a normal app: field activity is not only captured, it becomes trusted data and decision-ready output."
        />

        <div className="mt-8 overflow-hidden rounded-[38px] border border-white/75 bg-white/86 p-5 shadow-[0_32px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-7">
          <div className="relative rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#f8fbff_0%,#eef6fb_100%)] p-5">
            <div className="absolute inset-0 rounded-[32px] bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:34px_34px]" />

            <div className="relative z-10 grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
              <div>
                <div className="relative grid gap-3 md:grid-cols-3 xl:grid-cols-6">
                  {PIPELINE_STEPS.map((step, index) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`group relative rounded-[26px] border p-4 text-left transition ${
                        activeIndex === index
                          ? "border-slate-950 bg-slate-950 text-white shadow-[0_22px_55px_rgba(2,6,23,0.18)]"
                          : "border-slate-200 bg-white/90 text-slate-900 hover:-translate-y-1 hover:bg-white"
                      }`}
                    >
                      <div className={`grid h-11 w-11 place-items-center rounded-2xl ${activeIndex === index ? "bg-white/10" : "bg-slate-50"}`}>
                        <PipelineIcon type={step.icon} active={activeIndex === index} />
                      </div>
                      <div className="mt-4 text-sm font-semibold">{step.title}</div>
                      <div className={`mt-1 text-xs leading-5 ${activeIndex === index ? "text-slate-300" : "text-slate-500"}`}>
                        {step.subtitle}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    animate={{ width: `${((activeIndex + 1) / PIPELINE_STEPS.length) * 100}%` }}
                    transition={{ duration: 0.35 }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-slate-950"
                  />
                </div>

                <div className="mt-6 rounded-[30px] border border-slate-200 bg-white/92 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.26 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-slate-950 text-white">
                          <PipelineIcon type={activeStep.icon} active />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Active operating layer</div>
                          <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{activeStep.title}</h3>
                          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{activeStep.body}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {activeStep.chips.map((chip) => (
                          <span key={chip} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="rounded-[30px] border border-slate-200 bg-white/92 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
                <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Operating proof logic</div>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  Not only data collection. A control system for execution.
                </h3>

                <div className="mt-6 space-y-3">
                  {[
                    "Capture field activity in real workflows",
                    "Validate evidence before reporting",
                    "Centralize data into a structured layer",
                    "Turn data into BI dashboards and client views",
                    "Use AI and automation to reduce manual work",
                    "Create a feedback loop for continuous optimization"
                  ].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.04 }}
                      className="flex items-start gap-3 rounded-[22px] border border-slate-200 bg-slate-50/80 p-4"
                    >
                      <Sparkles className="mt-0.5 text-sky-600" size={17} />
                      <div className="text-sm leading-6 text-slate-700">{item}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PipelineIcon({ type, active = false }: { type: PipelineStep["icon"]; active?: boolean }) {
  const cls = active ? "text-white" : "text-slate-950";
  if (type === "field") return <MapPinned className={cls} size={18} />;
  if (type === "evidence") return <ShieldCheck className={cls} size={18} />;
  if (type === "dwh") return <Database className={cls} size={18} />;
  if (type === "bi") return <BarChart3 className={cls} size={18} />;
  if (type === "ai") return <Brain className={cls} size={18} />;
  return <Workflow className={cls} size={18} />;
}

function ServiceExplorer({
  selectedServiceId,
  currentService,
  onSelectService
}: {
  selectedServiceId: string;
  currentService: ServiceMeta;
  onSelectService: (id: string) => void;
}) {
  return (
    <section id="service" className="px-4 pt-10 lg:px-8">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          kicker="Service-first proof explorer"
          title="Choose the operation challenge. See clients, value, ecosystem position, and system screens."
          body="This section keeps the practical proposal flow: pick a service, review the proof, then inspect the real system screen."
        />

        <div className="mt-8 grid gap-6 xl:grid-cols-[300px_400px_minmax(0,1fr)]">
          <GlassPanel>
            <ServiceMenu selectedServiceId={selectedServiceId} onSelect={onSelectService} />
          </GlassPanel>

          <GlassPanel>
            <ServiceProofPanel service={currentService} />
          </GlassPanel>

          <GlassPanel>
            <SystemScreenPanel service={currentService} />
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}

function ServiceMenu({ selectedServiceId, onSelect }: { selectedServiceId: string; onSelect: (id: string) => void }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white">
          <MousePointerClick size={17} />
        </div>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Service list</div>
          <div className="mt-1 text-xl font-semibold tracking-tight text-slate-950">Select a service</div>
        </div>
      </div>

      <div className="space-y-3">
        {SERVICE_MENU_ORDER.map((serviceId) => {
          const service = getServiceMeta(serviceId);
          const isActive = selectedServiceId === serviceId;

          return (
            <motion.button
              key={serviceId}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => onSelect(serviceId)}
              className={`w-full rounded-[24px] border p-4 text-left transition ${
                isActive
                  ? "border-slate-950 bg-slate-950 text-white shadow-[0_18px_44px_rgba(2,6,23,0.16)]"
                  : "border-slate-200 bg-white/85 text-slate-950 hover:bg-white"
              }`}
            >
              <div className="text-lg font-semibold tracking-tight">{service.title}</div>
              <p className={`mt-2 text-sm leading-6 ${isActive ? "text-slate-300" : "text-slate-600"}`}>
                {service.menuSubtitle}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function ServiceProofPanel({ service }: { service: ServiceMeta }) {
  const clients = getServiceClients(service.id);

  return (
    <div>
      <div className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-800">
        Selected service
      </div>

      <h3 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950">{service.title}</h3>
      <p className="mt-4 text-base leading-7 text-slate-600">{service.valueStatement}</p>

      <div className="mt-6 rounded-[26px] border border-slate-200 bg-slate-50/88 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
            Clients using this solution
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            {clients.length}
          </span>
        </div>

        <div className={`mt-4 grid gap-3 ${service.id === "bi-platform" ? "grid-cols-3" : "grid-cols-2"}`}>
          {clients.map((client) => (
            <MiniLogo key={client.name} client={client} compact={service.id === "bi-platform"} />
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-[26px] border border-slate-200 bg-slate-50/88 p-5">
        <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Ecosystem position</div>

        <div className="mt-4 flex gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-slate-950 text-white">
            <ShieldCheck size={18} />
          </div>
          <div>
            <div className="text-xl font-semibold tracking-tight text-slate-950">{service.ecosystemLayer}</div>
            <p className="mt-2 text-sm leading-6 text-slate-600">{service.ecosystemFlow}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SystemScreenPanel({ service }: { service: ServiceMeta }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const slides = getPreviewSlidesForService(service);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const goPrev = () => setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div>
      <div className="flex flex-col gap-4 2xl:flex-row 2xl:items-start 2xl:justify-between">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">System screen</div>
          <h4 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">{activeSlide.title}</h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={goPrev} className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <ChevronLeft className="mr-1" size={16} /> Prev
          </button>
          <button onClick={goNext} className="inline-flex items-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900">
            Next <ChevronRight className="ml-1" size={16} />
          </button>
          <button onClick={() => setIsExpanded(true)} className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Maximize2 className="mr-1" size={16} /> Expand
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.screen}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide.screen}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-[28px] border border-slate-200 bg-slate-50/80 p-4">
        <ImageSlide
          title={activeSlide.title}
          sources={activeSlide.sources}
          fallback={`Place ${service.prefix}_${activeSlide.screen}.jpg inside public/assets/previews.`}
        />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <ExpandedPreview
            title={activeSlide.title}
            sources={activeSlide.sources}
            fallback={`Place ${service.prefix}_${activeSlide.screen}.jpg inside public/assets/previews.`}
            onClose={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MiniLogo({ client, compact = false }: { client: ClientLogo; compact?: boolean }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`flex flex-col items-center justify-center gap-0 rounded-[18px] border border-slate-200 bg-white px-3 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.04)] ${compact ? "h-24" : "h-28"}`}>
      {getBrandLogo(client) && !hasError ? (
        <img
          src={getBrandLogo(client)}
          alt={client.name + " logo"}
          className={`${compact ? "max-h-8 max-w-[90px]" : "max-h-10 max-w-[120px]"} object-contain`}
          style={{ transform: getLogoScale(client.name) }}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="text-center text-xs font-extrabold tracking-tight text-slate-700">{""}</div>
      )}

      <div className="text-center text-[10px] font-bold uppercase leading-3 tracking-[0.06em] text-slate-500">
        {""}
      </div>
    </div>
  );
}

  return (
    <div>
      <div className="flex flex-col gap-4 2xl:flex-row 2xl:items-start 2xl:justify-between">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">System screen</div>
          <h4 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">{activeSlide.title}</h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={goPrev} className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <ChevronLeft className="mr-1" size={16} /> Prev
          </button>
          <button onClick={goNext} className="inline-flex items-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900">
            Next <ChevronRight className="ml-1" size={16} />
          </button>
          <button onClick={() => setIsExpanded(true)} className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Maximize2 className="mr-1" size={16} /> Expand
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.screen}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide.screen}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-[28px] border border-slate-200 bg-slate-50/80 p-4">
        <ImageSlide
          title={activeSlide.title}
          sources={activeSlide.sources}
          fallback={`Place ${service.prefix}_${activeSlide.screen}.jpg inside public/assets/previews.`}
        />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <ExpandedPreview
            title={activeSlide.title}
            sources={activeSlide.sources}
            fallback={`Place ${service.prefix}_${activeSlide.screen}.jpg inside public/assets/previews.`}
            onClose={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ImageSlide({ title, sources, fallback }: { title: string; sources: string[]; fallback: string }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <FallbackVisual title={title} body={fallback} />;
  }

  return (
    <div className="overflow-hidden rounded-[24px] bg-white p-4">
      <div className="flex min-h-[660px] items-center justify-center overflow-hidden">
        <img
          src={sources[sourceIndex]}
          alt={title}
          className="max-h-[660px] w-full object-contain"
          onError={() => {
            if (sourceIndex < sources.length - 1) setSourceIndex((current) => current + 1);
            else setMissing(true);
          }}
        />
      </div>
    </div>
  );
}

function ExpandedPreview({ title, sources, fallback, onClose }: { title: string; sources: string[]; fallback: string; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-slate-950/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="mx-auto flex h-full max-w-[1500px] flex-col">
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-white px-5 py-3">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Expanded system screen</div>
            <div className="mt-1 text-lg font-semibold text-slate-950">{title}</div>
          </div>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white">
            <X size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-[28px] bg-white p-4">
          <ImageSlide title={title} sources={sources} fallback={fallback} />
        </div>
      </div>
    </motion.div>
  );
}

function FallbackVisual({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex min-h-[620px] flex-col items-center justify-center rounded-[24px] border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-3xl bg-slate-950 text-white">
        <Bot size={28} />
      </div>
      <h5 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{title}</h5>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}

function ClosingSection() {
  return (
    <section className="px-4 py-10 lg:px-8">
      <div className="mx-auto max-w-[1680px]">
        <div className="overflow-hidden rounded-[38px] border border-white/75 bg-slate-950 p-7 text-white shadow-[0_36px_90px_rgba(2,6,23,0.20)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">
                Closing message
              </div>

              <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
                HubOne does not only digitize field execution. HubOne operationalizes it.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                The final story is clear: HubOne is not a software demo or feature catalog.
                It is a proof-driven operating ecosystem for real FMCG execution.
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
                Proposal close
              </div>
              <div className="mt-3 text-2xl font-semibold tracking-tight text-white">
                Let’s map the client’s field execution challenge into a HubOne operating model.
              </div>

              <div className="mt-5 grid gap-3">
                {[
                  "Client challenge",
                  "Relevant HubOne service",
                  "Field workflow",
                  "Data / BI / AI output",
                  "Business impact"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/8 p-4">
                    <CheckCircle2 className="text-emerald-400" size={17} />
                    <div className="text-sm font-semibold text-slate-200">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlassPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.16 }}
      className="overflow-hidden rounded-[34px] border border-white/75 bg-white/86 p-5 shadow-[0_28px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl"
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div>
      <div className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-800">
        {kicker}
      </div>
      <h2 className="mt-5 max-w-6xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-600">{body}</p>
    </div>
  );
}

































