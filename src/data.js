/* ==========================================================================
   CONTENT — edit everything here. Only real facts belong in this file.
   ========================================================================== */

export const site = {
  name: "Asir MJ Chryssoprase",
  shortName: "TECH PORT",
  title: "Electrical & Electronics Engineering Student",
  specialisation: ["Embedded Systems", "Robotics", "Electronics", "AI"],
  tagline: "Building beyond circuits. Exploring beyond boundaries.",
  location: "Rajapalayam, Tamil Nadu, India",
  email: "asir.chryssoprase.20@gmail.com", // verify before publishing
  github: "https://github.com/asirchryssoprase20-source",
  institution: "Ramco Institute of Technology, Rajapalayam",
};

export const marquee = [
  "Embedded Systems", "Robotics", "Drone Technology", "Li-Fi",
  "Wireless Power", "Arduino", "ESP32", "Python", "Circuit Design", "IoT",
];

export const about = {
  paragraphs: [
    "I am an Electrical and Electronics Engineering student at Ramco Institute of Technology, Rajapalayam. I am interested in how hardware and software work together to solve real engineering problems.",
    "My long-term goal is to become an Embedded Systems Engineer, working in R&D and building practical products.",
  ],
  interests: [
    "Embedded Systems", "Robotics", "Drone Technology", "Electronics",
    "Artificial Intelligence", "Aerospace & Simulation", "Internet of Things", "Wireless Power Transfer",
  ],
};

/* status: "In development" | "Prototype" | "Live" */
export const projects = [
  {
    id: "01",
    name: "CHRX",
    full: "Chrysso's High-Performance Rotorcraft X",
    status: "In development",
    summary: "A rotorcraft engineering and simulation project. It starts with a conventional quadcopter and studies multirotor configuration, propulsion and power-system considerations.",
    details: "Current focus: an engineering workbench for thrust, payload, motor and propeller performance, and battery considerations.",
    tech: ["Python", "PySide6", "NumPy"],
    image: null,
  },
  {
    id: "02",
    name: "WATTWAY X",
    full: "Wireless EV charging concept",
    status: "Prototype",
    summary: "An academic prototype exploring wireless power transfer for a parked electric vehicle, with electronic monitoring of charging information.",
    details: "Explores transmitter and receiver coil concepts, power conversion and voltage monitoring.",
    tech: ["ESP32", "Power electronics", "LCD status"],
    image: null,
  },
  {
    id: "03",
    name: "ENIGMA",
    full: "Li-Fi visible-light communication",
    status: "Prototype",
    summary: "A visible-light communication project exploring the use of light for wireless data transfer between two boards.",
    details: "Two-board setup with a transmitter and receiver, each with its own display showing the message status.",
    tech: ["Arduino", "Li-Fi", "LCD display"],
    image: "assets/images/enigma-setup-2.jpeg",
    achievement: "Second Prize, Engineers Day project event",
  },
  {
    id: "04",
    name: "SMOKE",
    full: "Lightweight local desktop assistant",
    status: "In development",
    summary: "A concept for a lightweight, locally running assistant with a simple desktop interface and local data storage.",
    details: "Planned: text interaction, task management, SQLite local memory, desktop dashboard, offline operation.",
    tech: ["Python", "PySide6", "SQLite"],
    image: null,
  },
  {
    id: "05",
    name: "TECH PORT",
    full: "Engineering portfolio",
    status: "In development",
    summary: "This website. A showcase of my projects, skills, achievements and certificates.",
    details: "Built with React and Vite, deployed as a static site on GitHub Pages.",
    tech: ["React", "Vite", "Framer Motion"],
    image: null,
  },
];

export const skillGroups = [
  {
    title: "Programming",
    items: [
      { name: "Python", level: "Basic" },
      { name: "C", level: "Learning" },
      { name: "HTML", level: "Basic" },
      { name: "CSS", level: "Basic" },
      { name: "JavaScript", level: "Learning" },
    ],
  },
  {
    title: "Embedded & Hardware",
    items: [
      { name: "Arduino Uno & Nano", level: "Working" },
      { name: "ESP32", level: "Learning" },
      { name: "Sensors & components", level: "Working" },
      { name: "Microcontrollers", level: "Working" },
      { name: "Basic circuits", level: "Working" },
    ],
  },
  {
    title: "Engineering & Tools",
    items: [
      { name: "Circuit design", level: "Basic" },
      { name: "Robotics", level: "Learning" },
      { name: "Drone technology", level: "Learning" },
      { name: "AutoCAD", level: "Basic" },
      { name: "Git & GitHub", level: "Basic" },
      { name: "VS Code", level: "Basic" },
    ],
  },
];

export const LEVELS = {
  Learning: { label: "Learning", width: 35 },
  Basic: { label: "Basic", width: 60 },
  Working: { label: "Working", width: 85 },
};

export const timeline = [
  { when: "Ongoing", title: "B.E. Electrical and Electronics Engineering", where: "Ramco Institute of Technology, Rajapalayam" },
  {
    when: "8 – 20 January 2026",
    title: "Internship: ISRO Mahendragiri / ISRO Propulsion Complex",
    where: null,
    placeholders: ["Department", "Activities and learning outcomes"],
  },
  { when: "2026", title: "II Prize: EEE Innovation Demo Day (Zenith Zone)", where: "Ramco Institute of Technology · 19 September 2026" },
  { when: "2026", title: "III Prize: Poster Competition (Unbound Orbit)", where: "Ramco Institute of Technology · 25 July 2026" },
  { when: "Engineers Day", title: "Second Prize: ENIGMA Li-Fi project", where: "Presented among 12 projects" },
];

/* Certificates: only real PDFs. file = path under public/ */
export const certificates = [
  {
    title: "Python for Data Science",
    category: "nptel",
    issuer: "NPTEL (IIT Madras), SWAYAM",
    date: "Jan–Feb 2025 · 4-week course",
    file: "assets/certificates/nptel-python-data-science-2025.pdf",
  },
  {
    title: "Introduction to Internet of Things",
    category: "nptel",
    issuer: "NPTEL (IIT Kharagpur), SWAYAM",
    date: "Jul–Oct 2026 · 12-week course",
    file: "assets/certificates/nptel-internet-of-things-2026.pdf",
  },
  {
    title: "III Prize · Poster Competition, \"Unbound Orbit\"",
    category: "competition",
    issuer: "Ramco Institute of Technology, Rajapalayam",
    date: "25 July 2026",
    file: "assets/certificates/ramco-unbound-orbit-poster-2026.pdf",
  },
  {
    title: "II Prize · EEE Innovation Demo Day, \"Zenith Zone\"",
    category: "academic",
    issuer: "Ramco Institute of Technology, Dept. of EEE",
    date: "19 September 2026",
    file: "assets/certificates/ramco-zenith-zone-demo-day-2026.pdf",
  },
  {
    title: "ISRO Internship Certificate",
    category: "internship",
    issuer: "ISRO Mahendragiri / ISRO Propulsion Complex",
    date: "8 – 20 January 2026",
    file: null, // placeholder until supplied
  },
];

export const categories = [
  { key: "all", label: "All" },
  { key: "nptel", label: "NPTEL" },
  { key: "internship", label: "Internship" },
  { key: "technical", label: "Technical" },
  { key: "academic", label: "Academic" },
  { key: "competition", label: "Competition" },
];
