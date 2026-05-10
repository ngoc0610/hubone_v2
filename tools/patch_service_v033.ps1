$ErrorActionPreference = "Stop"

$root = "D:\HuboneSpecs"
$appPath = Join-Path $root "src\App.tsx"
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupDir = Join-Path $root "backups\backup_before_service_v033_$timestamp"

if (!(Test-Path $appPath)) {
  throw "Cannot find App.tsx at $appPath"
}

New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
Copy-Item $appPath (Join-Path $backupDir "App.tsx") -Force

$text = Get-Content $appPath -Raw -Encoding UTF8

# --- Ensure logo paths use svg ---
$text = $text -replace "/assets/logos/mondelez-kinhdo\.png", "/assets/logos/mondelez-kinhdo.svg"
$text = $text -replace "/assets/logos/samsung\.png", "/assets/logos/samsung.svg"
$text = $text -replace "/assets/logos/lg\.png", "/assets/logos/lg.svg"
$text = $text -replace "/assets/logos/unilever\.png", "/assets/logos/unilever.svg"

function Replace-FunctionBlock {
  param(
    [string]$Name,
    [string]$NewCode
  )

  $pattern = "function $Name\b[\s\S]*?(?=\r?\nfunction\s+[A-Za-z0-9_]+\s*\(|\r?\nexport default|\z)"
  $script:text = [regex]::Replace($script:text, $pattern, $NewCode.Trim(), 1)
}

$newServiceDetailShowcase = @'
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
'@

$newClientLogoCard = @'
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
'@

$newELearningPreviewGallery = @'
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
            description=""
            items={(activeSlide.items ?? []) as string[]}
          />
        )}
      </div>
    </div>
  );
}
'@

$newELearningImageSlide = @'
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
'@

$newPreviewMockCard = @'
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
'@

$newGenericPreviewGallery = @'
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
'@

$newGenericPreviewCard = @'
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
'@

Replace-FunctionBlock "ServiceDetailShowcase" $newServiceDetailShowcase
Replace-FunctionBlock "ClientLogoCard" $newClientLogoCard
Replace-FunctionBlock "ELearningPreviewGallery" $newELearningPreviewGallery
Replace-FunctionBlock "ELearningImageSlide" $newELearningImageSlide
Replace-FunctionBlock "PreviewMockCard" $newPreviewMockCard
Replace-FunctionBlock "GenericPreviewGallery" $newGenericPreviewGallery
Replace-FunctionBlock "GenericPreviewCard" $newGenericPreviewCard

Set-Content -Path $appPath -Value $text -Encoding UTF8

Write-Host "Patch v0.3.3 applied successfully." -ForegroundColor Green
Write-Host "Backup created at: $backupDir" -ForegroundColor Yellow
Write-Host "Now run: .\go.bat dev" -ForegroundColor Cyan