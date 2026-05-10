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
import {
  ecosystemLayers,
  metrics,
  services,
  type Service,
  type ServiceVisual
} from "./data/huboneContent";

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
              title="The operating backbone behind field execution services."
              body="HubOne should be understood as a connected ecosystem: commercial operation systems, field execution platforms, workforce workflows, data warehouse, BI dashboards, AI automation, governance, and continuous improvement."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <AnimatedCard>
                <div className="kicker">Operating stack</div>
                <div className="space-y-3">
                  <StackItem icon={<Users />} title="HRM System" text="Employee profile, attendance, contract, payroll input, leave, compliance, and workforce operation control." />
                  <StackItem icon={<Workflow />} title="Recruitment System" text="Recruitment request, candidate pipeline, screening, interview, onboarding, and staffing fulfillment visibility." />
                  <StackItem icon={<Sparkles />} title="E-learning System" text="Course assignment, mobile learning, test result, completion tracking, certification, and training readiness dashboard." />
                  <StackItem icon={<Database />} title="Trade Census System" text="Outlet profiling, on-field survey, GPS capture, channel classification, and outlet universe development." />
                  <StackItem icon={<MapPinned />} title="Fieldforce Management System" text="Daily task assignment, route execution, attendance, field reporting, supervisor review, and issue escalation." />
                  <StackItem icon={<BarChart3 />} title="Merchandising System" text="Display quality, stock, facing, POSM condition, competitor observation, and retail execution compliance." />
                  <StackItem icon={<Bot />} title="Activation System" text="Campaign setup, staff assignment, sampling, trial, sales reporting, gift control, and client reporting." />
                  <StackItem icon={<ShieldCheck />} title="Field Audit & Compliance System" text="Perfect Store audit, outlet scoring, photo proof, GPS validation, QC workflow, and compliance dashboard." />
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
              body="This section is structured for proposal review: selected service, client usage, and application preview screens."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)] 2xl:grid-cols-[320px_minmax(0,1fr)]">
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
      icon: <Users size={18} />,
      title: "HRM System",
      text: "Employee data, attendance, payroll input, contract, leave, and compliance control."
    },
    {
      icon: <Workflow size={18} />,
      title: "Recruitment System",
      text: "Hiring request, candidate pipeline, screening, interview, and onboarding tracking."
    },
    {
      icon: <Sparkles size={18} />,
      title: "E-learning System",
      text: "Course assignment, testing, completion tracking, certification, and training dashboard."
    },
    {
      icon: <Database size={18} />,
      title: "Trade Census System",
      text: "Outlet profiling, survey data, GPS capture, channel classification, and market coverage."
    },
    {
      icon: <MapPinned size={18} />,
      title: "Fieldforce Management System",
      text: "Daily tasks, route execution, reporting, supervisor review, and issue escalation."
    },
    {
      icon: <BarChart3 size={18} />,
      title: "Merchandising System",
      text: "Display quality, stock, facing, POSM condition, and retail execution visibility."
    },
    {
      icon: <Bot size={18} />,
      title: "Activation System",
      text: "Campaign setup, staff assignment, sampling, trial, sales, gift control, and reporting."
    },
    {
      icon: <ShieldCheck size={18} />,
      title: "Field Audit & Compliance System",
      text: "Perfect Store audit, outlet scoring, photo proof, GPS validation, and QC workflow."
    }
  ];

  return (
    <div className="panel p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            HubOne Control Layer
          </div>
          <div className="mt-2 text-lg font-semibold">Commercial Excellence Operating Systems</div>
        </div>
        <span className="chip">Live operation</span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {systems.map((system) => (
          <CommercialSystemItem
            key={system.title}
            icon={system.icon}
            title={system.title}
            text={system.text}
          />
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        HubOne connects commercial teams, field users, supervisors, back-office teams,
        data platforms, and client dashboards into one operating backbone for execution control.
      </div>
    </div>
  );
}

function CommercialSystemItem({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
          {icon}
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-xs leading-5 text-slate-600">{text}</div>
        </div>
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

function getServiceClients(serviceId: string) {
  return SERVICE_CLIENTS[serviceId] ?? [{ name: "Leading FMCG Client" }, { name: "Regional Client" }];
}

function ServiceDetailShowcase({ service }: { service: Service }) {
  const clients = getServiceClients(service.id);

  return (
    <div className="grid gap-6 2xl:grid-cols-[0.58fr_1.42fr]">
      <div className="space-y-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="kicker">Selected service</div>
          <h3 className="text-3xl font-semibold tracking-tight">{getServiceTitle(service)}</h3>
          <p className="mt-4 text-base leading-7 text-slate-600">{getServiceSummary(service)}</p>

          <div className="mt-5 grid gap-3">
            <InfoMiniBlock title="Users" items={service.users.slice(0, 3)} />
            <InfoMiniBlock title="Core systems" items={service.systems.slice(0, 4)} />
          </div>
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

function InfoMiniBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{title}</div>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
            <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={15} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ELearningPreviewGallery() {
  const slides = [
    {
      key: "mobile-home",
      screen: "Screen 01",
      title: "Mobile home",
      type: "real",
      items: ["Daily work", "Urgent tasks", "Attendance check", "Store follow-up"]
    },
    {
      key: "learner-progress",
      screen: "Screen 02",
      title: "Learner Progress",
      type: "mock",
      items: ["Learner list", "Completion status", "Score result", "Assigned module"]
    },
    {
      key: "course-library",
      screen: "Screen 03",
      title: "Course Library",
      type: "mock",
      items: ["Course category", "Module detail", "Quiz result", "Certificate rule"]
    },
    {
      key: "manager-view",
      screen: "Screen 04",
      title: "Manager View",
      type: "mock",
      items: ["Team readiness", "Region filter", "Compliance rate", "Follow-up action"]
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Preview sections
          </div>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
            {activeSlide.title}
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
            key={slide.key}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide.screen}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {activeSlide.type === "real" ? (
          <ELearningImageSlide />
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

function ELearningImageSlide() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex min-h-[620px] items-center justify-center">
        <div className="overflow-hidden rounded-[2rem] border-[8px] border-slate-950 bg-slate-950 shadow-card">
          {!imageMissing ? (
            <img
              src="/assets/elearning-mobile.jpg"
              alt="E-learning mobile application preview"
              className="h-[580px] w-[274px] object-cover object-top"
              onError={() => setImageMissing(true)}
            />
          ) : (
            <ELearningFallbackPhone />
          )}
        </div>
      </div>
    </div>
  );
}

function ELearningFallbackPhone() {
  return (
    <div className="h-[580px] w-[274px] bg-[#fff7e8] p-5">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
        <span>9:41</span>
        <span>HubOne</span>
        <span>Live</span>
      </div>

      <div className="mt-10">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
          Learning App
        </div>
        <h5 className="mt-3 text-3xl font-bold tracking-tight text-sky-800">
          Today's Work
        </h5>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-2 rounded-3xl bg-white p-4 shadow-card">
        {[
          ["3", "Urgent"],
          ["12", "Staff"],
          ["8", "Stores"],
          ["4", "AMM"]
        ].map(([value, label]) => (
          <div key={label} className="text-center">
            <div className="text-2xl font-bold text-sky-800">{value}</div>
            <div className="mt-1 text-[10px] text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {["Repeated issue reminder", "Attendance check", "Failed store calls"].map((item) => (
          <div key={item} className="rounded-2xl bg-white p-4 shadow-card">
            <div className="text-sm font-semibold text-sky-800">{item}</div>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Action required for today.
            </p>
          </div>
        ))}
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Preview sections
          </div>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
            {activeSlide.title}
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
            key={slide.key}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide.screen}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <AIAssetSlide title={activeSlide.title} sources={activeSlide.sources} />
      </div>
    </div>
  );
}

function AIAssetSlide({ title, sources }: { title: string; sources: string[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex min-h-[620px] items-center justify-center overflow-hidden rounded-3xl bg-slate-50">
        <AIAssetImage title={title} sources={sources} />
      </div>
    </div>
  );
}

function AIAssetImage({ title, sources }: { title: string; sources: string[] }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <AIFallbackVisual title={title} />;
  }

  return (
    <img
      src={sources[sourceIndex]}
      alt={`${title} preview`}
      className="max-h-[620px] w-full object-contain"
      onError={() => {
        if (sourceIndex < sources.length - 1) {
          setSourceIndex((current) => current + 1);
        } else {
          setMissing(true);
        }
      }}
    />
  );
}

function AIFallbackVisual({ title }: { title: string }) {
  return (
    <div className="flex min-h-[560px] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white">
        <Bot size={28} />
      </div>
      <h5 className="mt-5 text-2xl font-semibold">{title}</h5>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
        Place ai_1 or ai_2 inside public/assets to show the AI / Automation visual here.
      </p>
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
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{screen}</div>
        <div className="mt-1 text-xl font-semibold">{title}</div>
      </div>

      <div className="flex min-h-[620px] items-center justify-center">
        <div className="mx-auto rounded-[2rem] border-[8px] border-slate-950 bg-slate-950 p-2 shadow-card">
          <div className="rounded-[1.5rem] bg-white p-4">
            <div className="rounded-2xl bg-sky-700 px-4 py-5 text-white">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-sky-100">
                HubOne Learning
              </div>
              <div className="mt-2 text-xl font-semibold">{title}</div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <MetricMiniCard label="Complete" value="84%" sub="Rate" />
              <MetricMiniCard label="Users" value="200" sub="Active" />
              <MetricMiniCard label="Score" value="85" sub="Avg" />
              <MetricMiniCard label="Courses" value="150" sub="Assigned" />
            </div>

            <div className="mt-4 space-y-2">
              {items.map((item, index) => (
                <div key={item} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-xs font-semibold text-sky-700">
                    {index + 1}
                  </div>
                  <span className="text-xs font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Preview sections
          </div>
          <h4 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
            {activeSlide.title}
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
            key={slide.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeIndex === index
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {slide.title}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <GenericPreviewCard title={activeSlide.title} visual={activeSlide.visual} />
      </div>
    </div>
  );
}

function GenericPreviewCard({ title, visual }: { title: string; visual: ServiceVisual }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Preview</div>
        <div className="mt-1 text-xl font-semibold">{title}</div>
      </div>

      <div className="flex min-h-[620px] items-center justify-center">
        <PhoneMock visual={visual} compact />
      </div>
    </div>
  );
}

function MetricMiniCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
      <div className="text-[10px] text-slate-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-950">{value}</div>
      <div className="text-[10px] text-slate-400">{sub}</div>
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
