export interface ProfileInfo {
  name: string;
  shortName: string;
  location: string;
  degree: string;
  email: string;
  resumeUrl: string;
  engineeringOneLiner: string;
  creativeBioLines: string[];
  links: {
    github: string;
    linkedin: string;
    hnzVisuals: string;
  };
}

export interface EngineeringProject {
  id: string;
  index: string;
  title: string;
  date: string;
  oneLiner: string;
  architectureNote: string;
  stack: string[];
  imageSrc: string;
  imageAlt: string;
  repoUrl?: string;
  demoUrl?: string;
}

export interface PhotoItem {
  id: string;
  index: string;
  filename: string;
  title: string;
  category: string;
  date: string;
  src: string;
  alt: string;
  caption: string;
  storyContext: string;
  shootNotes: string;
}

export interface VideoShowcaseItem {
  id: string;
  index: string;
  filename: string;
  title: string;
  category: "Commissioned" | "Personal" | "Event";
  date: string;
  duration: string;
  summary: string;
  tools: string[];
  posterSrc: string;
  posterAlt: string;
  /** Optional local MP4 path under /videos/... — enables silent hover preview + modal playback */
  videoSrc?: string;
}

export interface LayoutSpreadItem {
  id: string;
  index: string;
  pages: string;
  title: string;
  publication: string;
  date: string;
  role: string;
  src: string;
  alt: string;
  caption: string;
  storyContext: string;
  shootNotes: string;
}

export interface SketchbookPage {
  id: string;
  heading: string;
  subtitle: string;
  bullets: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  note?: string;
}

export const PROFILE: ProfileInfo = {
  name: "Hanz Kirby R. Francia",
  shortName: "Hanz Francia",
  location: "Quezon Province, Philippines",
  degree: "BS Computer Engineering · SLSU ('27)",
  email: "hanzfrancia@slsu.edu.ph",
  resumeUrl: "/resume.pdf",
  engineeringOneLiner:
    "Computer Engineering senior at SLSU building geospatial ML pipelines, Java & web software, and embedded hardware.",
  creativeBioLines: [
    "Founder of HNZ Visuals — candid documentary & campus photography.",
    "Layout and Page Design Director (2024–2025) & Photojournalist (2023–2024) at The Spark SLSU.",
    "Personal and commissioned video editor in Premiere Pro, After Effects, and DaVinci Resolve.",
  ],
  links: {
    github: "https://github.com/hanzuekeobi",
    linkedin: "https://www.linkedin.com/in/hanzkirbyfrancia",
    hnzVisuals: "https://www.facebook.com/profile.php?id=61557760152543",
  },
};

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "quezelco-solar-microgrids",
    index: "01",
    title: "Solar Microgrid Suitability Mapping — QUEZELCO I",
    date: "Dec 2025",
    oneLiner:
      "Geospatial ML pipeline mapping optimal solar microgrid sites across Southern Quezon.",
    architectureNote:
      "Integrates census, solar irradiance, terrain, and feeder datasets in GeoPandas, applying K-Means clustering and Random Forest classification with interactive Folium output maps.",
    stack: ["Python", "GeoPandas", "Scikit-Learn", "Folium"],
    imageSrc: "/projects/quezelco-solar-microgrids.svg",
    imageAlt: "Geospatial suitability schematic for QUEZELCO I solar microgrids",
  },
  {
    id: "tayabas-drrm",
    index: "02",
    title: "Tayabas City DRRM Desktop System",
    date: "Jun 2025",
    oneLiner:
      "Multi-module Java app for incident reporting, evacuation centers, and relief inventory.",
    architectureNote:
      "Object-oriented Java desktop suite covering role authentication, emergency hotlines, incident logging, shelter tracking, relief goods inventory, and disaster action plans with persistent storage.",
    stack: ["Java", "OOP", "Modular GUI", "Persistent Storage"],
    imageSrc: "/projects/tayabas-drrm.svg",
    imageAlt: "Interface schematic for the Tayabas City DRRM Java desktop system",
  },
  {
    id: "fantasy-bookfinds",
    index: "03",
    title: "Fantasy Bookfinds",
    date: "Jan 2025",
    oneLiner:
      "Full-stack PHP/MySQL bookstore with storefront cart, orders, and sales analytics admin.",
    architectureNote:
      "Role-based e-commerce platform with catalog filtering, wishlist, cart, order tracking, and an admin console for product CRUD and sales reporting on Apache.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Apache"],
    imageSrc: "/projects/fantasy-bookfinds.svg",
    imageAlt: "Storefront and admin analytics layout for Fantasy Bookfinds",
  },
  {
    id: "k-chingu",
    index: "04",
    title: "K-Chingu",
    date: "Jan 2025",
    oneLiner:
      "Beginner-friendly K-Pop resource directory for artist discovery, guides, and streaming.",
    architectureNote:
      "Cleanly structured front-end information architecture focused on fast browsing, readable fan guides, merchandise links, and streaming support.",
    stack: ["HTML/CSS", "JavaScript", "UI/UX"],
    imageSrc: "/projects/k-chingu.svg",
    imageAlt: "Navigation layout for the K-Chingu fan resource website",
  },
  {
    id: "chemskill-hardware",
    index: "05",
    title: "ChemSkill Forge & Hardware Prototypes",
    date: "2024–2025",
    oneLiner:
      "JavaFX chemistry learning app paired with ESP32/Arduino circuits and DIY motorized builds.",
    architectureNote:
      "Interactive Java/JavaFX study software alongside hands-on electronics builds including ESP32/Arduino controllers, discrete counter circuits, and custom rechargeable motorized tools.",
    stack: ["Java/JavaFX", "ESP32/Arduino", "Electronics"],
    imageSrc: "/projects/chemskill-hardware.svg",
    imageAlt: "ChemSkill Forge JavaFX interface and ESP32 hardware schematic",
  },
];

export const PHOTO_GALLERY: PhotoItem[] = [
  {
    id: "photo-campus-beat",
    index: "01",
    filename: "campus-beat.jpg",
    title: "Morning Assembly",
    category: "The Spark SLSU",
    date: "2024",
    src: "/photos/hnz-campus-beat.svg",
    alt: "Campus photojournalism placeholder frame",
    caption: "Candid wide frame from campus coverage.",
    storyContext:
      "Shot on assignment documenting student assemblies and unscripted sideline moments in natural daylight.",
    shootNotes: "Slot: public/photos/hnz-campus-beat.jpg",
  },
  {
    id: "photo-candid-portrait",
    index: "02",
    filename: "between-sessions.jpg",
    title: "Quiet Between Programs",
    category: "HNZ Visuals",
    date: "2025",
    src: "/photos/hnz-candid-portrait.svg",
    alt: "Documentary portrait placeholder frame",
    caption: "Unposed portrait framed in window light.",
    storyContext:
      "Part of an HNZ Visuals documentary series capturing organizers and performers just outside the stage.",
    shootNotes: "Slot: public/photos/hnz-candid-portrait.jpg",
  },
  {
    id: "photo-stage-motion",
    index: "03",
    filename: "stage-kinetics.jpg",
    title: "Stage & Crowd Kinetics",
    category: "HNZ Visuals",
    date: "2025",
    src: "/photos/hnz-event-stage.svg",
    alt: "Live event coverage placeholder frame",
    caption: "Peak-action frame balancing stage light and crowd energy.",
    storyContext:
      "Commissioned event coverage prioritizing crisp shutter timing and authentic room atmosphere.",
    shootNotes: "Slot: public/photos/hnz-event-stage.jpg",
  },
  {
    id: "photo-quezon-daylight",
    index: "04",
    filename: "quezon-horizon.jpg",
    title: "Quezon Daylight Study",
    category: "HNZ Visuals",
    date: "2024",
    src: "/photos/hnz-quezon-daylight.svg",
    alt: "Quezon visual essay placeholder frame",
    caption: "Provincial cloud horizons along Lucban–Tayabas.",
    storyContext:
      "Personal visual essay studying everyday transit lines and open daylight skies in Quezon Province.",
    shootNotes: "Slot: public/photos/hnz-quezon-daylight.jpg",
  },
  {
    id: "photo-editorial-feature",
    index: "05",
    filename: "print-opener.jpg",
    title: "Editorial Feature Opener",
    category: "The Spark SLSU",
    date: "2024",
    src: "/photos/hnz-editorial-feature.svg",
    alt: "Publication feature photo placeholder frame",
    caption: "Lead photograph framed for two-page print headlines.",
    storyContext:
      "Composed with intentional upper sky negative space to anchor masthead typography in print.",
    shootNotes: "Slot: public/photos/hnz-editorial-feature.jpg",
  },
];

export const VIDEO_SHOWCASES: VideoShowcaseItem[] = [
  {
    id: "video-event-highlight",
    index: "01",
    filename: "event-highlight.mp4",
    title: "Commissioned Event Highlight",
    category: "Commissioned",
    date: "2025",
    duration: "01:45",
    summary: "Rhythm-driven event recap cut with ambient audio and daylight color grading.",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    posterSrc: "/videos/event-highlight-poster.svg",
    posterAlt: "Poster for Commissioned Event Highlight",
  },
  {
    id: "video-narrative-reel",
    index: "02",
    filename: "narrative-cut.mp4",
    title: "Documentary Short Cut",
    category: "Personal",
    date: "2025",
    duration: "02:30",
    summary: "Story-first montage blending pacing, sound design, and minimal title cards.",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    posterSrc: "/videos/narrative-reel-poster.svg",
    posterAlt: "Poster for Documentary Short Cut",
  },
  {
    id: "video-release-teaser",
    index: "03",
    filename: "release-teaser.mp4",
    title: "Release Teaser Edit",
    category: "Event",
    date: "2024",
    duration: "00:55",
    summary: "Fast-turnaround teaser with kinetic typography and crisp match cuts.",
    tools: ["After Effects", "Premiere Pro"],
    posterSrc: "/videos/release-teaser-poster.svg",
    posterAlt: "Poster for Release Teaser Edit",
  },
];

export const LAYOUT_SPREADS: LayoutSpreadItem[] = [
  {
    id: "layout-spark-feature",
    index: "01",
    pages: "PP. 014–015",
    title: "Feature Double-Page Spread",
    publication: "The Spark SLSU",
    date: "2024–2025",
    role: "Layout & Page Design Director",
    src: "/layouts/spark-feature-spread.svg",
    alt: "Double-page editorial feature spread for The Spark SLSU",
    caption: "12-column print spread balancing photo bleed and baseline typography.",
    storyContext:
      "Directed page architecture and visual rhythm for print and digital releases of The Spark SLSU.",
    shootNotes: "Slot: public/layouts/spark-feature-spread.png",
  },
  {
    id: "layout-spark-folio",
    index: "02",
    pages: "COVER + FOLIO",
    title: "Cover & Folio Grid System",
    publication: "The Spark SLSU",
    date: "2024–2025",
    role: "Layout & Page Design Director",
    src: "/layouts/spark-cover-folio.svg",
    alt: "Cover and folio typography system for The Spark SLSU",
    caption: "Repeatable masthead and section folio templates for publication deadlines.",
    storyContext:
      "Standardized master pages across news, feature, and photo-essay sections.",
    shootNotes: "Slot: public/layouts/spark-cover-folio.png",
  },
  {
    id: "layout-commissioned",
    index: "03",
    pages: "PP. 001–008",
    title: "Commissioned Event Primer",
    publication: "Commissioned Release",
    date: "2025",
    role: "Layout Designer",
    src: "/layouts/commissioned-booklet.svg",
    alt: "Commissioned booklet spread mockup",
    caption: "Multi-page event booklet designed for clean print and PDF readability.",
    storyContext:
      "Organized dense schedules and institutional notes into spacious editorial pages.",
    shootNotes: "Slot: public/layouts/commissioned-booklet.png",
  },
];

export const SKETCHBOOK_PAGES: SketchbookPage[] = [
  {
    id: "page-photo",
    heading: "HNZ Visuals",
    subtitle: "candid frames & campus documentary",
    bullets: [
      "Photojournalist at The Spark SLSU (2023–2024)",
      "Event coverage, candid portraits & visual essays",
      "Natural daylight color & unscripted moments",
    ],
  },
  {
    id: "page-video",
    heading: "Video & Motion",
    subtitle: "personal & commissioned cuts",
    bullets: [
      "Adobe Premiere Pro — rhythm & narrative assembly",
      "After Effects — clean kinetic titles & motion",
      "DaVinci Resolve — natural color grading",
    ],
  },
  {
    id: "page-layout",
    heading: "Editorial Layout",
    subtitle: "print spreads & visual hierarchy",
    bullets: [
      "Layout & Page Design Director, The Spark SLSU (2024–2025)",
      "Multi-page publication spreads & folio grids",
      "Commissioned event primers & visual releases",
    ],
  },
];

export const RECOGNITION_LEADERSHIP: CredentialItem[] = [
  {
    id: "cdc-best-intern",
    title: "Best Intern",
    organization: "Clark Development Corporation (CDC)",
    period: "240h OJT",
    note: "Web development & in-house Digital Literacy Training program",
  },
  {
    id: "giyahero",
    title: "Regional Qualifier (Top 15 / 100+)",
    organization: "GiyaHero Startup Pitch",
    period: "Finalist",
  },
  {
    id: "spark-slsu",
    title: "Layout Director & Photojournalist",
    organization: "The Spark SLSU",
    period: "2023–2025",
    note: "Layout Director (2024–2025) · Photojournalist (2023–2024)",
  },
];

export const EDUCATION_CERTIFICATIONS: CredentialItem[] = [
  {
    id: "slsu-bscpe",
    title: "BS in Computer Engineering",
    organization: "Southern Luzon State University – Main",
    period: "2023–2027",
  },
  {
    id: "cisco-cyber",
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    period: "2025",
  },
  {
    id: "cisco-safety",
    title: "Digital Safety and Security Awareness",
    organization: "Cisco Networking Academy",
    period: "2025",
  },
  {
    id: "ibeso-bosh",
    title: "BOSH Certified Safety Officer 2 (SO2)",
    organization: "IBESO Management Consultancy",
    period: "2025",
  },
  {
    id: "icpep",
    title: "Member",
    organization: "ICPEP",
    period: "2023–Present",
  },
];
