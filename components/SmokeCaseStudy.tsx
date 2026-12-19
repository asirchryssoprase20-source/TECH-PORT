import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { Photo } from "@/components/ProjectMedia";

type NextProject = { slug: string; name: string };
type SmokeProject = {
  slug: string;
  name: string;
  fullName: string | null;
};

const wrap = "mx-auto max-w-7xl px-5 md:px-10";
const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-[#55D99A]";
const bodyText = "text-base leading-7 text-[#E5EEE8]/85";
const cardClass = "border border-[#254737] bg-[#101B16]";
const borderClass = "border-[#1E3A2D]";

function CaseSection({
  id,
  index,
  title,
  children,
  className = "bg-[#080D0B]",
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t ${borderClass} py-14 md:py-20 ${className}`}>
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <header className="lg:col-span-3">
            <p className={eyebrow}>{index}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#B5F5CF] md:text-4xl">
              {title}
            </h2>
          </header>
          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}

function StatusBadge({
  label,
  tone = "implemented",
}: {
  label: string;
  tone?: "implemented" | "optional" | "planned";
}) {
  const toneClass =
    tone === "implemented"
      ? "border-[#55D99A]/45 text-[#55D99A]"
      : tone === "optional"
        ? "border-dashed border-[#D9A441]/70 text-[#D9A441]"
        : "border-dashed border-[#82958A]/70 text-[#82958A]";

  return (
    <span
      className={`shrink-0 border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.13em] ${toneClass}`}
    >
      {label}
    </span>
  );
}

function StageBox({
  title,
  subtitle,
  tone = "default",
}: {
  title: string;
  subtitle?: string;
  tone?: "default" | "accent" | "optional" | "muted";
}) {
  const toneClass = {
    default: "border-[#2A5140] bg-[#101B16] text-[#E5EEE8]",
    accent: "border-[#168653] bg-[#168653] text-[#F4FFF9]",
    optional: "border-dashed border-[#D9A441]/70 bg-[#111913] text-[#E5EEE8]",
    muted: "border-dashed border-[#3B5145] bg-[#0C1410] text-[#C6D4CB]",
  }[tone];

  const subtitleClass =
    tone === "accent"
      ? "text-[#F4FFF9]/75"
      : tone === "optional"
        ? "text-[#C6B37C]"
        : "text-[#82958A]";

  return (
    <div className={`flex min-w-0 flex-col justify-center border px-2.5 py-3 text-center sm:px-3 ${toneClass}`}>
      <p className="font-display text-[10px] font-semibold uppercase leading-4 tracking-[0.08em] sm:text-[11px]">
        {title}
      </p>
      {subtitle && <p className={`mt-1 text-[9px] leading-4 sm:text-[10px] ${subtitleClass}`}>{subtitle}</p>}
    </div>
  );
}

function StageArrow({ verticalOnMobile = false }: { verticalOnMobile?: boolean }) {
  return (
    <ArrowRight
      size={18}
      className={`mx-auto shrink-0 text-[#55D99A] ${verticalOnMobile ? "rotate-90 sm:rotate-0" : ""}`}
      aria-hidden="true"
    />
  );
}

function DownConnector({
  label,
  tone = "solid",
}: {
  label?: string;
  tone?: "solid" | "optional";
}) {
  const toneClass = tone === "optional" ? "text-[#D9A441]" : "text-[#55D99A]";
  return (
    <div className={`flex flex-col items-center gap-1 py-1.5 ${toneClass}`}>
      {label && (
        <span className="text-center text-[10px] font-medium uppercase leading-4 tracking-[0.1em] text-[#82958A]">
          {label}
        </span>
      )}
      <ArrowDown size={18} aria-hidden="true" />
    </div>
  );
}

function LegendItem({
  swatchClass,
  label,
}: {
  swatchClass: string;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-3 w-3 border ${swatchClass}`} aria-hidden="true" />
      {label}
    </span>
  );
}

function ArchitectureCard({
  title,
  role,
  badge,
  tone = "implemented",
  className = "",
}: {
  title: string;
  role: string;
  badge: string;
  tone?: "implemented" | "optional" | "planned";
  className?: string;
}) {
  const cardTone =
    tone === "implemented"
      ? "border border-[#2A5140] bg-[#101B16]"
      : tone === "optional"
        ? "border border-dashed border-[#D9A441]/60 bg-[#111913]"
        : "border border-dashed border-[#3B5145] bg-[#0C1410]";

  return (
    <div className={`p-4 ${cardTone} ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-display text-sm font-semibold leading-5 text-[#B5F5CF]">{title}</p>
        <StatusBadge label={badge} tone={tone} />
      </div>
      <p className="mt-2 text-xs leading-5 text-[#B7C7BD]">{role}</p>
    </div>
  );
}

const objectives = [
  "Build a local-first desktop assistant that runs as a native window and needs no account, cloud service or remote AI provider for its core features.",
  "Keep tasks, notes and assistant chat history in a simple local SQLite database with predictable CRUD operations and no external server.",
  "Deliver built-in offline skills for tasks, notes, live system status, time and date, help, and arithmetic, including skills that can change application state.",
  "Report system telemetry honestly: delta-based CPU load, usable versus physically installed RAM, storage aggregated across fixed drives, and session screen time kept distinct from system uptime.",
  "Add lightweight self-care that trims only SMOKE's own memory footprint and optimises its SQLite database without closing other applications or touching user files.",
  "Present the whole workspace in a coherent Emerald Obsidian interface and expose the same core capabilities through a terminal mode for low-overhead use and headless checks.",
  "Keep optional local-model support additive: detect a compatible local server if present, include the user's open tasks and notes as context, and fall back cleanly when no model is available.",
];

const stack = [
  {
    name: "Python",
    version: "3.11+ · tested on 3.14 (Windows 11)",
    role: "Application runtime for the desktop launcher, terminal REPL, assistant, telemetry service and SQLite store.",
    where: "pyproject.toml · smoke/",
    tone: "implemented" as const,
  },
  {
    name: "PySide6",
    version: ">= 6.7",
    role: "Native desktop window, Qt WebEngine view and QWebChannel bridge. PySide6 supplies the Qt WebEngine, WebChannel and Widgets modules used by the shell.",
    where: "requirements.txt · smoke/ui/window.py",
    tone: "implemented" as const,
  },
  {
    name: "Qt WebEngine + QWebChannel",
    version: "via PySide6",
    role: "Renders the bundled local HTML/CSS/JS interface and exposes explicit bridge slots and signals to JavaScript without a web server.",
    where: "smoke/ui/window.py · smoke/ui/bridge.py · smoke/web/app.js",
    tone: "implemented" as const,
  },
  {
    name: "SQLite",
    version: "Python standard-library sqlite3",
    role: "Persists tasks, notes and chat messages in ~/.smoke/smoke.db. Uses one short-lived connection per operation and periodic PRAGMA optimize.",
    where: "smoke/database/store.py",
    tone: "implemented" as const,
  },
  {
    name: "psutil",
    version: ">= 5.9",
    role: "Live CPU, memory, fixed-drive storage, process count and optional battery readings. Telemetry degrades to an unavailable state if psutil is missing.",
    where: "requirements.txt · smoke/core/telemetry.py",
    tone: "implemented" as const,
  },
  {
    name: "HTML · CSS · JavaScript",
    version: "Vanilla UI · no frontend framework",
    role: "Four-view interface, state handling, chat rendering, focus timer and telemetry cards; talks to Python only through the bridge object.",
    where: "smoke/web/index.html · app.js · input.css · app.css",
    tone: "implemented" as const,
  },
  {
    name: "Tailwind CSS v4",
    version: "@tailwindcss/cli ^4.3.5 · Node.js 20+ only to rebuild CSS",
    role: "Emerald Obsidian design tokens and component styling compiled into app.css. The built stylesheet is committed, so Node is not needed to run SMOKE.",
    where: "smoke/web/input.css · package.json",
    tone: "implemented" as const,
  },
  {
    name: "ctypes / Windows APIs",
    version: "Windows-only enhancements",
    role: "Physically installed RAM, monotonic uptime via GetTickCount64, interactive logon session time via WTS APIs, and EmptyWorkingSet for SMOKE's own process.",
    where: "smoke/core/telemetry.py",
    tone: "implemented" as const,
  },
  {
    name: "Ollama-compatible local HTTP API",
    version: "Optional · default http://127.0.0.1:11434",
    role: "Open-ended chat fallback using Python's standard-library urllib.request against /api/tags and /api/chat. The server and models are external and not bundled.",
    where: "smoke/core/assistant.py · smoke/config.py",
    tone: "optional" as const,
  },
];

const implementedFeatures = [
  {
    title: "Local desktop dashboard",
    body: "Overview greets the current OS user, shows the live clock and date, and combines CPU, RAM and screen-time cards, an auto-care readout, a task preview, quick actions and a focus timer in one window.",
  },
  {
    title: "SQLite task board",
    body: "Add a task (up to 300 characters), complete or reopen it, delete it, filter All / Open / Done and clear completed tasks. Every change is stored in SQLite and reflected in the sidebar badge and overview preview.",
  },
  {
    title: "Quick-capture notes",
    body: "Save a note with an optional title; when the title is omitted SMOKE derives one from the first seven words of the body. List saved notes and delete them, with counts and local-storage labelling in the Notes view.",
  },
  {
    title: "Built-in offline skills",
    body: "Phrase and pattern routing handles tasks, notes, live system status, time and date, greetings, help and small talk. Task and note skills can create, complete, delete or clear data directly in the app.",
  },
  {
    title: "Safe arithmetic parser",
    body: "SMOKE evaluates math through Python's ast module with a whitelist of numeric operators instead of eval(). It supports + - * / // % **, parentheses and unary signs, caps exponents at 100 and rejects non-finite results.",
  },
  {
    title: "Persistent chat history",
    body: "User and assistant messages, including the reply source (builtin or ollama), are saved in SQLite. The latest 80 messages are restored on launch; Refresh reloads the history and Clear chat empties it.",
  },
  {
    title: "Honest live telemetry",
    body: "CPU comes from psutil.cpu_times() deltas with a minimum sampling window; RAM separates usable from physically installed memory; storage aggregates fixed drives; uptime, session screen time, process count and battery status are reported only from real OS data.",
  },
  {
    title: "Scoped auto-care engine",
    body: "A rolling 90-sample history feeds CPU/RAM averages and a 0-100 health score. SMOKE trims only its own working set on a 300-second routine or under pressure, and runs SQLite PRAGMA optimize every 300 seconds. It never kills other apps or deletes user files.",
  },
  {
    title: "Focus timer",
    body: "25, 15 and 5-minute presets with Start, Pause, Reset, progress ring, state label (Ready / Focusing / Paused / Complete) and a completion toast. Runs in the UI layer without extra dependencies.",
  },
  {
    title: "Desktop and text modes",
    body: "python -m smoke opens the PySide6 window; python -m smoke --text starts a terminal REPL with help, tasks, add/done/undo/del/clear, notes, note/delnote, status, chat, clear chat and exit commands. --version prints 0.2.0.",
  },
  {
    title: "Emerald Obsidian interface",
    body: "Eight colour tokens, a custom orbital emerald orb with an S monogram, consistent glass-style panels, four views, empty states, toast notifications and an explicit engine-status card.",
  },
  {
    title: "Explicit model-status feedback",
    body: "The sidebar and Assistant header show whether SMOKE is running on built-in skills (Ready offline) or has detected a local model (model name), and each assistant reply is labelled with its source.",
  },
];

const screenshots = [
  {
    src: "/images/smoke-overview.webp",
    width: 1919,
    height: 1008,
    title: "Overview",
    alt: "SMOKE desktop app Overview view showing the greeting Still up, User, CPU load 100%, Memory 86%, Screen time 2h 41m, an empty Today's tasks board and a 25-minute Focus timer.",
    caption:
      "Live CPU, RAM and screen-time cards, system health and auto-care status, today's task board, quick actions and the focus timer in one local command center.",
  },
  {
    src: "/images/smoke-tasks.webp",
    width: 1919,
    height: 1002,
    title: "Tasks",
    alt: "SMOKE Tasks view with All, Open and Done filters, Clear done button, an input field asking What needs to get done, and an empty Your task list is clear state.",
    caption:
      "The task board with All / Open / Done filters, a quick-add field, Clear done action and an empty state that points to the assistant for task entry.",
  },
  {
    src: "/images/smoke-assistant.webp",
    width: 1919,
    height: 1004,
    title: "Assistant",
    alt: "SMOKE Assistant view showing the Built-in skills badge, Refresh and Clear chat buttons, task, note, system and math chips, suggested prompts and a Message SMOKE composer.",
    caption:
      "The Assistant view with the Built-in skills / Ready offline badge, suggested prompts, skill chips and message composer. No local model was detected at capture time.",
  },
  {
    src: "/images/smoke-notes.webp",
    width: 1919,
    height: 1007,
    title: "Notes",
    alt: "SMOKE Notes view with a New note form containing optional title and body fields, Save note button, Saved notes count of zero and a Stored locally label.",
    caption:
      "The quick-capture notes form beside the saved-notes area, with the local SQLite storage indicator and empty state.",
  },
];

const decisions = [
  {
    title: "Offline-first routing before optional AI",
    body: "Assistant.handle() resolves deterministic built-in skills before any model call. The local model is consulted only for unmatched input, and model failures are caught and explained rather than breaking the reply flow.",
    result: "Core actions stay predictable and usable with no model server running; AI remains an optional fallback.",
  },
  {
    title: "Safe expression evaluation, not eval()",
    body: "Math replies parse the expression with ast.parse(mode='eval') and walk only approved nodes: numeric constants, unary signs and a fixed binary-operator table. Exponents above 100, non-finite results and expressions longer than 120 characters are rejected.",
    result: "Arithmetic is available offline without executing arbitrary Python from chat input.",
  },
  {
    title: "Short-lived SQLite connections per operation",
    body: "The store opens and closes a connection for each operation with a five-second timeout. Its module notes this keeps it safe to call from the Qt main thread and assistant worker threads. Schema creation runs at startup and adds a created_at column to older task tables when needed.",
    result: "No shared long-lived connection crosses threads; tasks, notes and messages share one understandable local database.",
  },
  {
    title: "Worker threads keep the Qt event loop responsive",
    body: "Chat replies run on a daemon thread named smoke-reply; model checks run on smoke-model-check with a busy guard. Results return to JavaScript as bridge signals, and telemetry pushes via a Qt timer instead of blocking the UI.",
    result: "Slow HTTP timeouts from a local model or a missing server do not freeze the desktop window.",
  },
  {
    title: "Honest telemetry rather than plausible numbers",
    body: "CPU readings ignore sampling windows below 0.2 seconds to avoid bogus spikes. RAM distinguishes usable memory from physically installed memory, storage sums fixed drives, uptime uses the monotonic Windows tick counter where available, and screen time reads the current logon session. Temperature is intentionally omitted rather than invented.",
    result: "Every displayed metric maps to an OS measurement; when psutil is absent the UI reports unavailable instead of fabricating values.",
  },
  {
    title: "Self-care limited to SMOKE's own footprint",
    body: "The care engine keeps bounded rolling averages, computes health as 100 minus weighted CPU, RAM and disk load, and trims SMOKE's working set with gc.collect() plus EmptyWorkingSet on its own process. Routine care runs every 300 seconds; pressure care triggers at 88% RAM or 92% CPU with a 120-second cooldown.",
    result: "Maintenance is transparent and bounded to SMOKE's process and database; no user process or file is touched.",
  },
  {
    title: "Local UI over QWebChannel, not a web server",
    body: "Qt WebEngine loads the committed smoke/web/index.html directly and binds Python through an explicit SmokeBridge object registered as 'smoke' on QWebChannel. The Tailwind-built app.css is committed, so Node is only needed when editing styles.",
    result: "A smaller local surface with no account system or listening web server; the same Python core also powers terminal mode.",
  },
];

const limitations = [
  {
    title: "Built-in skills are command patterns, not general reasoning",
    body: "Without a local model, unmatched questions receive a fixed guidance reply listing what SMOKE can do offline. Task and note commands use regex and phrase sets, so unusual wording can miss an intent that a person would understand.",
  },
  {
    title: "Optional local model is external and non-streaming",
    body: "Open-ended chat requires a separately installed Ollama-compatible server with at least one non-embedding chat model. Responses depend entirely on the installed model, and the request uses stream: false with a 120-second timeout, so the UI shows a thinking state until the full reply arrives.",
  },
  {
    title: "Advanced telemetry is Windows-enhanced",
    body: "Physically installed RAM, monotonic uptime, logon-session screen time and working-set trimming rely on Windows APIs. Other platforms fall back to psutil or generic values, and memory trimming returns false after garbage collection on non-Windows systems, so telemetry parity is not uniform.",
  },
  {
    title: "No temperature sensor or persisted telemetry history",
    body: "Temperature is not collected because Windows does not expose it through psutil in this implementation. Telemetry is displayed live and pushed every two seconds; the current source has no historical charts, logging of samples or export of telemetry data.",
  },
  {
    title: "Single local database with no sync or export tools",
    body: "All user data lives in ~/.smoke/smoke.db (or SMOKE_DATA_DIR). There is no built-in backup, import/export, encryption at rest or cloud sync, so protecting or moving the database is left to the user and operating system.",
  },
  {
    title: "Minimal task, note and memory models",
    body: "Tasks store only a title, done flag and creation time, with no due date, priority or search. Notes are plain text with add/list/delete only, with no edit or full-text search. Assistant memory is persisted tasks, notes and chat history; no embedding index, vector search or RAG pipeline is implemented.",
  },
  {
    title: "Bounded context and input lengths",
    body: "The UI loads the latest 80 messages, the local model receives the last 10 messages with up to 20 open tasks and 8 notes, and limits are enforced in code: 4,000 characters per chat message, 300 per task title, 160 per note title and 8,000 per note body.",
  },
];

const futureItems = [
  {
    title: "Package standalone builds",
    body: "Bundle Python, PySide6 and Qt WebEngine into installers for Windows, macOS and Linux so SMOKE can launch without a manually created virtual environment. The current repository is a source project with pyproject.toml, not a packaged installer.",
  },
  {
    title: "Commit an automated test suite",
    body: "Add repeatable tests for Store CRUD and schema migration, Assistant command routing and safe math, telemetry fallbacks, and bridge event flows. The source tree currently contains no test files, although the README describes end-to-end verification notes.",
  },
  {
    title: "Deepen note and task workflows",
    body: "Support editing existing notes, searching or filtering notes and tasks, and optional metadata such as tags or due dates, while keeping schema changes lightweight and compatible with the existing SQLite store.",
  },
  {
    title: "Improve local-model controls",
    body: "Let users choose among detected Ollama models from the interface, surface model prerequisites clearly, and stream responses instead of waiting for a single non-streaming reply. Built-in skills should remain the dependable fallback.",
  },
  {
    title: "Cross-platform telemetry parity",
    body: "Provide equivalent native implementations or clearly documented fallbacks for installed RAM, session time and working-set trimming outside Windows, and add an optional temperature provider only where the operating system exposes one.",
  },
  {
    title: "Local backup, export and import",
    body: "Offer JSON or Markdown export and restore for tasks, notes and chat history, and a simple database backup action, without introducing an account or cloud dependency.",
  },
  {
    title: "Optional local voice interface",
    body: "Explore local speech-to-text and text-to-speech adapters as optional add-ons. Voice input and output are explicitly absent today, and any future implementation should remain local-first rather than becoming a default dependency.",
  },
];

const summaryFacts = [
  { label: "Release", value: "v0.2.0" },
  { label: "Core stack", value: "Python 3.11+ · PySide6 · SQLite" },
  { label: "Local data", value: "~/.smoke/smoke.db" },
  { label: "Modes", value: "Desktop window + terminal REPL" },
];

function FactCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={`p-4 ${cardClass}`}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#82958A]">{label}</p>
      <div className="mt-2 text-sm leading-6 text-[#E5EEE8]">{children}</div>
    </div>
  );
}

export default function SmokeCaseStudy({ project, next }: { project: SmokeProject; next: NextProject | null }) {
  return (
    <main id="main" className="bg-[#080D0B] pt-14 text-[#E5EEE8]">
      <header className="on-dark relative overflow-hidden bg-[#080D0B] pb-16 pt-12 text-[#E5EEE8] md:pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#1E3A2D]" aria-hidden="true" />
        <div className={wrap}>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#B5F5CF] underline decoration-[#55D99A]/50 underline-offset-4 hover:text-[#55D99A]"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#55D99A]">
                Artificial Intelligence / Python Application
              </p>
              <h1 className="mt-4 font-display text-[clamp(4.2rem,12vw,10rem)] font-semibold leading-[0.88] tracking-tighter text-[#B5F5CF]">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-[#B5F5CF]/90 md:text-3xl">
                Personal AI Assistant
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#E5EEE8]/85">
                SMOKE is a completed local-first desktop assistant built with Python, PySide6 and SQLite. It brings tasks,
                notes, chat history and live system telemetry into one native window, with built-in offline skills and an
                optional local Ollama model path for open-ended questions.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Verified technologies">
                {["Python", "PySide6", "Qt WebEngine", "SQLite", "psutil", "Tailwind CSS v4"].map((tech) => (
                  <li
                    key={tech}
                    className="border border-[#2A5140] bg-[#101B16] px-2.5 py-1 text-xs font-medium text-[#B5F5CF]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-[#244737] pt-6 sm:grid-cols-3">
                <div>
                  <dt className={eyebrow}>Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2 font-medium text-[#E5EEE8]">
                    <CheckCircle2 size={16} className="shrink-0 text-[#55D99A]" aria-hidden="true" /> Completed
                  </dd>
                </div>
                <div>
                  <dt className={eyebrow}>Category</dt>
                  <dd className="mt-1.5 text-[#E5EEE8]">Artificial Intelligence / Python Application</dd>
                </div>
                <div>
                  <dt className={eyebrow}>Version</dt>
                  <dd className="mt-1.5 text-[#E5EEE8]">v0.2.0 · local desktop + text mode</dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-5">
              <figure>
                <Photo
                  path="/images/smoke-overview.webp"
                  alt="SMOKE desktop app Overview view with live CPU, memory and screen-time telemetry, an empty task board and a 25-minute focus timer"
                  priority
                  w={1919}
                  h={1008}
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="h-auto w-full rounded-lg border border-[#2A5140]"
                />
                <figcaption className="mt-3 text-sm leading-6 text-[#82958A]">
                  SMOKE v0.2.0 Overview - live telemetry, local task board and focus timer. Captured with built-in skills
                  active and no local model detected.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </header>

      <CaseSection id="overview" index="01 / Overview" title="Project Overview" className="bg-[#080D0B]">
        <div className="space-y-5 text-lg leading-8 text-[#E5EEE8]/85">
          <p className="font-serif text-2xl italic leading-snug text-[#B5F5CF] md:text-3xl">
            A personal intelligence layer that stays on the machine.
          </p>
          <p>
            SMOKE (version 0.2.0) is a local-first personal desktop assistant for Windows, macOS and Linux. It runs as a
            native PySide6 window hosting a bundled HTML/CSS/JavaScript interface in Qt WebEngine, with Python services
            behind a QWebChannel bridge. SQLite keeps tasks, notes and chat history under{" "}
            <code className="rounded bg-[#14251C] px-1.5 py-0.5 font-mono text-[0.85em] text-[#B5F5CF]">
              ~/.smoke/smoke.db
            </code>
            , while psutil and native OS calls supply live system telemetry.
          </p>
          <p>
            Built-in skills handle tasks, notes, system status, time and date, help and arithmetic entirely on the local
            machine. If an Ollama-compatible server is running on{" "}
            <code className="rounded bg-[#14251C] px-1.5 py-0.5 font-mono text-[0.85em] text-[#B5F5CF]">
              127.0.0.1:11434
            </code>
            , open-ended prompts can fall back to a local model with the user&apos;s open tasks and recent notes as context;
            without one, SMOKE stays on its built-in skills. There is no account, no cloud service and no required external AI
            provider.
          </p>
        </div>
        <dl className="mt-8 grid gap-4 border-y border-[#244737] py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className={eyebrow}>Runtime</dt>
            <dd className="mt-1.5 font-medium text-[#B5F5CF]">Python 3.11+ · PySide6</dd>
          </div>
          <div>
            <dt className={eyebrow}>Interface</dt>
            <dd className="mt-1.5 font-medium text-[#B5F5CF]">Qt WebEngine + local web UI</dd>
          </div>
          <div>
            <dt className={eyebrow}>Storage</dt>
            <dd className="mt-1.5 font-medium text-[#B5F5CF]">SQLite · tasks, notes, messages</dd>
          </div>
          <div>
            <dt className={eyebrow}>Modes</dt>
            <dd className="mt-1.5 font-medium text-[#B5F5CF]">Desktop window · --text REPL</dd>
          </div>
        </dl>
      </CaseSection>

      <CaseSection
        id="problem-statement"
        index="02 / Motivation"
        title="Problem Statement"
        className="bg-[#0B1410]"
      >
        <div className="space-y-5 text-lg leading-8 text-[#E5EEE8]/85">
          <p>
            Everyday personal tools are fragmented. Tasks sit in one app, quick notes in another, system information in a
            separate monitor, and an assistant in a browser tab. Cloud assistants add account requirements and send personal
            context off the device, while some local AI setups assume a model server and heavy hardware before basic utilities
            work at all.
          </p>
          <p>
            System dashboards also tend to blur important distinctions: usable memory versus physically installed RAM, a
            single drive versus all fixed storage, or session screen time versus uptime since boot. A local assistant should be
            honest about what it measures and transparent about what it does not know.
          </p>
          <p>
            SMOKE addresses that gap with a modest, local-first desktop workspace: tasks, notes, chat history and live system
            telemetry in one native window, useful offline skills that work without any model, and an optional local-model
            path that is additive rather than required. Its maintenance routines are deliberately limited to SMOKE&apos;s own
            memory and database.
          </p>
        </div>
      </CaseSection>

      <CaseSection id="objectives" index="03 / Goals" title="Project Objectives" className="bg-[#080D0B]">
        <ol className="divide-y divide-[#1E3A2D] border-y border-[#1E3A2D]">
          {objectives.map((objective, i) => (
            <li key={objective} className="grid gap-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
              <span className="font-serif text-xl italic text-[#55D99A]">{String(i + 1).padStart(2, "0")}</span>
              <p className="leading-7 text-[#E5EEE8]/85">{objective}</p>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection
        id="system-architecture"
        index="04 / Architecture"
        title="System Architecture"
        className="bg-[#0B1410]"
      >
        <p className={bodyText}>
          A conceptual view of SMOKE&apos;s modules as they exist in the source. It separates what is implemented and
          verified from the optional local-model path and from features that are only planned.
        </p>

        <div className="mt-6 border border-[#244737] bg-[#0A120E] p-4 sm:p-6 md:p-7">
          <div className="flex flex-col gap-4 border-b border-[#1E3A2D] pb-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className={eyebrow}>Conceptual architecture</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#82958A]">
                Module names mirror the SMOKE repository. Arrows show request and event flow, not physical deployment.
              </p>
            </div>
            <p className="w-fit border border-[#55D99A]/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#55D99A]">
              Conceptual - not a physical deployment
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px] leading-5 text-[#B7C7BD]">
            <LegendItem
              swatchClass="border-solid border-[#55D99A] bg-[#168653]"
              label="Implemented and verified in source"
            />
            <LegendItem
              swatchClass="border-dashed border-[#D9A441] bg-[#111913]"
              label="Optional / experimental path"
            />
            <LegendItem
              swatchClass="border-dashed border-[#82958A] bg-[#0C1410]"
              label="Planned / not implemented"
            />
          </div>

          <div className="mt-6">
            <div className="grid gap-3 md:grid-cols-2">
              <ArchitectureCard
                title="Desktop UI"
                role="smoke/web/index.html + app.js + app.css rendered in Qt WebEngine. Four views: Overview, Tasks, Assistant, Notes."
                badge="Implemented"
              />
              <ArchitectureCard
                title="Text Mode"
                role="python -m smoke --text runs a terminal REPL over the same Store, Assistant and TelemetryService."
                badge="Implemented"
              />
            </div>

            <DownConnector label="QWebChannel methods and signals (desktop) · direct core calls (text)" />

            <ArchitectureCard
              title="SmokeBridge"
              role="smoke/ui/bridge.py - exposes profile, tasks, notes, messages, telemetry and model status; runs reply and model-check worker threads; schedules 2 s telemetry pushes, 15 s model checks and 300 s SQLite PRAGMA optimize."
              badge="Implemented"
              className="w-full"
            />

            <DownConnector label="Python method calls and emitted signals" />

            <div className="grid items-stretch gap-4 md:grid-cols-3">
              <div className="flex flex-col">
                <ArchitectureCard
                  title="Assistant"
                  role="smoke/core/assistant.py - built-in phrase and regex skills, safe AST math evaluator and optional Ollama client."
                  badge="Implemented"
                />
                <DownConnector label="fallback when no built-in match" tone="optional" />
                <ArchitectureCard
                  title="Local Ollama-compatible server"
                  role="Default http://127.0.0.1:11434 - checked via /api/tags every 15 s, used via /api/chat only when a chat model is available. Not bundled; skipped when absent."
                  badge="Optional / experimental"
                  tone="optional"
                  className="flex-1"
                />
              </div>

              <div className="flex flex-col">
                <ArchitectureCard
                  title="TelemetryService + _CareEngine"
                  role="smoke/core/telemetry.py - delta-based CPU sampling, RAM usable/installed, fixed-drive storage, processes, uptime, screen time, health score and own-process memory trim."
                  badge="Implemented"
                />
                <DownConnector label="reads OS measurements" />
                <ArchitectureCard
                  title="psutil + native OS APIs"
                  role="psutil for CPU times, memory, disks, processes and battery; Windows ctypes / WTS APIs for installed RAM, monotonic uptime, session time and EmptyWorkingSet."
                  badge="Implemented"
                  className="flex-1"
                />
              </div>

              <div className="flex flex-col">
                <ArchitectureCard
                  title="Store"
                  role="smoke/database/store.py - CRUD for tasks, notes and messages; schema initialisation, message limits, statistics and PRAGMA optimize."
                  badge="Implemented"
                />
                <DownConnector label="sqlite3 · short-lived connections" />
                <ArchitectureCard
                  title="SQLite database"
                  role="~/.smoke/smoke.db (override with SMOKE_DATA_DIR) - tables: tasks, notes, messages."
                  badge="Implemented"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="mt-5 border border-dashed border-[#3B5145] bg-[#0C1410] p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-display text-sm font-semibold leading-5 text-[#C6D4CB]">Future modules</p>
                <StatusBadge label="Planned / not implemented" tone="planned" />
              </div>
              <p className="mt-2 text-xs leading-5 text-[#82958A]">
                Voice input/output, cloud sync, temperature sensing, backup/export and standalone packaging are not part of
                this build. They are shown here only to mark the boundary of the completed architecture.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-[#82958A]">
          Scope note: the diagram is conceptual and derived from the repository structure. The desktop UI reaches Python
          only through QWebChannel, while text mode calls the same Python classes directly. The optional local-model box is
          the only path that uses HTTP, and it targets the loopback address by default; no cloud endpoint is implemented.
        </p>
      </CaseSection>

      <CaseSection id="how-smoke-works" index="05 / Working Principle" title="How SMOKE Works" className="bg-[#080D0B]">
        <p className={bodyText}>
          Five functional stages trace a request from launch through command routing, optional local-model fallback,
          persistence and live telemetry. The diagrams are conceptual illustrations built from the implemented modules, not
          screenshots of the app or hardware schematics.
        </p>

        <div className="mt-8">
          {[
            {
              number: "01",
              title: "Launch & Local Bootstrap",
              body: "SMOKE starts from python -m smoke (or --text for terminal mode). In desktop mode, SmokeWindow creates a QWebEngineView, registers a SmokeBridge object named 'smoke' on a QWebChannel and loads the local smoke/web/index.html bundle. The bridge opens ~/.smoke/smoke.db (or SMOKE_DATA_DIR), starts background checks for model status, and schedules timers for live telemetry (2 s), model polling (15 s) and SQLite maintenance (300 s). Initial profile, tasks, notes, messages, model state and telemetry are requested from Python and rendered by app.js. Text mode skips Qt and calls the same core classes directly.",
              visual: (
                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
                  <StageBox title="python -m smoke" subtitle="desktop window or --text" />
                  <StageArrow />
                  <StageBox title="SmokeWindow + Bridge" subtitle="local UI, SQLite, timers" tone="accent" />
                </div>
              ),
            },
            {
              number: "02",
              title: "Input & Intent Routing",
              body: "In the web UI, forms and controls call explicit bridge methods: task forms add and toggle items, note forms save entries, and the assistant composer sends chat text. For chat, SmokeBridge.send_message() checks the 4,000-character limit, stores the user message in SQLite and starts a background thread so the UI never blocks while a reply is generated. Assistant.handle() strips an optional wake word such as 'hey SMOKE', normalizes the text and tests built-in handlers in order: help and greetings, time and date, system status, task commands, note commands and math. Only an unmatched message reaches the fallback step.",
              visual: (
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <StageBox title="User Input" subtitle="forms · controls · chat · CLI" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="Assistant Router" subtitle="wake word · normalization" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="Intent Check" subtitle="built-in handlers first" tone="accent" />
                  </div>
                </div>
              ),
            },
            {
              number: "03",
              title: "Built-in Skills or Optional Local Model",
              body: "Built-in skills are deterministic Python handlers that can change application state. Task commands add, list, complete, delete or clear completed tasks; note commands save, list or delete notes; system status calls TelemetryService.summary(); arithmetic is evaluated with a safe AST walker that accepts numeric constants and a fixed operator set, caps exponents and rejects non-finite results. For unmatched input, SMOKE checks an optional local Ollama-compatible server. If available, it sends /api/chat a system prompt with the current date/time, up to 20 open tasks, 8 notes and the last 10 messages. If unavailable or if the model fails, SMOKE returns an offline guidance reply.",
              visual: (
                <div className="space-y-2.5">
                  <StageBox
                    title="Built-in Skills"
                    subtitle="tasks · notes · system status · time · math"
                    tone="accent"
                  />
                  <div className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.1em] text-[#82958A]">
                    <span className="h-px flex-1 bg-[#244737]" />
                    only if unmatched
                    <span className="h-px flex-1 bg-[#244737]" />
                  </div>
                  <StageBox
                    title="Optional Local Model"
                    subtitle="Ollama-compatible server, only when detected"
                    tone="optional"
                  />
                </div>
              ),
            },
            {
              number: "04",
              title: "Persistence & Bridge Sync",
              body: "Changes are persisted through Store, which opens a short-lived SQLite connection per operation and writes to the tasks, notes or messages table. On the assistant worker thread, the reply and its source (builtin or ollama) are saved, then the bridge emits replyReady; it also emits dataChanged for affected domains and modelStatusChanged when a status check returns. app.js consumes these signals to append the reply, refresh task or note lists, update the model badge and labels, show a toast and return focus to the composer. On launch, the latest 80 stored messages are restored, with Refresh and Clear chat available in the Assistant view.",
              visual: (
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <StageBox title="Store" subtitle="SQLite tables" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="Bridge Signals" subtitle="replyReady · dataChanged" tone="accent" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="UI Refresh" subtitle="chat · lists · badges · toasts" />
                  </div>
                </div>
              ),
            },
            {
              number: "05",
              title: "Live Telemetry & Scoped Auto-care",
              body: "A separate Qt timer pushes a telemetry sample every two seconds. CPU is derived from psutil.cpu_times() deltas with a minimum sampling window to avoid spikes; RAM reports both usable memory and physically installed memory; storage aggregates fixed drives; process count, battery (if exposed), boot uptime and logon-session screen time come from psutil and native OS calls. _CareEngine keeps rolling averages and computes a 0-100 health score from CPU, RAM and disk load. It trims only SMOKE's own working set on a 300-second routine or after pressure reaches 88% RAM or 92% CPU, with a 120-second cooldown. The bridge also runs SQLite PRAGMA optimize every 300 seconds, and the UI displays the latest sample and care status.",
              visual: (
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <StageBox title="Live Sample" subtitle="CPU · RAM · disk · time" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="Care Engine" subtitle="averages · health score" tone="accent" />
                  </div>
                  <StageArrow verticalOnMobile />
                  <div className="min-w-0 flex-1">
                    <StageBox title="Self-care" subtitle="own memory · DB optimize" />
                  </div>
                </div>
              ),
            },
          ].map((stage, i, stages) => (
            <div key={stage.number}>
              <article className="grid gap-6 md:grid-cols-12 md:items-center">
                <div
                  className="border border-[#254737] bg-[#0B1410] md:col-span-5"
                  aria-label={`Stage ${stage.number} conceptual diagram: ${stage.title}`}
                >
                  <div className="flex items-center justify-between border-b border-[#1E3A2D] px-4 py-2.5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#55D99A]">
                      Stage {stage.number} - Diagram
                    </span>
                    <span className="text-[11px] text-[#82958A]">Conceptual</span>
                  </div>
                  <div className="bg-[#080D0B] p-4 sm:p-5">{stage.visual}</div>
                </div>
                <div className="md:col-span-7">
                  <p className={eyebrow}>Stage {stage.number}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#B5F5CF] md:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[#E5EEE8]/85">{stage.body}</p>
                </div>
              </article>
              {i < stages.length - 1 && (
                <div className="flex items-center justify-center gap-3 py-5 text-[#55D99A]" aria-hidden="true">
                  <span className="h-px w-10 bg-[#244737]" />
                  <ArrowDown size={16} />
                  <span className="h-px w-10 bg-[#244737]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection
        id="technology-stack"
        index="06 / Stack"
        title="Technology Stack"
        className="bg-[#0B1410]"
      >
        <p className={bodyText}>
          Every item below appears in the SMOKE source. PySide6 and psutil are the only Python dependencies declared in{" "}
          <code className="rounded bg-[#14251C] px-1.5 py-0.5 font-mono text-[0.85em] text-[#B5F5CF]">pyproject.toml</code>{" "}
          and <code className="rounded bg-[#14251C] px-1.5 py-0.5 font-mono text-[0.85em] text-[#B5F5CF]">requirements.txt</code>;
          there is no web framework, account system or cloud SDK.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {stack.map((item) => (
            <article
              key={item.name}
              className={`p-4 ${
                item.tone === "optional"
                  ? "border border-dashed border-[#D9A441]/60 bg-[#111913]"
                  : "border border-[#254737] bg-[#101B16]"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-base font-semibold leading-6 text-[#B5F5CF]">{item.name}</h3>
                <StatusBadge
                  label={item.tone === "optional" ? "Optional / experimental" : "Implemented"}
                  tone={item.tone}
                />
              </div>
              <p className="mt-1 font-mono text-[11px] leading-5 text-[#55D99A]">{item.version}</p>
              <p className="mt-3 text-sm leading-6 text-[#E5EEE8]/85">{item.role}</p>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] leading-5 text-[#82958A]">
                <Layers size={13} className="shrink-0" aria-hidden="true" />
                {item.where}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 border-l-2 border-[#168653] bg-[#101B16] px-4 py-3.5 text-sm leading-6 text-[#C5D4CB]">
          <strong className="font-semibold text-[#B5F5CF]">Package note:</strong> the project is declared as{" "}
          <code className="font-mono text-[0.9em] text-[#B5F5CF]">smoke-assistant</code> version{" "}
          <code className="font-mono text-[0.9em] text-[#B5F5CF]">0.2.0</code>, requires Python 3.11 or newer and does not
          bundle an AI model. The built CSS is committed, so Node.js 20+ is only needed when rebuilding styles from{" "}
          <code className="font-mono text-[0.9em] text-[#B5F5CF]">input.css</code>.
        </div>
      </CaseSection>

      <CaseSection id="features" index="07 / Capabilities" title="Features" className="bg-[#080D0B]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={bodyText}>
            The features below are separated by status so implemented behaviour is not mixed with optional or planned work.
          </p>
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Implemented" />
            <StatusBadge label="Optional / experimental" tone="optional" />
            <StatusBadge label="Not implemented" tone="planned" />
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-display text-xl font-semibold text-[#B5F5CF]">Implemented and verified in source</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {implementedFeatures.map((feature) => (
              <article key={feature.title} className={`p-4 ${cardClass}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-display text-base font-semibold leading-6 text-[#B5F5CF]">{feature.title}</h4>
                  <StatusBadge label="Implemented" />
                </div>
                <p className="mt-2 text-sm leading-6 text-[#E5EEE8]/85">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-[#B5F5CF]">Optional / experimental path</h3>
          <article className="mt-4 border border-dashed border-[#D9A441]/60 bg-[#111913] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="font-display text-base font-semibold leading-6 text-[#E5EEE8]">
                Local Ollama-compatible model for open-ended chat
              </h4>
              <StatusBadge label="Optional / experimental" tone="optional" />
            </div>
            <p className="mt-2 text-sm leading-6 text-[#E5EEE8]/85">
              If a local Ollama-compatible server responds on <code className="font-mono text-[0.9em] text-[#E5EEE8]">127.0.0.1:11434</code>{" "}
              (or <code className="font-mono text-[0.9em] text-[#E5EEE8]">SMOKE_OLLAMA_URL</code>) and exposes a non-embedding
              chat model, unmatched messages are sent to <code className="font-mono text-[0.9em] text-[#E5EEE8]">/api/chat</code>{" "}
              with a system prompt containing the current date and time, up to 20 open tasks, 8 notes and the last 10
              messages. The model can be pinned with <code className="font-mono text-[0.9em] text-[#E5EEE8]">SMOKE_OLLAMA_MODEL</code>;
              otherwise SMOKE prefers <code className="font-mono text-[0.9em] text-[#E5EEE8]">llama3.2</code> when present or
              the first available chat model. If the server is unavailable or the request fails, SMOKE returns an offline
              guidance reply and built-in skills keep working. The four captured UI screens show{" "}
              <strong className="font-semibold text-[#E5EEE8]">Built-in skills / Ready offline</strong>, meaning no local model
              was detected at capture time; the model server and weights are not bundled.
            </p>
          </article>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-[#B5F5CF]">Not implemented in this version</h3>
          <div className="mt-4 border border-dashed border-[#3B5145] bg-[#0C1410] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="font-display text-base font-semibold leading-6 text-[#C6D4CB]">
                Outside the current build
              </h4>
              <StatusBadge label="Not implemented" tone="planned" />
            </div>
            <p className="mt-2 text-sm leading-6 text-[#B7C7BD]">
              The README explicitly lists voice input/output, cloud sync and temperature sensors as not included. The
              current source also contains no cloud AI provider integration, no embedding or RAG pipeline, no note editing
              or search, no task due dates or priorities, and no standalone installer or automated test suite. These are
              left out of the implemented feature claims rather than implied.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        id="interface-showcase"
        index="08 / Interface"
        title="Interface Showcase"
        className="bg-[#0B1410]"
      >
        <p className={bodyText}>
          These are the actual SMOKE v0.2.0 desktop captures, taken on 18 December 2026. All four were recorded with empty
          local task, chat and note lists and show the{" "}
          <span className="font-medium text-[#B5F5CF]">Built-in skills / Ready offline</span> state because no local model
          server was detected. Each image is displayed at its original aspect ratio with a 1 px border and consistent corner
          radius.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {screenshots.map((shot) => (
            <figure key={shot.src} className="min-w-0">
              <Photo
                path={shot.src}
                alt={shot.alt}
                w={shot.width}
                h={shot.height}
                sizes="(min-width:768px) 50vw, 100vw"
                className="h-auto w-full rounded-lg border border-[#2A5140]"
              />
              <figcaption className="mt-3 text-sm leading-6 text-[#9EB2A6]">
                <span className="font-semibold text-[#B5F5CF]">{shot.title}.</span> {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-sm leading-6 text-[#82958A]">
          The screenshots show the interface only. Implementation details such as SQLite storage, telemetry sampling and
          bridge behaviour in this case study are verified against the SMOKE Python, JavaScript and configuration source.
        </p>
      </CaseSection>

      <CaseSection
        id="engineering-decisions"
        index="09 / Engineering"
        title="Engineering Decisions"
        className="bg-[#080D0B]"
      >
        <p className={bodyText}>
          SMOKE&apos;s implementation makes a small number of deliberate choices: keep the core useful without a model, keep
          telemetry honest, keep threading and persistence simple, and keep maintenance scoped to the app itself.
        </p>

        <ol className="mt-6 space-y-4">
          {decisions.map((decision, i) => (
            <li key={decision.title} className={`p-4 sm:p-5 ${cardClass}`}>
              <div className="grid gap-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
                <span className="font-serif text-2xl italic leading-none text-[#55D99A]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold leading-7 text-[#B5F5CF]">{decision.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#E5EEE8]/85">{decision.body}</p>
                  <div className="mt-3 border-l-2 border-[#168653] pl-3 text-sm leading-6 text-[#B7C7BD]">
                    <span className="font-semibold text-[#55D99A]">Result:</span> {decision.result}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection id="limitations" index="10 / Boundaries" title="Limitations" className="bg-[#0B1410]">
        <p className={bodyText}>
          The following boundaries follow directly from the current source and documentation. They are stated explicitly so
          the project is not read as a general-purpose AI model, a cloud service or a finished commercial product.
        </p>

        <ul className="mt-6 divide-y divide-[#1E3A2D] border-y border-[#1E3A2D]">
          {limitations.map((item) => (
            <li key={item.title} className="grid gap-1.5 py-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] sm:gap-6">
              <h3 className="font-display text-base font-semibold leading-6 text-[#B5F5CF]">{item.title}</h3>
              <p className="leading-7 text-[#E5EEE8]/85">{item.body}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection
        id="future-development"
        index="11 / Next Steps"
        title="Future Development"
        className="bg-[#080D0B]"
      >
        <p className={bodyText}>
          These are proposed directions only. None of them are claimed as implemented in SMOKE v0.2.0; each starts from a
          concrete gap or extension point in the current source.
        </p>

        <ol className="mt-6 divide-y divide-[#1E3A2D] border-y border-[#1E3A2D]">
          {futureItems.map((item, i) => (
            <li key={item.title} className="grid gap-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
              <span className="font-serif text-xl italic text-[#55D99A]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-semibold text-[#B5F5CF]">{item.title}</h3>
                  <StatusBadge label="Proposed" tone="planned" />
                </div>
                <p className="mt-1 leading-7 text-[#E5EEE8]/85">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 text-sm leading-6 text-[#82958A]">
          Scope reminder: cloud sync, voice input/output and temperature sensing are explicitly absent from the current
          build. Keeping them absent by default preserves SMOKE&apos;s local-first scope until a concrete design justifies
          adding them.
        </p>
      </CaseSection>

      <CaseSection
        id="summary"
        index="12 / Closing"
        title="Final Project Summary"
        className="bg-[#0E1F17]"
      >
        <div className="space-y-5 text-lg leading-8 text-[#E5EEE8]/85">
          <p className="font-serif text-2xl italic leading-snug text-[#B5F5CF] md:text-3xl">
            Local-first by architecture, explicit about its limits.
          </p>
          <p>
            SMOKE is a completed personal desktop assistant that keeps tasks, notes, chat history and system telemetry on
            the user&apos;s own machine. A PySide6 and Qt WebEngine shell presents the Emerald Obsidian interface; a thin
            QWebChannel bridge connects it to a Python core backed by SQLite, psutil and native OS calls. The same core is
            available through a terminal mode.
          </p>
          <p>
            Its engineering value is in the separation of concerns: deterministic offline skills handle everyday actions
            before any model call, the optional Ollama-compatible path is additive and fails gracefully, telemetry reports
            measured values rather than guesses, and self-care is limited to SMOKE&apos;s own working set and database.
            Missing capabilities - voice, cloud sync, temperature sensing, note editing, packaging and automated tests - are
            documented as absent rather than implied.
          </p>

          <dl className="mt-8 grid gap-4 border-y border-[#244737] py-6 sm:grid-cols-2 lg:grid-cols-4">
            {summaryFacts.map((fact) => (
              <div key={fact.label}>
                <dt className={eyebrow}>{fact.label}</dt>
                <dd className="mt-1.5 font-medium leading-6 text-[#B5F5CF]">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-4 sm:grid-cols-2">
            <FactCard label="What works offline">
              Tasks, notes, chat history, focus timer, built-in assistant skills, live telemetry and auto-care all run
              locally without a model server or network connection.
            </FactCard>
            <FactCard label="What needs a local server">
              Open-ended model answers require a separately installed Ollama-compatible server and chat model; otherwise
              SMOKE replies with its built-in offline guidance.
            </FactCard>
          </div>

          <div className="border-l-2 border-[#168653] bg-[#101B16] px-4 py-3.5 text-sm leading-6 text-[#C5D4CB]">
            <strong className="font-semibold text-[#B5F5CF]">Status:</strong> Completed, version 0.2.0. Built-in skills run
            locally; optional local-model chat is experimental and depends on an external local server; voice I/O, cloud
            sync, temperature sensing, telemetry history, note editing, installers and automated tests are not implemented
            in this version.
          </div>
        </div>
      </CaseSection>

      <div className="border-t border-[#1E3A2D] bg-[#0B1410] py-8">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#B5F5CF] underline decoration-[#55D99A]/50 underline-offset-4 hover:text-[#55D99A]"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 border-b-2 border-[#55D99A] pb-1 font-medium text-[#B5F5CF] hover:text-[#55D99A]"
            >
              Next project: {next.name} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
