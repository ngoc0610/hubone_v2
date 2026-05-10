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
  type Service,
  type ServiceVisual
} from "./data/huboneContent";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

const SERVICE_CLIENTS: Record<string, { name: string; logo?: string }[]> = {
  audit: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Unilever" }],
  merchandising: [{ name: "Samsung" }, { name: "LG" }, { name: "Unilever" }],
  posm: [{ name: "Samsung" }, { name: "LG" }, { name: "Panasonic" }],
  sales: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Regional Distributor" }],
  pg: [{ name: "Abbott" }, { name: "L'Oréal" }, { name: "Unilever" }],
  activation: [{ name: "Heineken" }, { name: "Abbott" }, { name: "L'Oréal" }],
  recruitment: [{ name: "Unilever" }, { name: "Samsung" }, { name: "ACACY Internal" }],
  elearning: [
    { name: "Mondelez Kinh Đô", logo: "/assets/logos/mondelez-kinhdo.svg" },
    { name: "Samsung", logo: "/assets/logos/samsung.svg" },
    { name: "LG", logo: "/assets/logos/lg.svg" },
    { name: "Unilever", logo: "/assets/logos/unilever.svg" }
  ],
  census: [{ name: "Heineken" }, { name: "SABECO" }, { name: "Unilever" }],
  hrm: [{ name: "ACACY Internal" }, { name: "Samsung" }, { name: "LG" }],
  "dwh-bi-ai": [{ name: "ACACY Internal" }, { name: "Heineken" }, { name: "Unilever" }]
};

const SERVICE_OVERVIEWS: Record<string, string> = {
  elearning:
    "A learning management system for distributed field teams, helping clients assign courses, track completion, monitor learning quality, and control training readiness across brands, regions, and user groups.",
  audit:
    "A field audit and Perfect Store execution system that helps clients standardize outlet scoring, collect photo evidence, validate field activity, and monitor execution quality through dashboards.",
  merchandising:
    "A merchandising execution system that helps field teams track display quality, facing, stock, POSM condition, and supervisor review across outlets.",
  posm:
    "A POSM rollout system that manages assignment, installation proof, before-after photos, approval workflow, and completion tracking.",
  sales:
    "A Sales Force Automation workflow that supports route planning, outlet visits, sales/order updates, SKU coverage, issue reporting, and KPI visibility.",
  pg:
    "A promoter management system that tracks attendance, consumer approach, trial, sampling, sales, gift redemption, and campaign performance.",
  activation:
    "A campaign execution system for short-term activation programs, helping teams manage outlet assignments, daily reporting, gift tracking, issue escalation, and client reporting.",
  recruitment:
    "A recruitment management workflow that supports hiring request, candidate pipeline, screening, interview, onboarding, and fulfillment visibility.",
  census:
    "A trade census and on-field survey system used to build outlet universe data, capture geolocation, classify channels, and support coverage planning.",
  hrm:
    "A workforce operation system for employee profiles, attendance, contracts, payroll, bonus, compliance, and people operation visibility.",
  "dwh-bi-ai":
    "A data and automation backbone that connects source systems, data warehouse, BI dashboards, AI checking, OCR, alerts, and workflow automation."
};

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
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <SectionTitle
              kicker="Service-first UX"
              title="Choose the operation challenge. See how HubOne supports it."
              body="This section is structured for proposal review: overview first, clients using the solution second, and visual preview sections third."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)] 2xl:grid-cols-[410px_minmax(0,1fr)]">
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
                      <div className="font-semibold">{service.name}</div>
                      <p className={`mt-2 text-sm leading-6 ${currentService.id === service.id ? "text-slate-200" : "text-slate-600"}`}>
                        {service.summary}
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

function getServiceClients(serviceId: string) {
  return SERVICE_CLIENTS[serviceId] ?? [{ name: "Leading FMCG Client" }, { name: "Regional Client" }];
}

function ServiceDetailShowcase({ service }: { service: Service }) {
  const clients = getServiceClients(service.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
      <div className="space-y-5">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="kicker">Selected service</div>
          <h3 className="text-3xl font-semibold tracking-tight">{service.name}</h3>
          <p className="mt-4 text-base leading-7 text-slate-600">{service.summary}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <InfoMiniBlock title="Users" items={service.users.slice(0, 3)} />
            <InfoMiniBlock title="Core systems" items={service.systems.slice(0, 4)} />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Clients using this solution
              </div>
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
    <div className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:bg-white">
      {client.logo && !hasError ? (
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          className="max-h-10 max-w-[120px] object-contain"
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
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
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
      key: "screen1",
      screen: "Screen 01",
      title: "Mobile home",
      description: "",
      type: "real"
    },
    {
      key: "screen2",
      screen: "Screen 02",
      title: "Learner Progress",
      description: "",
      type: "mock",
      items: ["Learner list", "Completion status", "Score result", "Assigned module"]
    },
    {
      key: "screen3",
      screen: "Screen 03",
      title: "Course Library",
      description: "",
      type: "mock",
      items: ["Course category", "Module detail", "Quiz result", "Certificate rule"]
    },
    {
      key: "screen4",
      screen: "Screen 04",
      title: "Manager View",
      description: "",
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
      <div className="flex items-center justify-between gap-3">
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
            â† Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Next â†’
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
            description=""
            items={(activeSlide.items ?? []) as string[]}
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
      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-start">
        <div className="mx-auto overflow-hidden rounded-[2rem] border-[8px] border-slate-950 bg-slate-950 shadow-card">
          {!imageMissing ? (
            <img
              src="/assets/elearning-mobile.jpg"
              alt="E-learning mobile application preview"
              className="h-[560px] w-[264px] object-cover object-top"
              onError={() => setImageMissing(true)}
            />
          ) : (
            <ELearningFallbackPhone />
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <SlideInfoCard title="Daily view" body="Main view for urgent tasks, people, stores, and responsible manager monitoring." />
          <SlideInfoCard title="Action cards" body="Shows repeated issues, attendance gaps, and failed store calls for follow-up." />
          <SlideInfoCard title="Mobile navigation" body="Bottom tabs support home, employee, store, AMM, and end-day flow." />
          <SlideInfoCard title="Proposal usage" body="Use this screen to prove the system already has a practical mobile application interface." />
        </div>
      </div>
    </div>
  );
}

function ELearningFallbackPhone() {
  return (
    <div className="h-[560px] w-[264px] bg-[#fff7e8] p-5">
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
function SlideInfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-sm font-semibold text-slate-950">{title}</div>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}

function PreviewMockCard({
  screen,
  title,
  description,
  items
}: {
  screen: string;
  title: string;
  description: string;
  items: string[];
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{screen}</div>
        <div className="mt-1 text-xl font-semibold">{title}</div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-start">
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

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <SlideInfoCard
              key={item}
              title={item}
              body="This screen can later be replaced by a real screenshot or a more polished UI mockup."
            />
          ))}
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
      <div className="flex items-center justify-between gap-3">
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
            â† Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Next â†’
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

      <div className="flex justify-center">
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

