// Verified content. Used (1) to seed the database and (2) as a fallback if the DB is unreachable.
// Every fact here comes from the brief, resume, or the documents supplied. Nothing else is invented.
export type Status = "COMPLETED" | "PROTOTYPE" | "IN_DEVELOPMENT" | "EARLY_CONCEPT";
export const statusLabel: Record<Status, string> = { COMPLETED: "Completed", PROTOTYPE: "Prototype", IN_DEVELOPMENT: "In development", EARLY_CONCEPT: "Early concept" };

export const profile = {
  fullName: "Asir MJ Chryssoprase",
  headline: "Think across disciplines. Build beyond boundaries.",
  tagline: "Think across disciplines. Build beyond boundaries.",
  altTagline: "Curious about everything. Focused on building something.",
  intro: "Third-year Electrical and Electronics Engineering student at Ramco Institute of Technology, building toward a career in embedded systems, AI and electronics R&D.",
  story: `Tony Stark is the character who got me thinking. Not for the suit, but for the habit behind it: pulling knowledge from different fields into one workshop and turning an idea into something that exists.

That is the habit I am trying to build. I study electrical and electronics engineering, but I keep wandering into embedded systems, artificial intelligence, robotics and aerospace, because the interesting problems sit where those meet.

I would rather build a rough working version and learn from it than perfect an idea on paper. Some of my projects are finished, some are prototypes, and some are still only concepts. This site labels each one honestly.`,
  direction: "Embedded Systems Engineering, with AI and Electronics R&D.",
  location: "Rajapalayam, Tamil Nadu, India",
  email: "asir.chryssoprase.20@gmail.com",
  phone: "+91 8754756174",
  showPhone: false,
  github: "https://github.com/asirchryssoprase20-source",
  linkedin: "https://www.linkedin.com/in/asir-mj-chryssoprase-019359359",
  portraitUrl: "/images/portrait.webp",
  resumeUrl: "/resume/Asir-MJ-Chryssoprase-Resume.pdf",
};

export const interests = [
  { title: "Embedded systems", body: "Microcontrollers, Embedded C/C++, sensors and the hardware-software boundary." },
  { title: "Artificial intelligence", body: "Intelligent embedded devices and AI that runs locally, on small machines." },
  { title: "Electronics and R&D", body: "Prototyping circuits, testing ideas, product development." },
  { title: "Robotics and aerospace", body: "Multirotor systems, propulsion concepts, and the instrumentation behind them." },
];

export const projects = [
  {
    slug: "enigma", name: "ENIGMA", fullName: "Li-Fi Communication System", status: "COMPLETED" as Status,
    tagline: "Sending a message across a gap using light.",
    summary: "An academic visible-light communication project with a transmitter circuit and a receiver circuit. It demonstrated data transmission using light.",
    purpose: "To demonstrate that a message typed on one circuit can be received by another using light as the link.",
    tech: [], features: [
      "Separate transmitter (TX) and receiver (RX) circuits, each with a 16x2 LCD",
      "Transmitter screen shows “ENIGMA TX MSG:”",
      "Receiver screen shows “ENIGMA RX READY WAITING LASER”",
      "Push buttons on both sides",
      "Battery-powered light source on a wooden mount between the two circuits",
    ],
    process: "Built and presented as a working TX/RX bench setup. The photographs show the prototype as it ran.",
    future: null,
    pending: ["Confirmed component list (controller boards, light source, receiver sensor)", "Working principle in my own words", "Message encoding details"],
    achievement: "Engineers Day – 2nd Prize",
    position: 1,
    media: [
      { path: "/images/enigma-setup.webp", alt: "ENIGMA prototype on a white board: transmitter on the left, receiver on the right, a battery and light source between them", caption: "The full ENIGMA bench setup" },
      { path: "/images/enigma-topview-2.webp", alt: "ENIGMA powered on: the transmitter screen reads ENIGMA TX MSG and the receiver screen reads ENIGMA RX READY WAITING LASER", caption: "Powered on: transmitter “ENIGMA TX MSG:” (top), receiver “ENIGMA RX READY WAITING LASER” (bottom)" },
      { path: "/images/enigma-topview-1.webp", alt: "ENIGMA parts laid out: two breadboards with push buttons, two LCD screens, a lithium-ion cell and two USB cables", caption: "All parts laid out: two circuits, two LCDs, battery and cables" },
    ],
  },
  {
    slug: "smoke", name: "SMOKE", fullName: "Personal AI Assistant", status: "COMPLETED" as Status,
    tagline: "A personal AI assistant that runs locally.",
    summary: "A personal assistant focused on lightweight local execution, with memory and task management, in a desktop interface.",
    purpose: "An assistant that works offline, on modest hardware.",
    tech: ["Python", "PySide6", "Qt WebEngine", "SQLite", "psutil", "Tailwind CSS v4"], features: [
      "Local desktop dashboard with live CPU, RAM and session telemetry",
      "SQLite tasks, notes and persistent assistant chat history",
      "Built-in offline skills for tasks, notes, system status, time and math",
      "Optional local Ollama-compatible model for open-ended chat",
      "Scoped auto-care for SMOKE's own working set and database",
      "Desktop window and terminal text mode",
    ],
    process: "Completed v0.2.0 desktop application built with Python, PySide6, Qt WebEngine and SQLite. Tasks, notes, built-in skills, telemetry and optional local-model support were verified against the source and exercised locally; the four interface captures show the built-in skills state with no local model detected.",
    future: "Standalone packaging, automated tests, note editing and search, richer local-model controls, cross-platform telemetry parity, local backup/export and optional local voice adapters.",
    pending: [], achievement: null, position: 2, media: [
      { path: "/images/smoke-overview.webp", alt: "SMOKE Overview view showing the greeting, live CPU, memory and screen-time cards, today's task board and a 25-minute focus timer", caption: "Overview: live telemetry, task preview and focus timer" },
      { path: "/images/smoke-tasks.webp", alt: "SMOKE Tasks view with All, Open and Done filters, a quick-add field and an empty task list", caption: "Tasks: filters, quick add and empty state" },
      { path: "/images/smoke-assistant.webp", alt: "SMOKE Assistant view showing the Built-in skills / Ready offline badge, skill chips and message composer", caption: "Assistant: built-in skills active, no local model detected" },
      { path: "/images/smoke-notes.webp", alt: "SMOKE Notes view with a new-note form, saved-notes area and local storage label", caption: "Notes: quick capture stored locally" },
    ],
  },
  {
    slug: "wraith", name: "WRAITH", fullName: "Experimental Hybrid Vehicle", status: "IN_DEVELOPMENT" as Status,
    tagline: "An experimental hybrid vehicle in development.",
    summary: "An experimental hybrid vehicle currently in development.",
    purpose: null as string | null, tech: [] as string[], features: [] as string[], process: null as string | null, future: null as string | null,
    pending: ["Purpose", "Technologies used", "Features", "Development process", "Screenshots", "Future possibilities"],
    achievement: null as string | null, position: 3,
    media: [] as { path: string; alt: string; caption?: string }[],
  },
  {
    slug: "chrx-01", name: "CHRX-01", fullName: "Physical Quadcopter", status: "IN_DEVELOPMENT" as Status,
    tagline: "An experimental conventional quadcopter, still being developed.",
    summary: "An ongoing development project to understand multirotor systems, flight electronics, microcontrollers, motor systems and propulsion concepts, with simulation and performance analysis. It has not been flight-tested.",
    purpose: "To learn how a multirotor works by designing one and analysing its performance.",
    tech: [], features: [], process: "Work in progress.", future: null,
    pending: ["Which parts are hardware and which are simulation", "Technologies used", "Photos or screenshots"],
    achievement: null, position: 4, media: [],
  },
];

export const skills = [
  { category: "Programming", name: "Python", level: "Working knowledge", position: 1 },
  { category: "Programming", name: "C", level: "Fundamentals", position: 2 },
  { category: "Embedded systems", name: "Arduino", level: "Working knowledge", position: 1 },
  { category: "Embedded systems", name: "Sensor interfacing", level: "Working knowledge", position: 2 },
  { category: "Embedded systems", name: "ESP32", level: "Basic familiarity", position: 3 },
  { category: "Electronics", name: "Basic circuit design", level: "Working knowledge", position: 1 },
  { category: "Electronics", name: "Electronic components and prototyping", level: "Working knowledge", position: 2 },
  { category: "Tools", name: "GitHub", level: "Working knowledge", position: 1 },
  { category: "Tools", name: "AutoCAD", level: "Working knowledge", position: 2 },
  { category: "Web", name: "HTML, CSS, JavaScript", level: "Fundamentals", position: 1 },
  { category: "Currently exploring", name: "Embedded C/C++", level: "Learning", position: 1 },
  { category: "Currently exploring", name: "AI on small devices", level: "Learning", position: 2 },
];

export const education = [
  { title: "B.E. Electrical and Electronics Engineering", institution: "Ramco Institute of Technology, Rajapalayam", period: "Third year · expected graduation 2028", details: null as string | null, position: 1 },
  { title: "Higher Secondary Education", institution: "Sri Jayendra Swamigal Silver Jubilee School", period: "", details: null as string | null, position: 2 },
];

export const experience = [
  {
    role: "Internship trainee", organization: "ISRO Propulsion Complex (IPRC)", location: "Mahendragiri, Tamil Nadu",
    startDate: "2026-01-05", endDate: "2026-01-19",
    summary: "Internship training with technical briefings and demonstrations. The certificate rates performance, interest and conduct as Excellent.",
    highlights: [
      "Transducer calibration and electronics systems maintenance",
      "Upper stage and spacecraft engine test instrumentation",
      "Earth storable, cryo and semicryo test facilities",
      "Vikas, cryo and semicryo engine assembly and integration",
      "Computer networking system",
    ],
    certificateSlug: "isro-iprc-internship", position: 1,
  },
];

export const achievements = [
  { title: "Second Prize", event: "EEE Innovation Demo Day, Zenith Zone", organization: "Ramco Institute of Technology", date: "2026-09-19", placement: "II", projectSlug: "enigma", description: "Won with ENIGMA, a Li-Fi communication prototype.", certificateSlug: "zenith-zone-second-prize", position: 1 },
  { title: "Third Prize", event: "Poster Competition, Unbound Orbit", organization: "Ramco Institute of Technology", date: "2026-07-25", placement: "III", projectSlug: null as string | null, description: null as string | null, certificateSlug: "unbound-orbit-third-prize", position: 2 },
];

export type Category = "INTERNSHIP" | "COURSE" | "AWARD";
export const certificates = [
  { slug: "isro-iprc-internship", title: "Internship Training Certificate", issuer: "ISRO Propulsion Complex (IPRC), Mahendragiri", category: "INTERNSHIP" as Category, issuedOn: "19 January 2026", details: "Training period 05.01.2026 to 19.01.2026", filePath: "isro-iprc-internship.pdf", isPublic: true, position: 1 },
  { slug: "zenith-zone-second-prize", title: "Certificate of Achievement: Second Prize", issuer: "Ramco Institute of Technology", category: "AWARD" as Category, issuedOn: "19 September 2026", details: "EEE Innovation Demo Day, Zenith Zone", filePath: "zenith-zone-second-prize.pdf", isPublic: true, position: 2 },
  { slug: "unbound-orbit-third-prize", title: "Certificate of Achievement: Third Prize", issuer: "Ramco Institute of Technology", category: "AWARD" as Category, issuedOn: "25 July 2026", details: "Poster Competition, Unbound Orbit", filePath: "unbound-orbit-third-prize.pdf", isPublic: true, position: 3 },
  // Private by default: the document prints a roll number, scores and a photograph. Switch to public in /admin when you are happy with that.
  { slug: "nptel-python-for-data-science", title: "Python for Data Science", issuer: "NPTEL, IIT Madras (SWAYAM)", category: "COURSE" as Category, issuedOn: "Jan–Feb 2025", details: "4-week course", filePath: "nptel-python-for-data-science.pdf", isPublic: false, position: 4 },
  // Listed on the resume but the certificate PDF was not supplied. Add it in /admin, then publish.
  { slug: "nptel-introduction-to-iot", title: "Introduction to Internet of Things", issuer: "NPTEL, IIT Kharagpur (SWAYAM)", category: "COURSE" as Category, issuedOn: "2026", details: "Certificate file not yet supplied", filePath: null as string | null, isPublic: false, position: 5 },
];
