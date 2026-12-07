import { Code2, PenTool, Database, Cog, Box } from "lucide-react";

export const navItems = [
  "Home",
  "About",
  "Experience",
  "Work",
  "Playground",
  "Skills",
  "Education",
  "Contact",
];

export const experiences = [
  {
    company: "UST",
    role: "Frontend Designer and Developer",
    location: "Trivandrum",
    date: "January 2024 — November 2026",
    title: "Enterprise Healthcare Information Platform",
    client: "Confidential US Healthcare Client",
    description:
      "Modernized a 15-year-old enterprise healthcare metadata platform for a confidential US healthcare client.",
    achievement:
      "Recognized by the client for introducing useful features that reduced effort and improved workflows.",
    tech: ["React", "TypeScript", "Figma", "Azure DevOps", "Bitbucket"],
  },
  {
    company: "NTRL",
    role: "Full Stack Developer · Web Designer and Developer · Mobile Designer and Developer",
    location: "Remote",
    date: "January 2026 — July 2026",
    description:
      "Built an end-to-end digital fitness ecosystem comprising public website, admin portal, coach portal and mobile application.",
    achievement:
      "Designed and developed the complete platform, including a 60+ screen production app released on the Apple App Store and Google Play Store.",
    tech: ["React", "React Native", "TypeScript", "Figma", "GitHub"],
  },
  {
    company: "Codemure",
    role: "Founder · Full Stack Developer and UI/UX Designer",
    location: "Kerala, India · Remote",
    date: "September 2026 — Present",
    title: "Digital Product and Development Studio",
    description:
      "Founded Codemure to build digital products, web and mobile applications, and practical online tools, while providing development and design services for businesses and students.",
    achievement:
      "Built and launched the Codemure website and online tools platform, establishing a digital presence for its products, development services, and student-focused offerings.",
    tech: [
      "React", "TypeScript", "Next.js", "React Native", "Supabase", "Figma", "Git", ],
  },
];

type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  tech: string[];
  cover: ProjectImage & { label?: string };
  screenshot?: ProjectImage & { caption: string };
  note?: string;
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "flowspace",
    title: "FLOWSPACE",
    subtitle: "Project & Team Management SaaS",
    description:
      "An interactive SaaS concept for managing projects, tasks, and team activity. Launch a fictional studio without signing up, manage work across four synchronized views, and see changes reflected in progress and reporting.",
    highlights: [
      "Built synchronized Kanban, list, calendar, and timeline views from a single task data model.",
      "Implemented drag-and-drop task ordering, keyboard-accessible status changes, subtasks, comments, and a global command palette.",
      "Built analytics for project progress, deadlines, and team workload, with CSV export based on the current workspace data.",
      "Added light and dark themes, mobile navigation, and versioned browser storage with a demo reset.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Zustand", "Zod", "CSS", "dnd-kit", "Lucide", "Vitest", "Playwright"],
    cover: {
      src: "/projects/flowspace.webp",
      alt: "FLOWSPACE workspace overview presented in desktop and mobile layouts",
    },
    screenshot: {
      src: "/projects/flowspace-workspace.webp",
      alt: "FLOWSPACE workspace dashboard with project progress, upcoming tasks, and activity",
      caption: "Workspace dashboard",
    },
    href: "https://portfolio-flowspace.vercel.app",
    featured: true,
  },
  {
    id: "afterhours",
    title: "AFTERHOURS",
    subtitle: "Event Discovery & Ticket Booking Platform",
    description:
      "A responsive ticketing demo for 20 fictional events across five cities. Cinematic photography and editorial typography frame the booking journey, from discovery and seat selection to simulated checkout and printable digital passes.",
    highlights: [
      "Built event and venue discovery with instant search, saved events, and shareable filters for city, category, date, and price.",
      "Developed interactive SVG seat maps for arenas and theatres with zoom, pan, price filters, and a keyboard-accessible seat list.",
      "Built a shared pricing engine so ticket totals, service fees, and promo discounts stay consistent through checkout.",
      "Generated printable QR passes and booking history. Demo cancellations restore availability for the selected performance in the current browser.",
      "Verified both booking flows with Playwright and checked nine widths from 320px to 1920px.",
    ],
    tech: [
      "Next.js", "React", "TypeScript", "CSS", "Zustand", "Zod",
      "React Hook Form", "SVG", "Lucide", "QRCode", "Vitest", "Playwright", "Lighthouse",
    ],
    cover: {
      src: "/projects/afterhours.webp",
      alt: "AFTERHOURS concert discovery homepage beside a mobile digital ticket with a QR code",
    },
    screenshot: {
      src: "/projects/afterhours-seat-summary.webp",
      alt: "AFTERHOURS venue seat map with selected seats and a booking summary",
      caption: "Seat map and booking summary",
    },
    href: "https://portfolio-afterhours.vercel.app",
  },
  {
    id: "ntrl",
    title: "NTRL",
    subtitle: "Digital Fitness Ecosystem",
    description:
      "An end-to-end fitness coaching platform spanning a public website, admin and coach portals, and a mobile app for nutrition, training, check-ins, and progress tracking.",
    highlights: [
      "Designed the product interfaces across the web and mobile experience.",
      "Built the public website, admin portal, and coach portal.",
      "Designed and developed more than 60 mobile screens.",
      "Released the production app on the Apple App Store and Google Play.",
    ],
    tech: ["React", "React Native", "TypeScript", "Figma", "GitHub", "Vercel"],
    cover: {
      src: "/projects/ntrl.webp",
      alt: "NTRL website showing the coaching hub and its progress, nutrition, training, and check-in screens",
    },
    href: "https://ntrl.global",
  },
  {
    id: "volt",
    title: "VOLT",
    subtitle: "Premium Electronics E-Commerce Platform",
    description:
      "A self-initiated storefront for a fictional premium audio brand. Shoppers can discover products, configure the flagship headphones, and place a simulated order that appears in their local order history.",
    highlights: [
      "Designed a responsive storefront and original product imagery for 12 products across four categories.",
      "Built a headphone configurator with four finishes, multiple product views, optional accessories, and live pricing.",
      "Implemented searchable, shareable filters, side-by-side comparison, and a persistent wishlist and shopping bag.",
      "Created a four-step demo checkout with discount codes, shipping options, order confirmation, and local order history.",
      "Verified the experience with 25 automated tests and responsive browser checks at nine viewport widths.",
    ],
    tech: ["Next.js", "React", "TypeScript", "CSS", "Zustand", "Vitest", "Playwright"],
    cover: {
      src: "/projects/volt.webp",
      alt: "VOLT storefront hero featuring the H1 Signature headphones against a black and lime backdrop",
    },
    href: "https://portfolio-volt.vercel.app",
  },
  {
    id: "forma",
    title: "FORMA",
    subtitle: "Architecture & Interior Design Website",
    description:
      "A self-initiated website for a fictional architecture and interior design studio. Original architectural imagery and editorial typography frame six design concepts, three journal articles, and a project enquiry demo.",
    highlights: [
      "Designed a custom SVG wordmark, an asymmetric editorial grid, and separate hero imagery for desktop and mobile.",
      "Built a filterable project archive with shareable URLs, six case studies, and keyboard-accessible image galleries.",
      "Developed a project enquiry demo with inline validation and simulated submissions stored in the browser.",
      "Built a static export with responsive WebP images, locally hosted fonts, and per-page SEO metadata.",
      "Verified nine viewport widths and 29 Playwright tests. The homepage scored 99 on desktop and 91 on mobile for Lighthouse performance.",
    ],
    tech: ["Next.js App Router", "React", "TypeScript", "CSS", "SVG", "WebP", "Playwright", "axe-core", "Lighthouse"],
    cover: {
      src: "/projects/forma-cover.webp",
      alt: "FORMA architecture studio homepage on desktop and mobile featuring a concrete residence and olive tree",
    },
    href: "https://portfolio-forma.vercel.app",
  },
  {
    id: "codemure",
    title: "Codemure",
    subtitle: "Digital Product & Development Studio",
    description:
      "I founded Codemure and built its studio website to present its product engineering services, share developer tools, and give prospective clients a direct way to start a project.",
    highlights: [
      "Designed and launched the studio website around its services, development process, and project enquiries.",
      "Created a home for tools such as TypeForge, which converts JSON into TypeScript types.",
      "Designed the homepage around two main actions: exploring tools and starting a project.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Figma", "Git"],
    cover: {
      src: "/projects/codemure.webp",
      alt: "Codemure homepage with its blue and violet studio mark and links to explore tools or start a project",
    },
    href: "https://www.codemure.com",
  },
  {
    id: "healthcare",
    title: "Enterprise Healthcare Information Platform",
    note: "Confidential US healthcare client",
    description:
      "Modernized a 15-year-old enterprise healthcare metadata platform through UI/UX design, frontend development, and improvements to enterprise workflows.",
    highlights: [
      "Modernized the interface supporting the platform’s metadata workflows.",
      "Earned client recognition for adding features that reduced effort and improved workflows.",
    ],
    tech: ["React", "TypeScript", "Figma", "Bitbucket", "Azure DevOps"],
    cover: {
      src: "/projects/healthcare.webp",
      alt: "Conceptual healthcare dashboard with abstract charts and data tables on an indigo and teal background",
      label: "Concept illustration",
    },
  },
];

export const skills = [
  {
    title: "Frontend Engineering",
    icon: Code2,
    items: [
      "React.js",
      "TypeScript",
      "JavaScript ES6+",
      "Next.js",
      "React Native",
      "Expo",
      "HTML5",
      "CSS3",
      "SCSS",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
    ],
  },
  {
    title: "UI/UX Design",
    icon: PenTool,
    items: [
      "Figma",
      "Adobe XD",
      "Adobe Photoshop",
      "Design Systems",
      "Wireframing",
      "Prototyping",
      "Responsive Design",
      "User Experience",
      "User Interface",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Database,
    items: ["RESTful APIs", "Swagger", "Supabase", "PostgreSQL", "MySQL"],
  },
  {
    title: "DevOps & Tools",
    icon: Cog,
    items: [
      "Azure DevOps",
      "Agile",
      "Git",
      "GitHub",
      "Vercel",
      "Google Play Console",
      "Apple App Store Connect",
    ],
  },
  {
    title: "Modern Technologies",
    icon: Box,
    items: [
      "Three.js",
      "React Three Fiber",
      "Generative AI",
      "Prompt Engineering",
    ],
  },
];
