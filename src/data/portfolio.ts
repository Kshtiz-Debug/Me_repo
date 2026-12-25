import restaurantScreenshot from "@/assets/majaa-thindi-restaurant.webp";
import glycoSenseScreenshot from "@/assets/glycosense-dashboard.webp";
import canopyPhoto from "@/assets/photo-canopy.webp";
import cityPhoto from "@/assets/photo-city.webp";
import lampsPhoto from "@/assets/photo-lamps.webp";
import pigeonPhoto from "@/assets/photo-pigeon.webp";
import squirrelPhoto from "@/assets/photo-squirrel.webp";

export const profile = {
  name: "Prakhar Singh",
  role: "AI Product Developer",
  tagline: "AI Product Developer building LLM workflows, RAG systems, and scalable web products.",
  summary:
    "Prakhar Singh is an AI Product Developer pursuing two degrees: a B.Tech in Computer Science and Engineering at BMS Institute of Technology and Management and a BS in Data Science and Applications at IIT Madras, both from 2024 to 2028. He builds API-driven web features and applied AI products using Python, C/C++, JavaScript, SQL, FastAPI, LangGraph, RAG, scikit-learn, Pandas, NumPy, HTML/CSS, Git/GitHub, and Docker.",
  phone: "+91 9005083399",
  github: "https://github.com/Kshtiz-Debug",
  githubHandle: "Kshtiz-Debug",
  linkedin: "https://www.linkedin.com/in/",
  email: "mailto:",
  location: "Bengaluru, India",
} as const;

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "BMS Institute of Technology and Management (BMSIT&M)",
    place: "Bengaluru, India",
    years: "2024 – 2028",
  },
  {
    degree: "BS in Data Science and Applications",
    school: "Indian Institute of Technology Madras (IIT Madras)",
    place: "Chennai, India",
    years: "2024 – 2028",
  },
] as const;

export const experience = [
  {
    role: "Freelance AI Product Developer",
    company: "Early-Stage AI Startup",
    kind: "Freelance",
    years: "2025",
    link: "https://www.majaathindi.in/#",
    bullets: [
      "Built an API-driven pricing integration that connects spreadsheet data to a live client-facing restaurant website, enabling menu and pricing updates without code changes.",
      "Worked directly with founders to translate business workflows into production web features and support full-stack deployment.",
      "Delivered the freelance Majaa Thindi restaurant website for ₹5,000.",
    ],
    relatedProject: "Restaurant Website",
  },
  {
    role: "AI DevOps Intern",
    company: "Spaceborn",
    kind: "Internship",
    years: "2026",
    relatedProject: undefined,
    bullets: [],
  },
] as const;

export type Project = {
  name: string;
  subtitle: string;
  overview: string;
  year?: string;
  category: string;
  screenshot?: string;
  visual: "health" | "legal" | "forecast" | "glucose" | "restaurant" | "schedule" | "vision";
  link?: string;
  github?: string;
  stack: string[];
  bullets: string[];
  details?: {
    architecture?: string;
    challenge?: string;
    outcome?: string;
  };
  award?: string;
};

export const projects: Project[] = [
  {
    name: "VyTal",
    subtitle: "Personal health records and patient-data analysis",
    overview:
      "VyTal is a personal healthcare record management system for organizing and reviewing patient information. It combines structured health data with preprocessing and statistical analysis, with REST APIs supporting data exchange.",
    year: "2024",
    category: "Health technology",
    visual: "health",
    stack: ["Python", "REST APIs", "Statistical Analysis", "Modular Backend"],
    bullets: [
      "Built structured health-record workflows for patient information.",
      "Added preprocessing and statistical analysis to support patient-data interpretation.",
      "Integrated REST APIs to support data exchange between system components.",
    ],
    details: {
      architecture:
        "Structured patient records flow through preprocessing and statistical-analysis steps, with REST APIs supporting system interoperability.",
      challenge:
        "Organize patient information so it can be reviewed and analyzed through a modular system.",
    },
  },
  {
    name: "ClauseWise",
    subtitle: "LLM-assisted contract review grounded in legal source text",
    overview:
      "ClauseWise analyzes legal contracts, flags high-risk clauses, and produces plain-English summaries. It combines large language models with retrieval-augmented generation (RAG) to ground its review in the document.",
    year: "2024",
    category: "AI · Legal",
    visual: "legal",
    stack: ["LLMs", "RAG", "Contract Analysis"],
    bullets: [
      "Built contract parsing and review flows to identify clauses that need attention.",
      "Used LLMs and RAG to flag high-risk language with source-grounded context.",
      "Generated plain-English summaries to make dense contract text easier to review.",
    ],
    award: "2nd place — Cognitive-X Hackathon",
    details: {
      architecture:
        "Legal documents are parsed and passed through an LLM/RAG review flow that returns high-risk clauses and plain-language summaries.",
      challenge:
        "Keep risk flags and explanations grounded in the source contract while making the review easier to understand.",
    },
  },
  {
    name: "GlycoSense",
    subtitle: "Web-based hypoglycemia risk assessment with webcam signals",
    overview:
      "GlycoSense is a Flask web application that estimates hypoglycemia risk from webcam-based physiological signals and clinical context. It combines MediaPipe facial landmarks, pulse and blink proxies, a Random Forest classifier, and Gemini-generated explanations for LOW, MEDIUM, and HIGH risk assessments.",
    year: "2025",
    category: "AI · Healthcare",
    visual: "glucose",
    screenshot: glycoSenseScreenshot,
    link: "https://my-project01-3.onrender.com",
    github: "https://github.com/Kshtiz-Debug/Hypoglycemia",
    stack: [
      "Python",
      "Flask",
      "Random Forest",
      "scikit-learn",
      "MediaPipe",
      "Gemini API",
      "HTML/CSS/JavaScript",
    ],
    bullets: [
      "Built a webcam-based monitoring interface using MediaPipe FaceMesh for blink detection and facial signal capture.",
      "Added pulse, blink-rate, meal-gap, insulin, symptom, and glucose-reading inputs to a Random Forest risk classifier.",
      "Integrated Gemini to explain predictions, generate action plans, answer health-related chat questions, and summarize uploaded reports.",
      "Added LOW/MEDIUM/HIGH risk results, scan history, insights, and caregiver-oriented dashboard views.",
    ],
    details: {
      architecture:
        "Flask serves the web application and prediction APIs. Browser-side MediaPipe extracts facial signals, the Random Forest model classifies risk, and Gemini generates contextual explanations and report summaries.",
      challenge:
        "Combine non-invasive visual signals and user-entered health context into a clear risk interface without presenting the screen as a replacement for clinical glucose measurement.",
      outcome:
        "The repository reports 96% model accuracy and includes a live Render deployment. The system is positioned as an educational and research screening tool.",
    },
  },
  {
    name: "Restaurant Website",
    subtitle: "Responsive Majaa Thindi restaurant website for a paid freelance client",
    overview:
      "This responsive website was built for Majaa Thindi, a Bangalore restaurant client. I delivered the complete frontend experience for a ₹5,000 freelance engagement, with clear navigation for the restaurant story, menu, bestsellers, and contact information.",
    category: "Client web",
    visual: "restaurant",
    screenshot: restaurantScreenshot,
    link: "https://www.majaathindi.in/#",
    stack: ["REST APIs", "Spreadsheet Data Integration", "Responsive Web"],
    bullets: [
      "Built a responsive Majaa Thindi website for a paid ₹5,000 freelance client engagement.",
      "Designed sections for the restaurant story, menu, bestsellers, and contact information.",
      "Delivered a polished food-and-brand presentation that works across desktop and mobile layouts.",
      "Built the client-facing experience with update-friendly menu and pricing workflows.",
    ],
    details: {
      architecture:
        "The website presents the Majaa Thindi brand through responsive story, menu, bestseller, and contact sections.",
      challenge:
        "Translate the restaurant’s real brand and dining information into a clear, usable web experience.",
      outcome: "Delivered and paid for the complete restaurant website engagement for ₹5,000.",
    },
  },
  {
    name: "AI Smart Timetable Generator",
    subtitle: "Multi-constraint academic scheduling with a clash-free web interface",
    overview:
      "The AI Smart Timetable Generator automates academic scheduling around faculty availability and room capacity. Its interactive web interface presents schedules while the constraint engine prevents timetable clashes.",
    year: "2024 – 2025",
    category: "Academic scheduling",
    visual: "schedule",
    link: "https://timetable-1-krdu.onrender.com",
    stack: ["Constraint Optimization", "Academic Scheduling", "Interactive Web UI"],
    bullets: [
      "Modeled academic scheduling around faculty availability and room-capacity constraints.",
      "Built clash-prevention logic to produce schedules without faculty or room conflicts.",
      "Created an interactive web interface for generating and reviewing timetables.",
    ],
    award: "1st place — IEEE Winter of Projects",
    details: {
      architecture:
        "A constraint-based scheduling engine applies faculty and room requirements before presenting the generated timetable in a web interface.",
      challenge:
        "Satisfy faculty-availability and room-capacity constraints while preventing schedule clashes.",
    },
  },
  {
    name: "CamTrace",
    subtitle: "Deep-learning camera identification from sensor-noise patterns",
    overview:
      "CamTrace identifies smartphone camera sources from device-specific sensor-noise patterns in images. It uses a deep-learning pipeline to learn camera fingerprints from image patches.",
    year: "2024",
    category: "Computer vision",
    visual: "vision",
    stack: ["Python", "PyTorch", "ResNet18", "OpenCV"],
    bullets: [
      "Built a computer-vision pipeline to identify smartphone camera sources from sensor-noise patterns.",
      "Applied patch-level preprocessing and a ResNet18 convolutional network to learn camera fingerprints.",
      "Explored EXIF metadata as an additional source of information for robustness.",
    ],
    details: {
      architecture:
        "Image patches are preprocessed for a ResNet18 model that learns device-specific camera fingerprints.",
      challenge:
        "Extract stable camera-source signals from fine-grained sensor-noise patterns in images.",
    },
  },
];

export const photography = [
  {
    image: canopyPhoto,
    alt: "A small bird blends into the green canopy and branches.",
    caption: "A quiet guest in the canopy",
    postUrl: "https://www.instagram.com/become_the.best1/p/DVauMqrjysD/",
    layout: "canopy",
  },
  {
    image: squirrelPhoto,
    alt: "A squirrel sits on the ground, framed by the dark curve of a nearby structure.",
    caption: "A pause in the everyday",
    postUrl: "https://www.instagram.com/become_the.best1/p/DVJTqQzjx_e/",
    layout: "squirrel",
  },
  {
    image: lampsPhoto,
    alt: "A row of small oil lamps glows against the night.",
    caption: "Light after dusk",
    postUrl: "https://www.instagram.com/become_the.best1/p/DUmuIjGj9lo/",
    layout: "lamps",
  },
  {
    image: pigeonPhoto,
    alt: "A pigeon rests on a branch beneath a broad green canopy.",
    caption: "Under the green canopy",
    postUrl: "https://www.instagram.com/become_the.best1/p/DTyigYCko4W/",
    layout: "pigeon",
  },
  {
    image: cityPhoto,
    alt: "A hazy city skyline settles into the early morning light.",
    caption: "The city before the rush",
    postUrl: "https://www.instagram.com/become_the.best1/p/DUCxFQyj1oi/",
    layout: "city",
  },
] as const;

export const beyondStories = [
  {
    icon: "creative",
    eyebrow: "Creative practice",
    title: "Make it, edit it, share it.",
    description:
      "I experimented with growing a YouTube channel and managed creative Instagram work. Those projects gave me hands-on practice in planning, producing, and promoting content.",
    detail: "DaVinci Resolve · VN Video Editor · Adobe Lightroom",
  },
  {
    icon: "campus",
    eyebrow: "In progress · Campus product",
    title: "Designing for a real campus community.",
    description:
      "I’m working on a responsive UX website for my college cluster, learning to separate user requirements from system requirements and apply the fundamentals of the SDLC.",
    detail: "User needs · Responsive UX · SDLC fundamentals",
  },
  {
    icon: "community",
    eyebrow: "Hackathons & people",
    title: "Build together, learn quickly.",
    description:
      "I’ve taken part in hackathons inside and outside college, collaborating with new teams, learning under time constraints, and building connections with fellow makers.",
    detail: "Collaboration · Rapid prototyping · Community",
  },
  {
    icon: "chess",
    eyebrow: "District-level chess",
    title: "Always thinking a few moves ahead.",
    description:
      "I’ve played chess at district level. My Chess.com profile is there for anyone who wants to challenge me to a game.",
    detail: "Chess.com profile",
    link: "https://www.chess.com/member/ramsiyaramsiya",
  },
  {
    icon: "movement",
    eyebrow: "Movement & consistency",
    title: "A life outside the screen.",
    description:
      "I’ve completed multiple 5K and 10K races, and enjoy gym training, sprinting, badminton, table tennis, tennis, and reading.",
    detail: "Endurance · Strength · Sport · Books",
  },
] as const;

export const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "C/C++", "JavaScript", "SQL"],
  },
  {
    title: "Backend & APIs",
    items: ["FastAPI", "REST APIs"],
  },
  {
    title: "AI & Machine Learning",
    items: ["LangGraph", "RAG", "Scikit-learn"],
  },
  {
    title: "Data & Analysis",
    items: ["Pandas", "NumPy"],
  },
  {
    title: "Tools & Development",
    items: ["HTML/CSS", "Git/GitHub", "Docker"],
  },
] as const;

export const achievements = [
  {
    title: "1st place — IEEE Winter of Projects",
    detail:
      "Awarded for the AI Smart Timetable Generator, a multi-constraint academic scheduling system.",
  },
  {
    title: "2nd Place — Cognitive-X Hackathon",
    detail: "Awarded by Epoch Society for ClauseWise, an AI-powered legal document analyzer.",
  },
  {
    title: "LeetCode — 120+ problems solved",
    detail: "Consistent practice across data structures, algorithms, and problem solving.",
  },
  {
    title: "Open source on GitHub",
    detail: "Projects and experiments published at github.com/Kshtiz-Debug.",
  },
] as const;
