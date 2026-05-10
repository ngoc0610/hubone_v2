import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Layers3,
  MapPinned,
  Menu,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { metrics, services, type Service, type ServiceVisual } from "./data/huboneContent";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

const SERVICE_CLIENTS: Record<string, { name: string; logo?: string }[]> = {
  audit: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Unilever", logo: "/assets/logos/unilever.svg" }],
  merchandising: [{ name: "Samsung", logo: "/assets/logos/samsung.svg" }, { name: "LG", logo: "/assets/logos/lg.svg" }, { name: "Unilever", logo: "/assets/logos/unilever.svg" }],
  posm: [{ name: "Samsung", logo: "/assets/logos/samsung.svg" }, { name: "LG", logo: "/assets/logos/lg.svg" }, { name: "Panasonic" }],
  sales: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Regional Distributor" }],
  pg: [{ name: "Abbott" }, { name: "L'Oréal" }, { name: "Unilever", logo: "/assets/logos/unilever.svg" }],
  activation: [{ name: "Heineken" }, { name: "Abbott" }, { name: "L'Oréal" }],
  recruitment: [{ name: "Unilever", logo: "/assets/logos/unilever.svg" }, { name: "Samsung", logo: "/assets/logos/samsung.svg" }, { name: "ACACY Internal" }],
  elearning: [
    { name: "Mondelez Kinh Đô", logo: "/assets/logos/mondelez-kinhdo.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  census: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Unilever", logo: "/assets/logos/unilever.svg" }],
  hrm: [{ name: "ACACY Internal" }, { name: "Samsung", logo: "/assets/logos/samsung.svg" }, { name: "LG", logo: "/assets/logos/lg.svg" }],
  "dwh-bi-ai": [{ name: "ACACY Internal" }, { name: "Heineken" }, { name: "Unilever", logo: "/assets/logos/unilever.svg" }]
};

function getServiceTitle(service: Service) {
  if (service.id === "dwh-bi-ai") return "AI / Automation";
  return service.name;
}

function getServiceSummary(service: Service) {
  if (service.id === "dwh-bi-ai") {
    return "AI checking, image validation, OCR, workflow automation, report automation, exception alerts, and data quality control for field operations.";
  }

  return service.summary;
}

function getEcosystemFit(service: Service) {
  if (["hrm", "recruitment", "elearning"].includes(service.id)) {
    return {
      group: "Workforce Management Systems",
      role: "Manages people operation, staffing, training readiness, and workforce compliance.",
      chips: service.id === "elearning"
        ? ["E-learning", "Training", "Completion", "Certification"]
        : service.id === "recruitment"
          ? ["Recruitment", "Candidate Pipeline", "Interview", "Onboarding"]
          : ["HRM", "Attendance", "Payroll", "Compliance"]
    };
  }

  if (service.id === "dwh-bi-ai") {
    return {
      group: "AI / Automation",
      role: "Automates checking, validates evidence, improves data quality, and reduces manual reporting work.",
      chips: ["AI Checking", "OCR", "Image Validation", "Workflow Automation", "Report Automation"]
    };
  }

  if (service.id === "census") {
    return {
      group: "Data Foundation",
      role: "Builds outlet universe, market coverage data, GPS reference, and structured survey records.",
      chips: ["Outlet Universe", "GPS", "Survey", "Master Data"]
    };
  }

  if (service.id === "audit") {
    return {
      group: "Field Audit & Compliance",
      role: "Controls execution quality, scoring, field evidence, QC workflow, and outlet compliance.",
      chips: ["Audit", "Perfect Store", "Photo Proof", "QC", "Compliance"]
    };
  }

  return {
    group: "Field Operation Systems",
    role: "Supports daily field execution, supervisor review, client visibility, and operational follow-up.",
    chips: service.id === "merchandising"
      ? ["Merchandising", "Stock", "Facing", "POSM", "Retail Display"]
      : service.id === "posm"
        ? ["POSM", "Installation", "Photo Proof", "Approval"]
        : service.id === "sales"
          ? ["Sales / SFA", "Outlet Visit", "SKU Coverage", "KPI"]
          : service.id === "pg"
            ? ["PG", "Attendance", "Trial", "Sampling", "Sales"]
            : ["Activation", "Campaign", "Sampling", "Trial", "Client Report"]
  };
}

export default function App() {
  const [selectedService, setSelectedService] = useState("elearning");

  const orderedServices = useMemo(() => {
    const elearningService = services.find((service) => service.id === "elearning");
    const otherServices = services.filter((service) => service.id !== "elearning");
    return elearningService ? [elearningService, ...otherServices] : services;
  }, []);

  const currentService = useMemo(() => {
    return services.find((service) => service.id === selectedService) ?? orderedServices[0];
  }, [selectedService, orderedServices]);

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
                    <a href="#ecosystem" className="btn-secondary">
                      View HubOne Ecosystem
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
              title="Commercial Excellence System Portfolio."
              body="A compact view of HubOne systems used across people operation, field execution, outlet data, dashboard visibility, and automation."
            />

            <SystemPortfolioGrid />
          </div>
        </section>

        <section id="services" className="section-shell bg-white/40">
          <div className="container-shell">
            <SectionTitle
              kicker="Service-first UX"
              title="Choose the operation challenge. See how HubOne supports it."
              body="This section is structured for proposal review: selected service, client usage, ecosystem position, and application preview screens."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)] 2xl:grid-cols-[300px_minmax(0,1fr)]">
              <AnimatedCard>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  {orderedServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        currentService.id === service.id
                          ? "border-slate-950 bg-slate-950 text-white shadow-card"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="font-semibold">{getServiceTitle(service)}</div>
                      <p className={`mt-2 text-sm leading-6 ${currentService.id === service.id ? "text-slate-200" : "text-slate-600"}`}>
                        {getServiceSummary(service)}
                      </p>
                    </button>
                  ))}
                </div>
              </AnimatedCard>

              <AnimatedCard>
                <ServiceDetailShowcase service={currentService} />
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
                    The website now focuses on the key proposal narrative: HubOne ecosystem,
                    strategic difference, service use cases, client usage, and system interface preview.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#services" className="btn-primary">Explore services</a>
                    <a href="#ecosystem" className="btn-secondary">Back to ecosystem</a>
                  </div>
                </div>

                <div className="panel p-6">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    Website focus
                  </div>
                  <div className="mt-5 space-y-3">
                    {["HubOne commercial excellence ecosystem", "Strategic difference", "Service-first use cases", "Client usage examples", "Application preview screens"].map((item) => (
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
          <a className="text-sm font-semibold text-slate-600 hover:text-slate-950" href="#ecosystem">Ecosystem</a>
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

function SystemPortfolioGrid() {
  const systems = [
    { title: "HRM", desc: "People operation" },
    { title: "Recruitment", desc: "Staffing pipeline" },
    { title: "E-learning", desc: "Training readiness" },
    { title: "Trade Census", desc: "Outlet universe" },
    { title: "Fieldforce", desc: "Task execution" },
    { title: "Merchandising", desc: "Retail display" },
    { title: "Activation", desc: "Campaign execution" },
    { title: "Field Audit", desc: "Compliance control" },
    { title: "BI Platform", desc: "Power BI + Superset" },
    { title: "Data Warehouse", desc: "Centralized data layer" },
    { title: "AI / Automation", desc: "Checking and workflow automation" }
  ];

  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {systems.map((system, index) => (
        <motion.div
          key={system.title}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.35, delay: index * 0.025 }}
          className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-card"
        >
          <div className="text-sm font-semibold text-slate-950">{system.title}</div>
          <div className="mt-1 text-sm text-slate-500">{system.desc}</div>
        </motion.div>
      ))}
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

function getServiceClients(serviceId: string) {
  return SERVICE_CLIENTS[serviceId] ?? [{ name: "Leading FMCG Client" }, { name: "Regional Client" }];
}

function ServiceDetailShowcase({ service }: { service: Service }) {
  const clients = getServiceClients(service.id);

  return (
    <div className="grid gap-6 2xl:grid-cols-[0.54fr_1.46fr]">
      <div className="space-y-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="kicker">Selected service</div>
          <h3 className="text-3xl font-semibold tracking-tight">{getServiceTitle(service)}</h3>
          <p className="mt-4 text-base leading-7 text-slate-600">{getServiceSummary(service)}</p>

          <EcosystemFitCard service={service} />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5">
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

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        {service.id === "elearning" ? (
          <ELearningPreviewGallery />
        ) : service.id === "dwh-bi-ai" ? (
          <AIAutomationPreviewGallery />
        ) : (
          <GenericPreviewGallery service={service} />
        )}
      </div>
    </div>
  );
}

function EcosystemFitCard({ service }: { service: Service }) {
  const fit = getEcosystemFit(service);

  return (
    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        Ecosystem position
      </div>

      <div className="mt-3 flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
          <ShieldCheck size={17} />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-950">{fit.group}</div>
          <p className="mt-1 text-sm leading-6 text-slate-600">{fit.role}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {fit.chips.map((chip) => (
          <span key={chip} className="chip">{chip}</span>
        ))}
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

function ELearningPreviewGallery() {
  const slides = [
    { key: "mobile-home", screen: "Screen 01", title: "Mobile home", type: "real", items: ["Daily work", "Urgent tasks", "Attendance check", "Store follow-up"] },
    { key: "learner-progress", screen: "Screen 02", title: "Learner Progress", type: "mock", items: ["Learner list", "Completion status", "Score result", "Assigned module"] },
    { key: "course-library", screen: "Screen 03", title: "Course Library", type: "mock", items: ["Course category", "Module detail", "Quiz result", "Certificate rule"] },
    { key: "manager-view", screen: "Screen 04", title: "Manager View", type: "mock", items: ["Team readiness", "Region filter", "Compliance rate", "Follow-up action"] }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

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
        {activeSlide.type === "real" ? (
          <RawImageSlide
            src="/assets/elearning-mobile.jpg"
            title="E-learning mobile visual"
            fallback="Place elearning-mobile.jpg inside public/assets."
          />
        ) : (
          <PreviewMockCard
            screen={activeSlide.screen}
            title={activeSlide.title}
            items={activeSlide.items}
          />
        )}
      </div>
    </div>
  );
}

function AIAutomationPreviewGallery() {
  const slides = [
    {
      key: "ai-1",
      screen: "AI 01",
      title: "AI Evidence Review",
      sources: ["/assets/ai_1.png", "/assets/ai_1.jpg", "/assets/ai_1.jpeg", "/assets/ai_1.webp"]
    },
    {
      key: "ai-2",
      screen: "AI 02",
      title: "Automation Control",
      sources: ["/assets/ai_2.png", "/assets/ai_2.jpg", "/assets/ai_2.jpeg", "/assets/ai_2.webp"]
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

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
        <MultiSourceImageSlide title={activeSlide.title} sources={activeSlide.sources} />
      </div>
    </div>
  );
}

function GenericPreviewGallery({ service }: { service: Service }) {
  const slides = [
    { title: "Mobile App", visual: service.visual },
    { title: "Supervisor View", visual: service.visual },
    { title: "Client Review", visual: service.visual }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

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
        slides={slides.map((slide) => slide.title)}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        goPrev={goPrev}
        goNext={goNext}
      />

      <div className="mt-5">
        <GenericPreviewCard title={activeSlide.title} visual={activeSlide.visual} />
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
            Preview sections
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

function RawImageSlide({ src, title, fallback }: { src: string; title: string; fallback: string }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <FallbackVisual title={title} body={fallback} />;
  }

  return (
    <div className="rounded-3xl bg-white p-5">
      <div className="flex min-h-[620px] items-center justify-center overflow-hidden">
        <img
          src={src}
          alt={title}
          className="max-h-[620px] w-full object-contain"
          onError={() => setMissing(true)}
        />
      </div>
    </div>
  );
}

function MultiSourceImageSlide({ title, sources }: { title: string; sources: string[] }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <FallbackVisual title={title} body="Place ai_1 or ai_2 inside public/assets." />;
  }

  return (
    <div className="rounded-3xl bg-white p-5">
      <div className="flex min-h-[620px] items-center justify-center overflow-hidden">
        <img
          src={sources[sourceIndex]}
          alt={title}
          className="max-h-[620px] w-full object-contain"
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
    <div className="flex min-h-[560px] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white">
        <Bot size={28} />
      </div>
      <h5 className="mt-5 text-2xl font-semibold">{title}</h5>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}

function PreviewMockCard({
  screen,
  title,
  items
}: {
  screen: string;
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="rounded-3xl bg-white p-5">
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{screen}</div>
        <div className="mt-1 text-xl font-semibold">{title}</div>
      </div>

      <div className="flex min-h-[620px] items-center justify-center">
        <PhoneMock visualType={title} items={items} />
      </div>
    </div>
  );
}

function GenericPreviewCard({ title, visual }: { title: string; visual: ServiceVisual }) {
  return (
    <div className="rounded-3xl bg-white p-5">
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Preview</div>
        <div className="mt-1 text-xl font-semibold">{title}</div>
      </div>

      <div className="flex min-h-[620px] items-center justify-center">
        <PhoneMock visualType={visual.visualType} items={visual.mobileScreen.slice(0, 5)} />
      </div>
    </div>
  );
}

function PhoneMock({ visualType, items }: { visualType: string; items: readonly string[] }) {
  return (
    <div className="mx-auto w-full max-w-[250px] rounded-[2rem] border border-slate-300 bg-slate-950 p-2 shadow-card">
      <div className="rounded-[1.45rem] bg-white p-3">
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-slate-300" />
        <div className="rounded-2xl bg-slate-950 p-3 text-white">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200">
            Field App
          </div>
          <div className="mt-2 text-sm font-semibold">{visualType}</div>
        </div>

        <div className="mt-3 space-y-2">
          {items.map((item, index) => (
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
