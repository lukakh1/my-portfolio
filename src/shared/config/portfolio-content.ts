/** Static portfolio copy and links — single source for widgets */

/**
 * Years of professional work, counted from the months actually worked — not
 * from the first start date. A calendar count from June 2019 included the
 * gaps between roles (Oct 2022 – Nov 2023, Jun 2024 – Jan 2025) and
 * overstated the figure by about two years; recruiters check the dates.
 *
 * 62 months worked through May 2026: 4TWIGGERS 40 (Jun 2019 – Sep 2022),
 * OnStream 6, sTickets 7 (Feb – Aug 2025), Ruby Labs 9 (Sep 2025 – May 2026).
 * From June 2026 the current role adds a month per month.
 *
 * Prose says "since 2019" instead of a number; this only feeds the stats.
 * Evaluates at build time on a statically rendered page, so it refreshes on
 * deploy.
 */
const MONTHS_WORKED_THROUGH_MAY_2026 = 62;

const monthsSinceJune2026 = () => {
  const now = new Date();
  return (now.getUTCFullYear() - 2026) * 12 + (now.getUTCMonth() - 5) + 1;
};

export const yearsShipping = () =>
  Math.floor((MONTHS_WORKED_THROUGH_MAY_2026 + monthsSinceJune2026()) / 12);

export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "lukakhimshiashvili4@gmail.com";

export const urls = {
  github: "https://github.com/lukakh1",
  linkedin: "https://www.linkedin.com/in/lukakhimshiashvili",
  mailto: `mailto:${contactEmail}`,
  tel: "tel:+995591193540",
} as const;

export type NavLink = { href: string; label: string; className?: string };

/** Page order: work first, biography later (Dec 2026 redesign). */
export const navLinks: NavLink[] = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#shipping", label: "How I ship" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Get in touch", className: "nav-cta" },
];

/** Every top-level section in render order; drives the frame's section index. */
export const sectionIds = [
  "hero",
  "statement",
  "experience",
  "projects",
  "skills",
  "shipping",
  "about",
  "education",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];

/** Two-digit position of a section, e.g. "03" — eyebrows derive from this. */
export const sectionNumber = (id: SectionId) =>
  String(sectionIds.indexOf(id) + 1).padStart(2, "0");

export const heroRoles = [
  "Full-Stack Software Engineer",
  "Next.js · Node · PostgreSQL",
  "React & React Native",
  "NestJS & Express",
] as const;

export const stats = [
  {
    value: yearsShipping(),
    suffix: "+",
    label: "Years writing code professionally",
  },
  { value: 100, suffix: "k+", label: "Monthly users on Zendocs" },
  { value: 10, suffix: "+", label: "Apps & platforms shipped" },
] as const;

export const profileRows: { key: string; value: string }[] = [
  { key: "Role", value: "Full-Stack Engineer" },
  { key: "Experience", value: `${yearsShipping()}+ years` },
  { key: "Started", value: "2019, full-time at 15" },
  { key: "Now", value: "Alien Lab · sTickets" },
  { key: "Degree", value: "B.Sc. CS, KIU · exp. 2027" },
  { key: "Languages", value: "EN · KA" },
  { key: "Time zone", value: "UTC+4" },
];

export type ExperienceProduct = {
  name: string;
  url?: string;
  blurb: string;
  /** Screenshot paths under /public; the first is the card-back preview. */
  images: string[];
};

export type ExperienceEntry = {
  id: string;
  current?: boolean;
  badge?: string;
  date: string;
  title: string;
  companyAccent: string;
  /** Text after the highlighted org name (include leading space or · as needed). */
  companySuffix: string;
  bullets: (string | { strong: string; rest: string })[];
  product?: ExperienceProduct;
};

export const experience: ExperienceEntry[] = [
  {
    id: "alienlab",
    current: true,
    badge: "Current",
    date: "Jun 2026 — Present",
    title: "Software Engineer",
    companyAccent: "Alien Lab",
    companySuffix: " LLC · Tbilisi, Georgia",
    bullets: [
      {
        strong: "MeetReferral (meetreferral.com)",
        rest: " — an affiliate and creator-marketing marketplace for Georgia and the South Caucasus, built solo. Brands run campaigns, creators promote through referral links, and commissions settle against a ledger. Auth, roles and permissions, file uploads, real-time updates, and third-party API integrations.",
      },
      {
        strong: "MyBusiness (mybusiness.ge)",
        rest: " — a marketplace for buying, selling and renting businesses in Georgia, built solo, including the payment flow and the multi-tenant data model.",
      },
      "Wrote the GitLab CI pipelines both products run on — lint, typecheck and tests on every merge request, plus dependency scanning and secret detection.",
      "Next.js on Vercel with Supabase underneath; separate dev and prod environments, deploying from Git on merge.",
    ],
    product: {
      name: "MeetReferral & MyBusiness",
      url: "https://meetreferral.com",
      blurb:
        "Two live products, both built solo. MeetReferral is an affiliate and creator-marketing marketplace for Georgia and the South Caucasus — brands run campaigns, creators promote through referral links, and commissions settle against a ledger; the interface ships in English, Georgian and Russian. MyBusiness is a marketplace for buying, selling and renting businesses — restaurants, hotels, shops and offices. Next.js on Vercel with Supabase underneath, shipped through GitLab CI.",
      images: [
        "/products/meetreferral-1.jpg",
        "/products/meetreferral-2.jpg",
        "/products/mybusiness-1.jpg",
        "/products/mybusiness-2.jpg",
      ],
    },
  },
  {
    id: "ruby",
    date: "Sep 2025 — Jun 2026",
    title: "Software Developer",
    companyAccent: "Ruby Labs",
    companySuffix: " · Zendocs · Remote",
    bullets: [
      "Built core product surfaces — the PDF editor, agreements wizard, and reusable templates — on the Nutrient SDK (PSPDFKit).",
      "Built user workspaces and debugged the end-to-end payment flow (PayNext).",
      "Owned database architecture decisions on Payload CMS + Supabase, modeling the schema for product needs; media storage on Cloudflare R2.",
      "Drove SEO/GEO improvements to grow organic reach.",
    ],
    product: {
      name: "Zendocs",
      url: "https://zendocs.com",
      blurb:
        "A browser-based PDF platform: 2.8M+ PDFs edited, 2.7M converted and 600K forms filled, with 100,000+ monthly users across 40+ countries. I built core surfaces — the PDF editor, agreements wizard, and reusable templates — on the Nutrient SDK (PSPDFKit).",
      images: ["/products/zendocs-1.jpg", "/products/zendocs-2.jpg"],
    },
  },
  {
    id: "stickets",
    badge: "Own product",
    date: "Feb 2025 — Present",
    title: "Founder & Full-Stack Engineer",
    companyAccent: "sTickets",
    companySuffix: " · Event ticketing · stickets.ge",
    bullets: [
      "Built the organizer dashboard (paid and free event publishing with an approval workflow), the customer marketplace, and a ticket resale flow.",
      "Integrated live payments (Fastoo) and kept the on-chain NFT ticket layer in sync with PostgreSQL.",
      "Next.js + Express, PostgreSQL, AWS S3, deployed to Render and Vercel from GitLab. Live with ~10 organizers and thousands of tickets sold.",
      "Diagnosed a production API failure across the frontend/backend boundary — a frontend request loop was tripping the rate limiter and getting the endpoint blocked — and fixed the request pattern rather than only lifting the block.",
    ],
    product: {
      name: "sTickets",
      url: "https://stickets.ge",
      blurb:
        "My own event ticketing platform, built end to end — an organizer dashboard with an approval workflow, a customer marketplace, a ticket resale flow, live payments (Fastoo), and an on-chain (NFT) ticket layer kept in sync with PostgreSQL. I built it, deployed it, and still run it.",
      images: ["/products/stickets-1.jpg", "/products/stickets-2.jpg"],
    },
  },
  {
    id: "onstream",
    date: "Dec 2023 — May 2024 · Fixed-term contract",
    title: "Frontend Developer",
    companyAccent: "OnStream",
    companySuffix: " · Smart-TV movie platform",
    bullets: [
      "Movie scheduling and playback platform for smart TVs.",
      "Built the entire Angular admin dashboard — uploading content and programming what airs on each channel and when.",
    ],
    product: {
      name: "OnStream",
      blurb:
        "A movie scheduling and playback platform for smart TVs. I built the entire Angular admin dashboard — uploading content and programming what airs on each channel and when. The platform has no public site, so this is a title card rather than a screenshot.",
      images: ["/products/onstream-1.jpg"],
    },
  },
  {
    id: "burq",
    date: "Mar 2021 — Feb 2022",
    title: "Frontend Developer",
    companyAccent: "Burq",
    companySuffix: " (via 4TWIGGERS) · Delivery app",
    bullets: [
      "Customer-facing app for a delivery company.",
      "Owned the React frontend — data fetching, filtering, maps, and core UI.",
    ],
    product: {
      name: "Burq",
      url: "https://burqup.com",
      blurb:
        "A last-mile delivery platform. On a placement from 4TWIGGERS I owned the React frontend of the customer-facing app — data fetching, filtering, maps and core UI. The screenshots are the product as it stands today; it has grown a long way since 2021–22.",
      images: ["/products/burq-1.jpg", "/products/burq-2.jpg"],
    },
  },
  {
    id: "4twiggers",
    date: "Jun 2019 — Sep 2022 · Full-time from age 15",
    title: "Frontend Developer",
    companyAccent: "4TWIGGERS",
    companySuffix: " · Software studio · Tbilisi, Georgia",
    bullets: [
      "Built three production apps: Pravis Testebi (driver's-license exam prep, React Native), Spotlight (maps app with a preference-learning recommendation engine), and RealRemote (remote-jobs platform shipped as web + mobile via React Native Web).",
      "Built D3.js data visualizations and casino-data integration for SlotStats, a gambling-analytics product; plus smaller mobile apps.",
    ],
    product: {
      name: "4TWIGGERS",
      blurb:
        "The software studio where it started, full-time at 15, going to school only for exams and when attendance was required. Three production apps shipped from here — Pravis Testebi (driver's-license exam prep, React Native), Spotlight (a maps app with a preference-learning recommender) and RealRemote (a remote-jobs platform shipped as web and mobile from one React Native Web codebase) — plus D3.js data visualizations for SlotStats, and the Burq placement.",
      images: ["/products/4twiggers-1.jpg"],
    },
  },
];

export type SkillCategory = {
  id: string;
  title: string;
  pills: string[];
  wide?: boolean;
  subtitle?: string;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "lang",
    title: "Languages",
    pills: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    id: "fe",
    title: "Frontend",
    pills: ["Next.js", "React", "React Native", "Angular", "Expo"],
  },
  {
    id: "be",
    title: "Backend",
    pills: ["Node.js", "NestJS", "Express.js", "REST APIs", "Auth"],
  },
  {
    id: "db",
    title: "Databases",
    pills: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "MongoDB",
      "Firebase",
      "Payload CMS",
    ],
  },
  {
    id: "test",
    title: "Testing",
    pills: ["Playwright", "Jest", "Vitest"],
  },
  {
    id: "cicd",
    title: "CI/CD & Deployment",
    pills: [
      "GitLab CI/CD",
      "Docker",
      "Vercel",
      "Render",
      "AWS S3",
      "Cloudflare R2",
    ],
  },
  {
    id: "infra",
    title: "Infrastructure",
    subtitle: "— built from scratch for university coursework",
    pills: [
      "AWS EC2",
      "nginx",
      "Load balancing",
      "CloudFront",
      "RDS MySQL",
      "Memcached",
      "Linux (Ubuntu)",
    ],
  },
  {
    id: "mon",
    title: "Monitoring & Analytics",
    pills: ["Sentry", "Mixpanel", "PostHog"],
  },
  {
    id: "tools",
    title: "Tools",
    pills: [
      "Git",
      "Nutrient SDK (PSPDFKit)",
      "Postman",
      "Xcode",
      "Android Studio",
    ],
  },
  {
    id: "cs",
    title: "CS Foundations",
    subtitle: "— Kutaisi International University coursework",
    wide: true,
    pills: [
      "Algorithms & Data Structures",
      "Operating Systems & Systems Programming",
      "Computer Organization & Architecture",
      "Theory of Computation",
      "Databases",
      "Software Engineering",
      "DevOps Engineering",
      "Backend Programming with JavaScript",
      "Scripting Languages",
      "AI-Powered Applications",
      "Discrete Structures",
      "Linear Algebra",
    ],
  },
];

/** The "How I ship" section — what happens to the code after it is written. */
export type ShipStep = {
  id: string;
  title: string;
  body: string;
  pills: string[];
  wide?: boolean;
};

export const shipSteps: ShipStep[] = [
  {
    id: "vcs",
    title: "Version control",
    body: "GitLab, with a merge-request workflow. I review other people's merge requests and mine get reviewed the same way — nothing reaches main without both that and a green pipeline behind it.",
    pills: ["GitLab", "Merge requests", "Code review", "Git"],
  },
  {
    id: "ci",
    title: "CI",
    body: "Pipelines I wrote myself: lint, typecheck and tests on every merge request, plus dependency scanning and secret detection. I used to find those problems at deploy time, which is too late.",
    pills: ["GitLab CI/CD", "Playwright", "Jest", "Vitest"],
  },
  {
    id: "deploy",
    title: "Deployment",
    body: "Separate dev and prod environments, Docker container builds, and automatic deploys from Git to Vercel and Render on merge.",
    pills: ["Docker", "Vercel", "Render", "dev / prod"],
  },
  {
    id: "incident",
    title: "When it breaks",
    wide: true,
    body: "I operated sTickets myself, so when the API started failing in production I was the one who got the call. I checked whether the request was even leaving the frontend before touching the backend — isolating which side of the boundary had actually broken — then looked at what Render was returning. A frontend request loop was firing enough calls to trip the rate limiter, which blocked the endpoint. I unblocked it and fixed the request pattern that caused it, instead of leaving the limiter switched off.",
    pills: ["Production debugging", "Rate limiting", "Vercel", "Render"],
  },
];

export type ProjectItem = {
  /** Omitted for work with no public URL — the card renders unlinked. */
  href?: string;
  tag: string;
  title: string;
  description: string;
  pills: string[];
};

export const projects: ProjectItem[] = [
  {
    href: "https://mybusiness.ge",
    tag: "Alien Lab · Live",
    title: "MyBusiness",
    description:
      "A marketplace for buying, selling and renting businesses in Georgia — restaurants, hotels, shops and offices. Built solo, including the payment flow and the multi-tenant data model.",
    pills: ["Next.js", "Supabase", "Payments"],
  },
  {
    href: "https://meetreferral.com",
    tag: "Alien Lab · Live",
    title: "MeetReferral",
    description:
      "An affiliate and creator-marketing marketplace for Georgia and the South Caucasus. Brands run campaigns, creators promote through referral links, and commissions settle against a ledger. Built solo.",
    pills: ["Next.js", "Supabase", "Ledger"],
  },
  {
    href: "/work/stickets",
    tag: "Case study · Own product · Live",
    title: "sTickets",
    description:
      "My own event ticketing platform, built end to end and still running — organizer dashboard, marketplace, resale with a 5% organizer royalty, one-time admission QR, and an on-chain ticket layer synced to Postgres. Read how it works →",
    pills: ["Next.js", "Express", "PostgreSQL"],
  },
  {
    href: "https://kiketischool.ge",
    tag: "For a school · Live",
    title: "Kiketi School",
    description:
      "The live website of Kiketi School, built on Payload CMS with a block-based page builder — whole pages are assembled from the admin. Supabase underneath, media on Vercel Blob.",
    pills: ["Payload CMS", "Supabase", "Production"],
  },
  {
    tag: "Coursework · KIU 2025–26",
    title: "AWS deployment stack",
    description:
      "Set up and ran the deployment stack for a coursework application from scratch — EC2 on Ubuntu, nginx as reverse proxy, a load balancer, CloudFront, RDS MySQL and Memcached, containerized with Docker. Used by students and faculty across the year.",
    pills: ["EC2", "nginx", "Load balancer", "RDS"],
  },
  {
    // No public repo exists for this one; a link to the profile root promised
    // a repo and delivered a list of unrelated ones, so the card stays unlinked.
    tag: "University · TypeScript",
    title: "AI Code Reviewer",
    description:
      "A tool that analyzes submitted code and returns structured review feedback. Built in TypeScript for a university Software Engineering course.",
    pills: ["TypeScript", "AI", "Code review"],
  },
];

export const kiuCoursePills = [
  "Algorithms & Data Structures",
  "Operating Systems & Systems Programming",
  "Computer Organization & Architecture",
  "Theory of Computation",
  "Databases",
  "Software Engineering (theory + practical)",
  "DevOps Engineering",
  "Backend Programming with JavaScript",
  "Scripting Languages",
  "AI-Powered Applications",
  "Product Development for Software Engineers",
  "Discrete Structures",
  "Discrete Probability",
  "Linear Algebra",
  "Analysis for Informatics",
] as const;
