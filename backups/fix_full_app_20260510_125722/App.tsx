import { useMemo, useState } from "react";
import type { ReactNode } from "react";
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
  Users,
  Workflow,
  Zap,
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
