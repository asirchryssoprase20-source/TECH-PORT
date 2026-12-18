import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Award, CheckCircle2 } from "lucide-react";
import { Photo } from "@/components/ProjectMedia";

type NextProject = { slug: string; name: string };
type EnigmaProject = {
  slug: string;
  name: string;
  fullName: string | null;
  achievement: string | null;
};

const wrap = "mx-auto max-w-7xl px-5 md:px-10";
const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-wine";

function CaseSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-rose py-14 md:py-20">
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <header className="lg:col-span-3">
            <p className={eyebrow}>{index}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-burgundy md:text-4xl">
              {title}
            </h2>
          </header>
          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}

function StageBox({
  title,
  subtitle,
  accent = false,
}: {
  title: string;
  subtitle?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex min-w-0 flex-col justify-center border px-2.5 py-3 text-center sm:px-3 ${
        accent ? "border-wine bg-burgundy text-cream" : "border-rose bg-ivory text-burgundy"
      }`}
    >
      <p className="font-display text-[10px] font-semibold uppercase leading-4 tracking-[0.08em] sm:text-[11px]">
        {title}
      </p>
      {subtitle && (
        <p className={`mt-1 text-[9px] leading-4 sm:text-[10px] ${accent ? "text-cream/75" : "text-ink/65"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function DriveWaveform() {
  return (
    <svg viewBox="0 0 80 28" className="h-7 w-full" aria-hidden="true">
      <path
        d="M2 22 H14 V6 H28 V22 H42 V6 H56 V22 H78"
        fill="none"
        stroke="#8C2630"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LightRays() {
  return (
    <svg viewBox="0 0 80 64" className="h-10 w-full" aria-hidden="true">
      <g fill="none" stroke="#8C2630" strokeWidth="1.7" strokeLinecap="round">
        <path d="M3 32 L70 8" />
        <path d="M3 32 L76 18" />
        <path d="M3 32 L78 32" />
        <path d="M3 32 L76 46" />
        <path d="M3 32 L70 56" />
      </g>
    </svg>
  );
}

const objectives = [
  "Demonstrate the feasibility of visible light as a communication medium using a working transmitter–receiver arrangement.",
  "Understand the electronic principles behind optical data transmission, from input and modulation to detection and recovery.",
  "Integrate separate transmitter and receiver circuits with local displays and controls.",
  "Explore basic signal modulation and recovery concepts in a practical bench prototype.",
  "Document and present the prototype clearly while keeping unverified circuit details open for confirmation.",
];

const blockStages = [
  { title: "Data Input", note: "Information is supplied to the transmitter circuit." },
  { title: "Transmitter Circuit", note: "Electronic stage that prepares the outgoing signal." },
  { title: "Signal Modulation", note: "Input information controls variations in the transmitted light." },
  { title: "LED Light Source", note: "Emits the modulated optical signal into the link." },
  {
    title: "Optical Transmission",
    note: "Light travels across the open optical path.",
    highlight: true,
  },
  { title: "Light-Sensitive Receiver", note: "Detects variations in the incoming light." },
  { title: "Signal Conversion", note: "Converts optical variations into an electrical signal." },
  { title: "Output / Data Recovery", note: "Recovered information is presented at the output." },
];

const workStages = [
  {
    number: "01",
    title: "Data Input",
    body: "The communication sequence begins when information is supplied to the transmitter circuit. In the prototype, the transmitter side includes a 16×2 LCD and push buttons; the display reads “ENIGMA TX MSG:” when powered on. The exact input mapping and encoding method are not documented yet.",
    visual: (
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
        <StageBox title="Data Input" subtitle="message / information" />
        <ArrowRight size={18} className="shrink-0 text-wine" aria-hidden="true" />
        <StageBox title="Transmitter Circuit" subtitle="accepts input" />
      </div>
    ),
  },
  {
    number: "02",
    title: "Signal Transmission",
    body: "The transmitter circuit produces an electrical drive signal for the light source. Variations in that signal cause the emitted light to change with the information being sent. The illustration shows the functional idea; the exact modulation scheme used in the prototype is still to be verified.",
    visual: (
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(52px,auto)_minmax(0,1fr)] items-center gap-2 sm:gap-3">
        <StageBox title="Transmitter Circuit" subtitle="drive output" />
        <div className="flex min-w-0 flex-col items-center gap-1">
          <DriveWaveform />
          <ArrowRight size={18} className="text-wine" aria-hidden="true" />
          <span className="text-center text-[9px] font-medium uppercase leading-3 tracking-[0.08em] text-wine sm:text-[10px]">
            electrical signal
          </span>
        </div>
        <StageBox title="Light Source" subtitle="modulated light" accent />
      </div>
    ),
  },
  {
    number: "03",
    title: "Optical Communication",
    body: "The modulated light travels across an open optical path from the light source to the receiver. Because the carrier is light, this part of the link is line-of-sight: the emitter and the light-sensitive receiver must be arranged so that the light reaches the detector.",
    visual: (
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(52px,auto)_minmax(0,1fr)] items-center gap-2 sm:gap-3">
        <StageBox title="Light Source" subtitle="optical emitter" accent />
        <div className="flex min-w-0 flex-col items-center gap-1">
          <LightRays />
          <span className="text-center text-[9px] font-medium uppercase leading-3 tracking-[0.08em] text-wine sm:text-[10px]">
            optical path
          </span>
        </div>
        <StageBox title="Light-Sensitive Receiver" subtitle="light detector" />
      </div>
    ),
  },
  {
    number: "04",
    title: "Signal Reception",
    body: "A light-sensitive receiver detects the incoming light variations and converts them into an electrical signal. The receiver circuit then processes that signal for output and data recovery; the prototype’s receiver side has its own 16×2 LCD, shown displaying “ENIGMA RX READY WAITING LASER”. The exact detector and signal-processing chain remain to be verified.",
    visual: (
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="min-w-0 flex-1">
          <StageBox title="Light-Sensitive Receiver" subtitle="detects light" />
        </div>
        <ArrowRight size={18} className="mx-auto shrink-0 rotate-90 text-wine sm:rotate-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <StageBox title="Signal Conversion" subtitle="optical to electrical" />
        </div>
        <ArrowRight size={18} className="mx-auto shrink-0 rotate-90 text-wine sm:rotate-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <StageBox title="Output / Data Recovery" subtitle="recovered information" />
        </div>
      </div>
    ),
  },
];

export default function EnigmaCaseStudy({ project, next }: { project: EnigmaProject; next: NextProject | null }) {
  return (
    <>
      <main id="main" className="pt-14">
        <header className="on-dark bg-burgundy pb-16 pt-12 text-cream md:pb-20">
          <div className={wrap}>
            <Link href="/#projects" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
              <ArrowLeft size={16} aria-hidden="true" /> All projects
            </Link>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream/65">
                  Electronics / Visible Light Communication
                </p>
                <h1 className="mt-4 font-display text-[clamp(4.2rem,12vw,10rem)] font-semibold leading-[0.88] tracking-tighter">
                  {project.name}
                </h1>
                <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-cream/90 md:text-3xl">
                  Li-Fi Based Visible Light Communication System
                </p>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/85">
                  ENIGMA is a completed Visible Light Communication (VLC) prototype that explores light as a communication medium.
                  Separate transmitter and receiver circuits demonstrate how information can be carried across an open optical path
                  using modulated light.
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-cream/20 pt-6 sm:grid-cols-3">
                  <div>
                    <dt className={eyebrow}>Status</dt>
                    <dd className="mt-1.5 flex items-center gap-2 font-medium text-cream">
                      <CheckCircle2 size={16} className="shrink-0 text-cream/70" aria-hidden="true" /> Completed
                    </dd>
                  </div>
                  <div>
                    <dt className={eyebrow}>Category</dt>
                    <dd className="mt-1.5 text-cream">Electronics / Visible Light Communication</dd>
                  </div>
                  <div>
                    <dt className={eyebrow}>Recognition</dt>
                    <dd className="mt-1.5 text-cream">Second Prize – Engineers Day Project Exhibition</dd>
                  </div>
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure>
                  <Photo
                    path="/images/enigma-setup.webp"
                    alt="ENIGMA prototype on a white board: transmitter circuit on the left, receiver circuit on the right, with a battery and light source between them"
                    priority
                    w={1600}
                    h={900}
                    sizes="(min-width:1024px) 42vw, 100vw"
                    className="aspect-[16/9] w-full rounded border border-rose object-cover"
                  />
                  <figcaption className="mt-3 text-sm leading-6 text-cream/70">
                    ENIGMA bench prototype — transmitter circuit, mounted light source and receiver circuit arranged for demonstration.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-ivory text-ink">
          <CaseSection id="overview" index="01 / Overview" title="Project Overview">
            <div className="space-y-5 text-lg leading-8 text-ink/85">
              <p className="font-serif text-2xl italic leading-snug text-burgundy md:text-3xl">
                Exploring light as a medium for transmitting information.
              </p>
              <p>
                ENIGMA is a Visible Light Communication (VLC) based communication system that explores the use of light as a medium
                for transmitting information. Unlike conventional wireless communication systems that rely on radio-frequency
                signals, Li-Fi uses modulated light from an LED source to carry information.
              </p>
              <p>
                At the receiving end, the unit detects variations in the incoming light and converts them into electrical signals
                for information recovery. The project demonstrates the fundamental concept of optical wireless communication
                through an electronic transmitter and receiver arrangement.
              </p>
            </div>
            <dl className="mt-8 grid gap-5 border-y border-rose py-6 sm:grid-cols-3">
              <div>
                <dt className={eyebrow}>Medium</dt>
                <dd className="mt-1.5 font-medium text-burgundy">Modulated light</dd>
              </div>
              <div>
                <dt className={eyebrow}>Architecture</dt>
                <dd className="mt-1.5 font-medium text-burgundy">Separate transmitter &amp; receiver circuits</dd>
              </div>
              <div>
                <dt className={eyebrow}>Demonstration</dt>
                <dd className="mt-1.5 font-medium text-burgundy">Information transfer across an optical path</dd>
              </div>
            </dl>
          </CaseSection>

          <CaseSection id="problem-statement" index="02 / Motivation" title="Problem Statement">
            <div className="space-y-5 text-lg leading-8 text-ink/85">
              <p>
                Most everyday wireless systems depend on radio-frequency signals, a shared and regulated part of the spectrum. Visible
                light is already present all around us and offers an alternative communication medium worth understanding at the
                circuit level.
              </p>
              <p>
                ENIGMA approaches that idea as an engineering demonstration: it explores visible light as a carrier for information
                and examines the basic transmitter, optical path and receiver chain needed to move data through light.
              </p>
              <p>
                The aim is to demonstrate the principle through working hardware — not to claim commercial performance or replace
                conventional wireless systems.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="objectives" index="03 / Goals" title="Project Objectives">
            <ol className="divide-y divide-rose border-y border-rose">
              {objectives.map((objective, i) => (
                <li key={objective} className="grid gap-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
                  <span className="font-serif text-xl italic text-wine">{String(i + 1).padStart(2, "0")}</span>
                  <p className="leading-7 text-ink/85">{objective}</p>
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection id="block-diagram" index="04 / Architecture" title="System Block Diagram">
            <p className="text-base leading-7 text-ink/80">
              A conceptual view of ENIGMA&apos;s communication chain, from the input at the transmitter to the recovered output at
              the receiver.
            </p>
            <div className="mt-6 border border-rose bg-cream p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose pb-4">
                <p className={eyebrow}>Conceptual communication chain</p>
                <p className="border border-wine px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-wine">
                  Conceptual · circuit details to verify
                </p>
              </div>
              <ol className="mx-auto mt-6 max-w-lg" aria-label="Conceptual ENIGMA communication stages">
                {blockStages.map((stage, i) => (
                  <li key={stage.title}>
                    <div
                      className={`grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 border bg-ivory px-3 py-3.5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:px-5 ${
                        stage.highlight ? "border-wine" : "border-rose"
                      }`}
                    >
                      <span className="flex h-8 w-8 items-center justify-center bg-burgundy font-display text-xs font-semibold text-cream">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold uppercase tracking-wide text-burgundy sm:text-base">
                          {stage.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-5 text-ink/70">{stage.note}</p>
                      </div>
                    </div>
                    {i < blockStages.length - 1 && (
                      <div className="flex justify-center py-1.5 text-wine" aria-hidden="true">
                        <ArrowDown size={18} />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/70">
              The chain separates the link into a transmitter side that prepares and modulates light and a receiver side that detects
              the optical signal and recovers the data. This is a conceptual model of the demonstrated VLC link; the exact mapping of
              these blocks to the physical circuit, the modulation method and the signal levels still require verification against
              the actual schematic.
            </p>
          </CaseSection>

          <CaseSection id="how-enigma-works" index="05 / Working Principle" title="How ENIGMA Works">
            <p className="text-base leading-7 text-ink/80">
              The communication process can be understood in four functional stages. The diagrams below are conceptual technical
              illustrations of each stage; they are not verified circuit schematics.
            </p>
            <div className="mt-8">
              {workStages.map((stage, i) => (
                <div key={stage.number}>
                  <article className="grid gap-6 md:grid-cols-12 md:items-center">
                    <div
                      className="border border-rose bg-cream md:col-span-5"
                      aria-label={`Stage ${stage.number} conceptual diagram: ${stage.title}`}
                    >
                      <div className="flex items-center justify-between border-b border-rose px-4 py-2.5">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-wine">
                          Stage {stage.number} · Diagram
                        </span>
                        <span className="text-[11px] text-ink/50">Conceptual</span>
                      </div>
                      <div className="bg-ivory p-4 sm:p-5">{stage.visual}</div>
                    </div>
                    <div className="md:col-span-7">
                      <p className={eyebrow}>Stage {stage.number}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-burgundy md:text-3xl">{stage.title}</h3>
                      <p className="mt-3 leading-7 text-ink/85">{stage.body}</p>
                    </div>
                  </article>
                  {i < workStages.length - 1 && (
                    <div className="flex items-center justify-center gap-3 py-5 text-wine" aria-hidden="true">
                      <span className="h-px w-10 bg-rose" />
                      <ArrowDown size={16} />
                      <span className="h-px w-10 bg-rose" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="hardware" index="06 / Hardware" title="Hardware Components">
            <p className="text-base leading-7 text-ink/80">
              Only components supported by the existing project documentation and prototype photographs are listed. Exact part
              numbers and circuit values are not yet verified.
            </p>
            <ul className="mt-6 divide-y divide-rose border-y border-rose">
              {[
                {
                  name: "Transmitter circuit",
                  role: "Separate breadboarded circuit on the transmitter side. Accepts the input information and drives the light source; visible alongside a 16×2 LCD and push buttons.",
                  note: "Controller board and circuit topology: to be verified.",
                },
                {
                  name: "Receiver circuit",
                  role: "Separate breadboarded circuit on the receiver side. Converts the detector output into a usable electrical signal for output and data recovery; includes its own 16×2 LCD.",
                  note: "Controller board and signal path: to be verified.",
                },
                {
                  name: "Light source on wooden mount",
                  role: "Battery-powered light source positioned between the transmitter and receiver circuits. It provides the optical carrier across the open path.",
                  note: "Emitter type and model (for example LED or laser) to be verified from the actual circuit.",
                },
                {
                  name: "Light-sensitive receiver sensor",
                  role: "Detects variations in incoming light and converts them into an electrical signal for the receiver circuit.",
                  note: "Sensor type, model and placement details to be verified.",
                },
                {
                  name: "16×2 character LCD displays (×2)",
                  role: "Local visual output and status on each side. The transmitter display reads “ENIGMA TX MSG:”; the receiver display reads “ENIGMA RX READY WAITING LASER” in the powered-on photograph.",
                },
                {
                  name: "Push buttons",
                  role: "Mounted on both circuit boards for local input and control; clearly visible in the layout photograph.",
                  note: "Button-by-button function to be verified.",
                },
                {
                  name: "Battery power source",
                  role: "Battery holder with cell supplying the mounted light source, as documented in the prototype notes and visible in the photographs.",
                  note: "Board power arrangement, including the USB leads visible in the layout photo, to be verified.",
                },
                {
                  name: "Breadboards and jumper wiring",
                  role: "Physical assembly and interconnection of the transmitter and receiver circuits.",
                },
              ].map(component => (
                <li key={component.name} className="grid gap-1.5 py-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] sm:gap-6">
                  <h3 className="font-display text-base font-semibold leading-6 text-burgundy">{component.name}</h3>
                  <div>
                    <p className="leading-7 text-ink/80">{component.role}</p>
                    {component.note && <p className="mt-1 text-sm leading-6 text-ink/55">{component.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-l-4 border-wine bg-cream px-4 py-3.5 text-sm leading-6 text-ink/75">
              <strong className="font-semibold text-burgundy">Verification note:</strong> controller-board part numbers, emitter and
              sensor types, circuit schematic, supply voltages, modulation method, encoding details, communication distance, data
              rate and measured results are not documented in the supplied project material. They are intentionally left unstated
              rather than estimated.
            </div>
          </CaseSection>

          <CaseSection id="gallery" index="07 / Prototype" title="Actual Prototype Photographs">
            <p className="text-base leading-7 text-ink/80">
              These are the existing photographs of the ENIGMA bench prototype. No generated or illustrative hardware images are
              used; every image below shows the physical setup that was built and presented.
            </p>
            <div className="mt-8 space-y-10">
              <figure>
                <Photo
                  path="/images/enigma-setup.webp"
                  alt="ENIGMA prototype on a white board: transmitter circuit on the left, receiver circuit on the right, with a battery holder and a light source on a wooden mount between them"
                  w={1600}
                  h={900}
                  sizes="(min-width:1024px) 70vw, 100vw"
                  className="aspect-[16/9] w-full rounded border border-rose object-cover"
                />
                <figcaption className="mt-3 text-sm leading-6 text-ink/70">
                  <span className="font-medium text-burgundy">Complete bench setup.</span> The transmitter circuit sits on the
                  left and the receiver circuit on the right, with the light source on its wooden mount and the battery holder
                  placed between them.
                </figcaption>
              </figure>

              <div className="grid gap-8 md:grid-cols-12 md:items-center">
                <figure className="md:col-span-5">
                  <Photo
                    path="/images/enigma-topview-2.webp"
                    alt="ENIGMA powered on: the upper transmitter screen reads ENIGMA TX MSG and the lower receiver screen reads ENIGMA RX READY WAITING LASER, with the mounted light source between the circuit boards"
                    w={900}
                    h={1600}
                    sizes="(min-width:768px) 36vw, 100vw"
                    className="aspect-[9/16] w-full rounded border border-rose object-cover"
                  />
                  <figcaption className="mt-3 text-sm leading-6 text-ink/70">
                    <span className="font-medium text-burgundy">Powered on.</span> The upper transmitter-side LCD reads
                    “ENIGMA TX MSG:” and the lower receiver-side LCD reads “ENIGMA RX READY WAITING LASER”. The mounted light
                    source sits between the two breadboarded circuits.
                  </figcaption>
                </figure>

                <figure className="md:col-span-7">
                  <Photo
                    path="/images/enigma-topview-1.webp"
                    alt="Top view of the ENIGMA prototype showing both breadboarded circuits, two LCD modules, the central light source on a wooden mount, a battery holder and coiled USB leads"
                    w={1600}
                    h={900}
                    sizes="(min-width:768px) 48vw, 100vw"
                    className="aspect-[16/9] w-full rounded border border-rose object-cover"
                  />
                  <figcaption className="mt-3 text-sm leading-6 text-ink/70">
                    <span className="font-medium text-burgundy">Hardware layout.</span> Both breadboarded circuits with their
                    LCD modules, the central light source on its wooden mount, the battery holder and the USB leads used on the
                    bench.
                  </figcaption>
                </figure>
              </div>
            </div>
          </CaseSection>

          <CaseSection id="significance" index="08 / Significance" title="Engineering Significance">
            <p className="text-base leading-7 text-ink/80">
              ENIGMA&apos;s engineering value lies in making the basic optical communication chain tangible on the bench. It
              connects several core electronics ideas in one working demonstration:
            </p>
            <ul className="mt-6 divide-y divide-rose border-y border-rose">
              {[
                {
                  title: "Visible Light Communication",
                  body: "Exploring light as a communication medium rather than relying on radio-frequency signals.",
                },
                {
                  title: "Light-based signal transmission",
                  body: "Using variations in a dedicated light source to carry information across an optical path.",
                },
                {
                  title: "Optical signal detection",
                  body: "Sensing changes in incoming light at the receiver and translating them back into the electrical domain.",
                },
                {
                  title: "Electronic transmitter and receiver circuits",
                  body: "Building two separate circuits, each with its own local display and controls, and coordinating them as one link.",
                },
                {
                  title: "Basic modulation and recovery",
                  body: "Understanding how information can be impressed on a carrier and reconstructed at the receiving end.",
                },
              ].map((item, i) => (
                <li key={item.title} className="grid gap-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
                  <span className="font-serif text-xl italic text-wine">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-burgundy">{item.title}</h3>
                    <p className="mt-1 leading-7 text-ink/85">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="applications" index="09 / Applications" title="Applications">
            <div className="border-l-4 border-wine bg-cream px-4 py-3.5 text-sm leading-6 text-ink/75">
              <strong className="font-semibold text-burgundy">Scope note:</strong> Visible light communication is studied for a
              range of practical uses. These are potential application areas that motivate the topic; ENIGMA itself is an
              educational bench demonstration and did not implement or validate them.
            </div>
            <ul className="mt-6 space-y-5 text-base leading-7 text-ink/85">
              <li>
                <h3 className="font-display text-base font-semibold text-burgundy">Indoor wireless data links</h3>
                <p className="mt-1">
                  Using light from room-scale luminaires as a carrier for data alongside illumination, reducing dependence on
                  radio-frequency links in some indoor settings.
                </p>
              </li>
              <li>
                <h3 className="font-display text-base font-semibold text-burgundy">RF-sensitive environments</h3>
                <p className="mt-1">
                  Locations where radio-frequency emissions may be restricted or need to be minimised, such as certain healthcare
                  or aviation spaces, where optical links could complement existing wireless systems.
                </p>
              </li>
              <li>
                <h3 className="font-display text-base font-semibold text-burgundy">Short-range line-of-sight links</h3>
                <p className="mt-1">
                  Exchanging data across a controlled optical path between an aligned emitter and receiver, where the medium is
                  visible light rather than radio waves.
                </p>
              </li>
              <li>
                <h3 className="font-display text-base font-semibold text-burgundy">Lighting and communication convergence</h3>
                <p className="mt-1">
                  The broader idea that a lighting source can serve both illumination and data transmission, given suitable
                  modulation and receiver design.
                </p>
              </li>
              <li>
                <h3 className="font-display text-base font-semibold text-burgundy">Engineering education</h3>
                <p className="mt-1">
                  Demonstrating optical wireless principles with accessible bench hardware, giving students a concrete way to
                  study transmitters, receivers, modulation and signal recovery.
                </p>
              </li>
            </ul>
          </CaseSection>

          <CaseSection id="limitations" index="10 / Limitations" title="Limitations">
            <p className="text-base leading-7 text-ink/80">
              The following constraints follow from the nature of a visible-light link and from what has not yet been documented
              for this prototype.
            </p>
            <ul className="mt-6 divide-y divide-rose border-y border-rose">
              {[
                {
                  title: "Line-of-sight dependence",
                  body: "The optical path is blocked by opaque objects between the emitter and detector, so the two ends must be arranged with an unobstructed line between them.",
                },
                {
                  title: "Alignment and distance sensitivity",
                  body: "Emitter orientation, detector placement and separation affect how much varying light reaches the receiver. No operating distance has been measured or documented for this prototype.",
                },
                {
                  title: "Ambient light interference",
                  body: "Sunlight or room lighting can add unwanted light at the detector and disturb signal recovery. Ambient-light rejection has not been characterised.",
                },
                {
                  title: "Unverified circuit and modulation details",
                  body: "The controller boards, emitter type, detector type, modulation scheme and encoding method are not documented in the supplied material, so their specific limits cannot be quantified.",
                },
                {
                  title: "No measured performance data",
                  body: "Data rate, error behaviour, power consumption and communication range have not been verified. ENIGMA is presented as a bench demonstration, not a characterised product.",
                },
                {
                  title: "Prototype-grade construction",
                  body: "Breadboards, jumper wiring and a separate battery supply are suited to laboratory demonstration and would need a more robust implementation for practical deployment.",
                },
              ].map(item => (
                <li key={item.title} className="grid gap-1.5 py-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] sm:gap-6">
                  <h3 className="font-display text-base font-semibold leading-6 text-burgundy">{item.title}</h3>
                  <p className="leading-7 text-ink/85">{item.body}</p>
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="future-scope" index="11 / Future Scope" title="Future Scope">
            <p className="text-base leading-7 text-ink/80">
              ENIGMA establishes a conceptual and physical starting point for visible light communication. Realistic next steps
              include:
            </p>
            <ol className="mt-6 divide-y divide-rose border-y border-rose">
              {[
                {
                  title: "Document and refine the circuits",
                  body: "Capture the schematic, confirm the emitter, detector and controller-board choices, and move from breadboard assemblies to reliable hardware.",
                },
                {
                  title: "Improve the optical link",
                  body: "Explore better emitter–detector alignment, optical shielding or filtering to make the link less sensitive to distance and ambient light.",
                },
                {
                  title: "Define modulation and encoding",
                  body: "Document a modulation scheme and message encoding so that transmission and recovery behave predictably.",
                },
                {
                  title: "Add signal processing",
                  body: "Design filtering and decoding that improve recovery reliability as ambient light and alignment vary.",
                },
                {
                  title: "Characterise performance",
                  body: "Measure range, data rate, error behaviour and power consumption under repeatable test conditions.",
                },
                {
                  title: "Expand capabilities",
                  body: "Investigate higher data rates, bidirectional communication or multi-channel links as the fundamentals become better understood.",
                },
              ].map((item, i) => (
                <li key={item.title} className="grid gap-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
                  <span className="font-serif text-xl italic text-wine">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-burgundy">{item.title}</h3>
                    <p className="mt-1 leading-7 text-ink/85">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-6 text-ink/70">
              These are proposed directions only. None of these extensions are claimed to be implemented in the current
              prototype.
            </p>
          </CaseSection>
        </div>

        <section id="achievement" className="on-dark bg-burgundy py-16 text-cream md:py-24">
          <div className={wrap}>
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4">
                <Award size={56} strokeWidth={1.25} className="text-cream/80" aria-hidden="true" />
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-cream/65">12 / Achievement</p>
              </div>
              <div className="md:col-span-8">
                <p className="font-display text-5xl font-semibold uppercase leading-[0.95] tracking-tight md:text-7xl">
                  Second Prize
                </p>
                <p className="mt-4 font-display text-xl font-medium uppercase tracking-wide text-cream/90 md:text-3xl">
                  Engineers Day Project Exhibition
                </p>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/85">
                  ENIGMA received Second Prize at the Engineers Day project exhibition, recognising the project among the
                  participating student projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-cream py-8">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}>
            <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-burgundy underline underline-offset-4">
              <ArrowLeft size={16} aria-hidden="true" /> All projects
            </Link>
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="inline-flex items-center gap-2 border-b-2 border-burgundy pb-1 font-medium text-burgundy hover:text-wine"
              >
                Next project: {next.name} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
