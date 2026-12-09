import type { PortfolioMode } from "@/context/ModeContext";

export interface ProfileInfo {
  wordmark: string;
  name: string;
  firstName: string;
  lastName: string;
  eyebrow: string;
  subheadline: string;
  email: string;
  location: string;
  coordinates: string;
  degreeSummary: string;
  portraitSrc: string;
  resumeUrl: string;
  links: {
    hnzVisuals: string;
    linkedin: string;
    github: string;
  };
}

export interface EngineeringProject {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  date: string;
  category: string;
  summary: string;
  architectureNote: string;
  stack: string[];
  featured?: boolean;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  repoUrl?: string;
  demoUrl?: string;
}

export interface PhotoItem {
  id: string;
  index: string;
  frameCode: string;
  title: string;
  category: string;
  date: string;
  src: string;
  alt: string;
  caption: string;
  storyContext: string;
  shootNotes: string;
  tiltClass: string;
}

export interface VideoShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: "Commissioned" | "Personal" | "Event Coverage";
  date: string;
  duration: string;
  timecode: string;
  summary: string;
  role: string;
  tools: string[];
  posterSrc: string;
  posterAlt: string;
  /** Optional local MP4 path under /videos/... — enables silent hover preview + modal video playback */
  videoSrc?: string;
  featured?: boolean;
}

export interface LayoutSpreadItem {
  id: string;
  index: string;
  pages: string;
  title: string;
  publication: string;
  date: string;
  role: string;
  summary: string;
  src: string;
  alt: string;
  caption: string;
  storyContext: string;
  shootNotes: string;
}

export interface SkillBandRow {
  id: string;
  index: string;
  category: string;
  subtitle: string;
  tools: string[];
  discipline: "engineering" | "creative" | "both";
}

export interface FolderHighlightCard {
  id: string;
  tag: string;
  title: string;
  meta: string;
  imageSrc: string;
  targetHref: string;
  targetMode: PortfolioMode;
}

export interface CredentialItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  detail: string;
  tag: string;
}

export const PROFILE: ProfileInfo = {
  wordmark: "HANZ.FRANCIA",
  name: "Hanz Kirby R. Francia",
  firstName: "Hanz Kirby",
  lastName: "Francia",
  eyebrow: "Computer Engineering Senior • Visual Storyteller",
  subheadline:
    "Half circuit bench, half 35mm contact sheet—building geospatial ML pipelines, structured Java & PHP/MySQL software, and embedded prototypes alongside HNZ Visuals photojournalism, video editing, and print layout design.",
  email: "hanzfrancia@slsu.edu.ph",
  location: "Quezon Province, Philippines",
  coordinates: "14.1133° N, 121.5554° E",
  degreeSummary: "BS Computer Engineering • SLSU Main Campus ('27)",
  portraitSrc: "/photos/hanz-portrait.svg",
  resumeUrl: "/resume.pdf",
  links: {
    hnzVisuals: "https://www.facebook.com/profile.php?id=61557760152543",
    linkedin: "https://www.linkedin.com/in/hanzkirbyfrancia",
    github: "https://github.com/hanzuekeobi",
  },
};

export const HERO_TYPEWRITER_LINES: Record<PortfolioMode, string[]> = {
  all: [
    "I map solar microgrids with geospatial machine learning.",
    "I shoot candid documentary frames for HNZ Visuals.",
    "I architect Java desktop & PHP/MySQL web systems.",
    "I direct publication spreads & cut narrative video reels.",
  ],
  engineering: [
    "I build geospatial ML pipelines with GeoPandas & Scikit-Learn.",
    "I engineer modular Java & full-stack PHP/MySQL systems.",
    "I prototype ESP32/Arduino circuits & custom motorized tools.",
  ],
  creative: [
    "I capture documentary & campus stories under HNZ Visuals.",
    "I cut commissioned reels in Premiere Pro, After Effects & Resolve.",
    "I design print publication spreads for The Spark SLSU.",
  ],
};

export const TICKER_ITEMS = [
  "GEOSPATIAL ML",
  "HNZ VISUALS",
  "JAVA & FULL-STACK SYSTEMS",
  "PHOTOJOURNALISM",
  "EDITORIAL LAYOUT",
  "ESP32 HARDWARE",
  "BEST INTERN • CDC",
  "THE SPARK SLSU",
];

export const MODE_META: Record<
  PortfolioMode,
  {
    label: string;
    shortLabel: string;
    lensTitle: string;
    focusItems: string[];
  }
> = {
  all: {
    label: "All",
    shortLabel: "Dual-Discipline",
    lensTitle: "Balanced Editorial Bridge",
    focusItems: [
      "Geospatial ML",
      "Full-Stack & Java Systems",
      "Photojournalism",
      "Video & Layout",
    ],
  },
  engineering: {
    label: "Engineering",
    shortLabel: "Blueprint Spec",
    lensTitle: "Engineering & Hardware Bench",
    focusItems: [
      "Python (GeoPandas, Scikit-Learn)",
      "Java",
      "PHP/MySQL",
      "Hardware Prototyping",
    ],
  },
  creative: {
    label: "Visual Media",
    shortLabel: "Visual Studio",
    lensTitle: "HNZ Visuals & Editorial Press",
    focusItems: [
      "HNZ Visuals",
      "Photojournalism",
      "Commissioned & Personal Video",
      "Editorial Layout",
    ],
  },
};

export const FOLDER_CARDS: FolderHighlightCard[] = [
  {
    id: "folder-gis",
    tag: "01 / GIS + ML",
    title: "QUEZELCO I Solar Microgrids",
    meta: "Python • GeoPandas • Dec 2025",
    imageSrc: "/projects/quezelco-solar-microgrids.svg",
    targetHref: "#engineering-track",
    targetMode: "engineering",
  },
  {
    id: "folder-hnz",
    tag: "P01 / HNZ VISUALS",
    title: "Campus Documentary & Candid Sets",
    meta: "Photojournalism • 35mm Framing",
    imageSrc: "/photos/hnz-campus-beat.svg",
    targetHref: "#visual-track",
    targetMode: "creative",
  },
  {
    id: "folder-spark",
    tag: "L01 / THE SPARK SLSU",
    title: "Double-Page Print Spreads",
    meta: "Layout Director • 2024–2025",
    imageSrc: "/layouts/spark-feature-spread.svg",
    targetHref: "#layout-spreads",
    targetMode: "creative",
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "quezelco-solar-microgrids",
    index: "01",
    title: "Geospatial & ML Suitability Mapping for Solar Microgrids in QUEZELCO I",
    shortTitle: "QUEZELCO I Solar Microgrid GIS",
    date: "Dec 2025",
    category: "Geospatial Machine Learning",
    summary:
      "Spatial data and machine learning pipeline identifying optimal solar microgrid sites in Southern Quezon by integrating census, solar irradiance, terrain, and infrastructure datasets.",
    architectureNote:
      "Multi-layer spatial joins in GeoPandas feed K-Means spatial clustering and Random Forest suitability scoring, rendered into interactive Folium candidate inspection maps.",
    stack: [
      "Python",
      "GeoPandas",
      "Scikit-Learn (K-Means & Random Forest)",
      "Folium",
    ],
    featured: true,
    imageSrc: "/projects/quezelco-solar-microgrids.svg",
    imageAlt:
      "Geospatial suitability map schematic for solar microgrid candidate sites across Southern Quezon",
    imageCaption: "Spatial overlay — Southern Quezon irradiance, terrain & feeder proximity",
  },
  {
    id: "tayabas-drrm",
    index: "02",
    title: "Tayabas City Disaster Risk Reduction and Management System",
    shortTitle: "Tayabas City DRRM System",
    date: "June 2025",
    category: "Desktop Systems Architecture",
    summary:
      "Multi-module Java desktop application for local disaster preparedness and response, featuring user authentication, emergency hotlines, incident reporting, evacuation center tracking, relief goods inventory, and disaster action plans.",
    architectureNote:
      "Structured with object-oriented separation across auth, dispatch incident logging, shelter occupancy tracking, and local persistent storage.",
    stack: ["Java", "OOP", "Modular GUI", "Persistent Storage"],
    imageSrc: "/projects/tayabas-drrm.svg",
    imageAlt:
      "Interface layout schematic for the Tayabas City Disaster Risk Reduction and Management desktop application",
    imageCaption: "Multi-module command view — incident logs, evacuation & relief inventory",
  },
  {
    id: "fantasy-bookfinds",
    index: "03",
    title: "Fantasy Bookfinds — Full-Stack Bookstore Website",
    shortTitle: "Fantasy Bookfinds Bookstore",
    date: "Jan 2025",
    category: "Full-Stack E-Commerce",
    summary:
      "Complete e-commerce bookstore featuring role-based authentication, catalog search/filtering, shopping cart, wishlist, order management, and an admin dashboard with sales analytics and product CRUD operations.",
    architectureNote:
      "Relational MySQL schema powering customer storefront sessions, checkout workflows, and an administrative sales telemetry & inventory console on Apache/PHP.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Apache"],
    imageSrc: "/projects/fantasy-bookfinds.svg",
    imageAlt:
      "Storefront and admin analytics wireframe for Fantasy Bookfinds full-stack bookstore",
    imageCaption: "Catalog filtering, order flow & role-based admin analytics",
  },
  {
    id: "k-chingu",
    index: "04",
    title: "K-Chingu — K-Pop Fan Resource Website",
    shortTitle: "K-Chingu Resource Hub",
    date: "Jan 2025",
    category: "Front-End & Information Architecture",
    summary:
      "Structured, beginner-friendly web resource hub covering artist discovery, fan guides, merchandise, and streaming support, designed for clean navigation and readability.",
    architectureNote:
      "Organized into scannable onboarding directories and lightweight semantic markup focused on rapid browsing and zero visual clutter.",
    stack: ["HTML/CSS", "JavaScript", "UI/UX Design"],
    imageSrc: "/projects/k-chingu.svg",
    imageAlt:
      "Structured editorial navigation layout for the K-Chingu K-Pop fan resource website",
    imageCaption: "Structured artist index, beginner guides & streaming directory",
  },
  {
    id: "chemskill-hardware",
    index: "05",
    title: "ChemSkill Forge & Hardware/DIY Prototypes",
    shortTitle: "ChemSkill Forge & ESP32 Hardware",
    date: "2024 – 2025",
    category: "Interactive Software & Embedded Hardware",
    summary:
      "Interactive Java/JavaFX chemistry learning application alongside physical electronics builds (ESP32/Arduino microcontrollers, custom counter circuits, and custom rechargeable motorized tools).",
    architectureNote:
      "Combines interactive JavaFX educational modules with hands-on microcontroller firmware, discrete logic counter circuits, and custom Li-ion motorized tool builds.",
    stack: ["Java/JavaFX", "ESP32/Arduino", "Embedded Electronics"],
    imageSrc: "/projects/chemskill-hardware.svg",
    imageAlt:
      "ChemSkill Forge JavaFX interface alongside ESP32 microcontroller and counter circuit bench schematic",
    imageCaption: "JavaFX learning modules paired with ESP32/Arduino & discrete circuit builds",
  },
];

export const HNZ_VISUALS_INTRO = {
  title: "HNZ Visuals — Photography & Photojournalism",
  summary:
    "Independent photography brand and visual archive covering candid documentary moments, campus events, and visual storytelling, building on formal photojournalism tenure at The Spark SLSU (2023–2024).",
  ctaTitle: "Browse complete galleries on HNZ Visuals",
  ctaDescription:
    "Event albums, candid documentary coverage, and booking inquiries live on the HNZ Visuals Facebook page.",
  ctaLabel: "Open HNZ Visuals (Facebook)",
};

export const PHOTO_GALLERY: PhotoItem[] = [
  {
    id: "photo-documentary-campus",
    index: "P01",
    frameCode: "FRAME 01A",
    title: "Morning Assembly & Campus Beat",
    category: "Photojournalism • The Spark SLSU",
    date: "2024",
    src: "/photos/hnz-campus-beat.svg",
    alt: "Editorial placeholder frame for campus photojournalism coverage by HNZ Visuals",
    caption: "Candid wide frame from campus-wide coverage for The Spark SLSU.",
    storyContext:
      "Shot on assignment documenting student assemblies and unscripted sideline moments—prioritizing natural daylight contrast and clean foreground framing.",
    shootNotes:
      "Drop-in slot: public/photos/hnz-campus-beat.jpg • 35mm documentary framing, daylight ambient.",
    tiltClass: "md:-rotate-[1.4deg] hover:rotate-0",
  },
  {
    id: "photo-candid-portrait",
    index: "P02",
    frameCode: "FRAME 02A",
    title: "Quiet Between Programs",
    category: "Documentary Portrait • HNZ Visuals",
    date: "2025",
    src: "/photos/hnz-candid-portrait.svg",
    alt: "Editorial placeholder frame for candid portrait work by HNZ Visuals",
    caption: "Unposed portrait framed in window light between event sessions.",
    storyContext:
      "Part of an ongoing HNZ Visuals documentary series capturing performers, organizers, and volunteers just outside the spotlight.",
    shootNotes:
      "Drop-in slot: public/photos/hnz-candid-portrait.jpg • 50mm prime, shallow depth of field.",
    tiltClass: "md:rotate-[1.2deg] hover:rotate-0",
  },
  {
    id: "photo-stage-motion",
    index: "P03",
    frameCode: "FRAME 03A",
    title: "Stage & Crowd Kinetics",
    category: "Event Coverage • HNZ Visuals",
    date: "2025",
    src: "/photos/hnz-event-stage.svg",
    alt: "Editorial placeholder frame for live event photography by HNZ Visuals",
    caption: "Peak-action event frame balancing stage highlights and crowd reaction.",
    storyContext:
      "Commissioned coverage capturing both headliner cues and audience energy with fast shutter discipline and minimal post-processing.",
    shootNotes:
      "Drop-in slot: public/photos/hnz-event-stage.jpg • Fast shutter, high-ISO clean grain.",
    tiltClass: "md:-rotate-[0.9deg] hover:rotate-0",
  },
  {
    id: "photo-quezon-horizon",
    index: "P04",
    frameCode: "FRAME 04A",
    title: "Southern Quezon Daylight Study",
    category: "Visual Essay • HNZ Visuals",
    date: "2024",
    src: "/photos/hnz-quezon-daylight.svg",
    alt: "Editorial placeholder frame for Southern Quezon visual essay by HNZ Visuals",
    caption: "Architectural lines and provincial sky tones along Lucban–Tayabas.",
    storyContext:
      "Personal visual storytelling set examining everyday transit corridors, heritage structures, and daylight cloud patterns across Quezon Province.",
    shootNotes:
      "Drop-in slot: public/photos/hnz-quezon-daylight.jpg • Natural overcast-to-sunlight tonal balance.",
    tiltClass: "md:rotate-[1.5deg] hover:rotate-0",
  },
  {
    id: "photo-commencement",
    index: "P05",
    frameCode: "FRAME 05A",
    title: "Editorial Feature Frame",
    category: "Photojournalism • The Spark SLSU",
    date: "2023 – 2024",
    src: "/photos/hnz-editorial-feature.svg",
    alt: "Editorial placeholder frame for publication feature photography by HNZ Visuals",
    caption: "Lead opener photograph composed specifically for two-page print spreads.",
    storyContext:
      "Composed with intentional negative sky space on the upper third to anchor headline typography during publication layout production.",
    shootNotes:
      "Drop-in slot: public/photos/hnz-editorial-feature.jpg • Composed for print bleed & masthead clearance.",
    tiltClass: "md:-rotate-[1.1deg] hover:rotate-0",
  },
];

export const VIDEO_SHOWCASE_INTRO = {
  title: "Video Editing — Personal & Commissioned Showcases",
  summary:
    "Event highlights, narrative reels, and commissioned video edits crafted in Adobe Premiere Pro, After Effects, and DaVinci Resolve.",
};

export const VIDEO_SHOWCASES: VideoShowcaseItem[] = [
  {
    id: "video-event-highlight",
    index: "V01",
    title: "Commissioned Event Highlight Reel",
    category: "Commissioned",
    date: "2025",
    duration: "01:45",
    timecode: "00:00:00:00 — 00:01:45:12",
    summary:
      "Rhythm-driven event recap cut to live ambient audio and music beds, combining handheld crowd moments, title cards, and daylight color grading.",
    role: "Lead Editor & Colorist",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects"],
    posterSrc: "/videos/event-highlight-poster.svg",
    posterAlt: "Poster frame for Commissioned Event Highlight Reel",
    featured: true,
  },
  {
    id: "video-narrative-reel",
    index: "V02",
    title: "Documentary & Narrative Short Cut",
    category: "Personal",
    date: "2025",
    duration: "02:30",
    timecode: "00:01:45:13 — 00:04:15:08",
    summary:
      "Story-first montage pairing voiceover pacing, environmental sound design, and clean typographic lower-thirds for editorial storytelling.",
    role: "Director, Shooter & Editor",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    posterSrc: "/videos/narrative-reel-poster.svg",
    posterAlt: "Poster frame for Documentary and Narrative Short Cut",
  },
  {
    id: "video-motion-promo",
    index: "V03",
    title: "Organization & Release Teaser Edit",
    category: "Event Coverage",
    date: "2024",
    duration: "00:55",
    timecode: "00:04:15:09 — 00:05:10:00",
    summary:
      "Fast-turnaround social and launch teaser featuring kinetic editorial typography, rhythmic match cuts, and clean transition pacing.",
    role: "Motion & Video Editor",
    tools: ["After Effects", "Adobe Premiere Pro"],
    posterSrc: "/videos/release-teaser-poster.svg",
    posterAlt: "Poster frame for Organization and Release Teaser Edit",
  },
];

export const LAYOUT_SHOWCASE_INTRO = {
  title: "Editorial & Publication Layout Design",
  summary:
    "Multi-page publication spreads and visual communication layouts produced as Layout and Page Design Director at The Spark SLSU (2024–2025) and for commissioned releases.",
};

export const LAYOUT_SPREADS: LayoutSpreadItem[] = [
  {
    id: "layout-spark-feature-spread",
    index: "L01",
    pages: "PP. 014 — 015",
    title: "Feature Story Double-Page Spread",
    publication: "The Spark SLSU",
    date: "2024 – 2025",
    role: "Layout & Page Design Director",
    summary:
      "Modular multi-column feature spread balancing full-bleed documentary photography, pull quotes, and strict baseline grid alignment.",
    src: "/layouts/spark-feature-spread.svg",
    alt: "Double-page editorial feature spread mockup for The Spark SLSU",
    caption: "Two-page feature layout built on a 12-column editorial print grid.",
    storyContext:
      "Directed page architecture, typographic hierarchy, and photo-crop rhythm across print and digital issues of The Spark SLSU.",
    shootNotes:
      "Drop-in slot: public/layouts/spark-feature-spread.png • CMYK print spec, 12-col modular grid.",
  },
  {
    id: "layout-spark-cover-folio",
    index: "L02",
    pages: "COVER + FOLIO",
    title: "Publication Cover & Issue Folio System",
    publication: "The Spark SLSU",
    date: "2024 – 2025",
    role: "Layout & Page Design Director",
    summary:
      "Cohesive masthead lockups, section openers, and running folio templates designed to unify news, literary, and visual photo-essay sections.",
    src: "/layouts/spark-cover-folio.svg",
    alt: "Cover and folio typography system mockup for The Spark SLSU",
    caption: "Standardized cover grid and section folio templates for multi-editor workflows.",
    storyContext:
      "Created repeatable master pages and typographic style sheets so layout staff could ship consistent spreads under publication deadlines.",
    shootNotes:
      "Drop-in slot: public/layouts/spark-cover-folio.png • Master grid & typographic hierarchy system.",
  },
  {
    id: "layout-commissioned-release",
    index: "L03",
    pages: "PP. 001 — 008",
    title: "Commissioned Visual Communication Collateral",
    publication: "Commissioned Releases",
    date: "2025",
    role: "Editorial & Layout Designer",
    summary:
      "Clean multi-page event primers, program booklets, and announcement grids prioritizing scannability and structured information hierarchy.",
    src: "/layouts/commissioned-booklet.svg",
    alt: "Multi-page commissioned publication spread mockup",
    caption: "Commissioned booklet and information layout designed for print and PDF distribution.",
    storyContext:
      "Translated dense schedules, speaker profiles, and institutional notes into readable editorial spreads with disciplined whitespace.",
    shootNotes:
      "Drop-in slot: public/layouts/commissioned-booklet.png • High-res print & digital PDF spread.",
  },
];

export const SKILL_BAND_ROWS: SkillBandRow[] = [
  {
    id: "skills-geospatial",
    index: "01",
    category: "Geospatial & ML",
    subtitle: "Spatial pipelines, clustering & predictive site analysis",
    tools: [
      "Python",
      "GeoPandas",
      "Scikit-Learn",
      "K-Means Clustering",
      "Random Forest",
      "Folium",
      "GIS Raster & Vector Data",
    ],
    discipline: "engineering",
  },
  {
    id: "skills-software",
    index: "02",
    category: "Software & Web",
    subtitle: "Desktop modules, relational databases & front-end UI",
    tools: [
      "Java",
      "JavaFX",
      "OOP Architecture",
      "PHP",
      "MySQL",
      "Apache",
      "TypeScript",
      "Next.js",
      "JavaScript",
      "HTML / CSS",
    ],
    discipline: "engineering",
  },
  {
    id: "skills-hardware",
    index: "03",
    category: "Hardware & Embedded",
    subtitle: "Microcontrollers, logic circuits & custom bench builds",
    tools: [
      "ESP32",
      "Arduino",
      "Embedded Electronics",
      "Custom Counter Circuits",
      "Motorized DIY Tools",
      "Hardware Prototyping",
    ],
    discipline: "engineering",
  },
  {
    id: "skills-photo-video",
    index: "04",
    category: "Photo & Video",
    subtitle: "Documentary coverage, narrative cuts & color pipelines",
    tools: [
      "HNZ Visuals",
      "Photojournalism",
      "Event Documentary",
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "DaVinci Resolve",
      "Color Grading",
    ],
    discipline: "creative",
  },
  {
    id: "skills-editorial",
    index: "05",
    category: "Editorial & Layout",
    subtitle: "Multi-page print systems, grids & visual hierarchy",
    tools: [
      "The Spark SLSU",
      "Publication Spreads",
      "12-Column Print Grids",
      "Typography Hierarchy",
      "Issue Folio Systems",
      "Visual Communication",
    ],
    discipline: "creative",
  },
];

export const RECOGNITION_LEADERSHIP: CredentialItem[] = [
  {
    id: "cdc-best-intern",
    title: "Best Intern",
    organization: "Clark Development Corporation (CDC)",
    period: "240-Hour OJT",
    detail:
      "Recognized for technical web development contributions and spearheading an in-house Digital Literacy Training & Awareness program during the 240-hour on-the-job training internship.",
    tag: "Recognition",
  },
  {
    id: "giyahero-finalist",
    title: "Regional Qualifier (Top 15 of 100+ Entries)",
    organization: "GiyaHero",
    period: "Finalist",
    detail:
      "Startup pitch competition finalist selected into the Top 15 among over 100 regional entries.",
    tag: "Competition",
  },
  {
    id: "spark-slsu-leadership",
    title: "Layout and Page Design Director & Photojournalist",
    organization: "The Spark SLSU",
    period: "2023 – 2025",
    detail:
      "Served as Layout and Page Design Director (2024–2025) guiding multi-page publication spreads and editorial visual identity, following tenure as Photojournalist (2023–2024).",
    tag: "Leadership",
  },
];

export const EDUCATION_CERTIFICATIONS: CredentialItem[] = [
  {
    id: "slsu-bscpe",
    title: "BS in Computer Engineering",
    organization: "Southern Luzon State University (SLSU) – Main Campus",
    period: "Sept 2023 – July 2027",
    detail:
      "Undergraduate senior focusing on software systems, geospatial machine learning, embedded microcontrollers, and engineering design.",
    tag: "Education",
  },
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    period: "2025",
    detail:
      "Foundational network defense, threat intelligence, and security architecture principles.",
    tag: "Certification",
  },
  {
    id: "cisco-digital-safety",
    title: "Digital Safety and Security Awareness",
    organization: "Cisco Networking Academy",
    period: "2025",
    detail:
      "Applied digital hygiene, operational privacy, and workplace security awareness.",
    tag: "Certification",
  },
  {
    id: "ibeso-bosh-so2",
    title: "Basic Occupational Safety and Health (BOSH) Certified Safety Officer 2 (SO2)",
    organization: "IBESO Management Consultancy Services",
    period: "2025",
    detail:
      "Certified SO2 occupational safety compliance for laboratory, technical, and industrial environments.",
    tag: "Certification",
  },
  {
    id: "icpep-member",
    title: "Member",
    organization: "Institute of Computer Engineers of the Philippines (ICPEP)",
    period: "2023 – Present",
    detail:
      "Active national computer engineering student affiliate participating in engineering conferences and technical initiatives.",
    tag: "Affiliation",
  },
];
