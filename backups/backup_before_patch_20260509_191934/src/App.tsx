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

const SERVICE_CLIENTS: Record<string, string[]> = {
  audit: ["Heineken", "SABECO", "Unilever"],
  merchandising: ["Samsung", "LG", "Unilever"],
  posm: ["Samsung", "LG", "Panasonic"],
  sales: ["Heineken", "SABECO", "Regional Distributor"],
  pg: ["Abbott", "L'Oréal", "Unilever"],
  activation: ["Heineken", "Abbott", "L'Oréal"],
  recruitment: ["Unilever", "Samsung", "ACACY Internal"],
  elearning: ["Mondelez Kinh Đô", "Samsung", "LG", "Unilever"],
  census: ["Heineken", "SABECO", "Unilever"],
  hrm: ["ACACY Internal", "Samsung", "LG"],
  "dwh-bi-ai": ["ACACY Internal", "Heineken", "Unilever"]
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
          <div className="container-shell">
            <SectionTitle
              kicker="Service-first UX"
              title="Choose the operation challenge. See how HubOne supports it."
              body="Clients usually think by service or business pain point. This section maps each service to users, systems, captured data, business value, and now practical visual proof direction."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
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
                <div className="grid gap-6">
                  <div className="grid gap-8 2xl:grid-cols-[0.86fr_1.14fr]">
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

                    <ServiceShowcasePanel service={currentService} />
                  </div>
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

function getServiceClients(serviceId: string) {
  return SERVICE_CLIENTS[serviceId] ?? ["Leading FMCG Client", "Regional Client"];
}

function ServiceShowcasePanel({ service }: { service: Service }) {
  const clients = getServiceClients(service.id);

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Clients using this solution
            </div>
            <div className="mt-1 text-lg font-semibold">{service.name}</div>
          </div>
          <span className="chip">{clients.length} clients</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {clients.map((client) => (
            <span
              key={client}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                service.id === "elearning"
                  ? "border-sky-200 bg-sky-50 text-sky-800"
                  : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {client}
            </span>
          ))}
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {service.id === "elearning"
            ? "Example view: E-learning is highlighted first to show a real client footprint together with a richer interface preview."
            : "Representative client examples help the viewer understand who is currently using this type of solution."}
        </p>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          {service.id === "elearning" ? (
            <ELearningPhoneMock />
          ) : (
            <PhoneMock visual={service.visual} />
          )}
        </div>

        <div className="space-y-4">
          <PreviewSectionsCard serviceId={service.id} />
          <DashboardSignal visual={service.visual} />
          {service.id === "elearning" ? (
            <ELearningInsightCard clients={clients} />
          ) : (
            <EvidencePanel visual={service.visual} />
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewSectionsCard({ serviceId }: { serviceId: string }) {
  const sections =
    serviceId === "elearning"
      ? ["Overview", "Learner", "Course", "Manager"]
      : ["Overview", "Field App", "Dashboard", "Evidence"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Preview sections
        </div>
        <MonitorSmartphone size={18} className="text-sky-700" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {sections.map((item, index) => (
          <span
            key={item}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              index === 0
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        {serviceId === "elearning"
          ? "This layout shows more than one interface section, so the client can understand the training flow beyond a single static screen."
          : "Use multiple preview sections to make the interface feel more practical and easier to review in a proposal context."}
      </p>
    </div>
  );
}

function ELearningPhoneMock() {
  return (
    <div className="mx-auto w-full max-w-[290px] rounded-[2.2rem] border border-slate-300 bg-slate-900 p-2 shadow-card">
      <div className="overflow-hidden rounded-[1.8rem] bg-white">
        <div className="bg-sky-700 px-4 pb-4 pt-3 text-white">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>9:41</span>
            <span>E-learning</span>
            <span>Live</span>
          </div>
          <div className="mt-3 text-center text-sm font-semibold">Training Performance</div>
        </div>

        <div className="px-3 py-3">
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1">
            <div className="rounded-xl bg-white px-2 py-2 text-center text-[11px] font-semibold text-sky-700 shadow-sm">
              Overview
            </div>
            <div className="rounded-xl px-2 py-2 text-center text-[11px] font-medium text-slate-500">
              Learners
            </div>
            <div className="rounded-xl px-2 py-2 text-center text-[11px] font-medium text-slate-500">
              Manager
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <MetricMiniCard label="Completion" value="400" sub="Total" />
            <MetricMiniCard label="Active" value="200" sub="Users" />
            <MetricMiniCard label="Avg score" value="85" sub="Points" />
            <MetricMiniCard label="Modules" value="150" sub="Assigned" />
          </div>

          <div className="mt-3 rounded-2xl border border-slate-200 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[11px] font-semibold text-slate-700">
                Training effectiveness by module
              </div>
              <div className="text-[10px] text-slate-400">Apr 24</div>
            </div>

            <div className="mt-3 flex h-28 items-end gap-2">
              {[58, 76, 82, 70, 86, 62].map((height, index) => (
                <div key={height + index} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t-lg bg-sky-500/90" style={{ height }} />
                  <div className="text-[9px] text-slate-400">{["U1", "U2", "U3", "U4", "U5", "U6"][index]}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-[11px] leading-5 text-slate-500">
            Example inspired by the real E-learning UI structure for proposal showcase use.
          </div>
        </div>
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

function ELearningInsightCard({ clients }: { clients: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Client fit
        </div>
        <Users size={18} className="text-emerald-600" />
      </div>

      <div className="mt-4 space-y-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-sm font-semibold text-slate-900">Why this works in proposals</div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            It shows who is already using the solution and lets the client see a richer interface story instead of only one mock screen.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {clients.map((client) => (
            <span key={client} className="chip">
              {client}
            </span>
          ))}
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
