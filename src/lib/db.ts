import crypto from "crypto";
import fs from "fs";
import path from "path";
import { unstable_noStore as noStore } from "next/cache";
import { hashPassword } from "./security";
import { roleTemplates } from "./permissions";
import { slugify } from "./utils";

export type Role = {
  id: string;
  name: string;
  description: string;
  permissions: string[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: string;
};

export type Session = {
  token: string;
  userId: string;
  expiresAt: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  location: string;
  status: string;
  coverImage: string;
  gallery: string[];
  details: { label: string; value: string }[];
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  publishedAt: string;
};

export type NewsPost = BlogPost;

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

export type ProjectInquiry = {
  id: string;
  projectId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
};

export type PageContent = {
  title: string;
  body: string;
  highlights?: { title: string; text: string }[];
  stats?: { label: string; value: string }[];
};

export type HomeContent = {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroCtaLink: string;
  heroNote: string;
  metrics: { label: string; value: string }[];
  featuredTitle: string;
  featuredBody: string;
};

export type ContactContent = {
  title: string;
  body: string;
  address: string;
  email: string;
  phone: string;
};

export type Database = {
  roles: Role[];
  users: User[];
  sessions: Session[];
  pages: {
    home: HomeContent;
    about: PageContent;
    services: PageContent;
    contact: ContactContent;
  };
  services: Service[];
  projects: Project[];
  blog: BlogPost[];
  news: NewsPost[];
  contactSubmissions: ContactSubmission[];
  projectInquiries: ProjectInquiry[];
};

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function createDefaultDb(): Database {
  const now = new Date().toISOString();
  const adminId = crypto.randomUUID();

  return {
    roles: roleTemplates.map((role) => ({ ...role, permissions: [...role.permissions] })),
    users: [
      {
        id: adminId,
        name: "Avery Collins",
        email: "admin@zuheir.com",
        passwordHash: hashPassword("admin123"),
        role: "admin",
        createdAt: now,
      },
    ],
    sessions: [],
    pages: {
      home: {
        heroTitle: "Zuheir Realty\nGrounded development advice for ambitious urban projects.",
        heroSubtitle:
          "We help sponsors and operators shape residential and mixed-use projects with clearer positioning, stronger storytelling, and better market fit.",
        heroCta: "See recent projects",
        heroCtaLink: "/projects",
        heroNote: "Working across Chicago, Austin, and the Pacific Northwest.",
        metrics: [
          { label: "Projects Advised", value: "42" },
          { label: "Square Feet", value: "3.2M" },
          { label: "Average Lease-Up", value: "89%" },
        ],
        featuredTitle: "From site strategy to market launch",
        featuredBody:
          "Zuheir supports the critical decisions that shape a project early: positioning, design direction, leasing strategy, and investor-facing communication.",
      },
      about: {
        title: "About Zuheir",
        body: "Zuheir is a small advisory studio for developers who want sharper decisions before a project reaches the market. We bring together market perspective, design direction, and commercial thinking so the story behind a site holds up in real conversations with partners, brokers, and future residents.",
        highlights: [
          {
            title: "Studio-Led Strategy",
            text: "Design, research, and delivery planning are handled as one conversation so projects stay coherent from concept through launch.",
          },
          {
            title: "Neighborhood Intelligence",
            text: "We start with the block, the competition, and the local demand story before making claims about amenities or positioning.",
          },
          {
            title: "Capital Alignment",
            text: "We translate design and operating choices into language that makes sense to sponsors, investors, and leasing teams.",
          },
        ],
      },
      services: {
        title: "Services",
        body: "We focus on the decisions that shape how a project is understood, priced, and brought to market.",
        highlights: [
          {
            title: "Development Advisory",
            text: "Site evaluation, entitlement planning, and early-stage feasibility grounded in local context.",
          },
          {
            title: "Design + Placemaking",
            text: "Amenity planning, brand direction, and architectural coordination that support a clear market position.",
          },
          {
            title: "Leasing Launch",
            text: "Broker materials, pre-leasing narratives, and launch planning built for teams that need momentum before opening day.",
          },
        ],
      },
      contact: {
        title: "Let's talk about the project in front of you.",
        body: "Send the site details, timeline, and what is currently stuck. We respond within two business days with a clear recommendation on the next step.",
        address: "2301 W. Lake Street, Suite 400, Chicago, IL",
        email: "hello@zuheir.com",
        phone: "+1 (312) 555-0194",
      },
    },
    services: [
      {
        id: crypto.randomUUID(),
        title: "Market Positioning",
        description: "Competitive review, audience definition, and amenity narratives that are specific enough to guide decisions.",
        icon: "Compass",
      },
      {
        id: crypto.randomUUID(),
        title: "Design Governance",
        description: "Design standards, consultant coordination, and review structures that keep execution aligned.",
        icon: "Blueprint",
      },
      {
        id: crypto.randomUUID(),
        title: "Investor Communications",
        description: "Updates, decks, and reporting language that make progress legible to capital partners.",
        icon: "Signal",
      },
    ],
    projects: [
      {
        id: crypto.randomUUID(),
        slug: slugify("Aurora Wharf Residences"),
        title: "Aurora Wharf Residences",
        summary: "A 22-story mixed-use tower with a strong wellness and work-from-home offer.",
        description:
          "Aurora Wharf brings 310 residences to the riverfront with a biophilic lobby and a coworking suite designed for hybrid routines. Our team supported entitlement strategy and built the leasing narrative.",
        location: "Chicago, IL",
        status: "Leasing",
        coverImage: "/images/project-aurora.svg",
        gallery: [
          "/images/project-aurora.svg",
          "/images/project-riverline.svg",
          "/images/project-harborlight.svg",
        ],
        details: [
          { label: "Units", value: "310" },
          { label: "Delivery", value: "Q2 2025" },
          { label: "Positioning", value: "Luxury Urban" },
        ],
      },
      {
        id: crypto.randomUUID(),
        slug: slugify("Riverline House"),
        title: "Riverline House",
        summary: "Adaptive reuse of a historic mill into 140 loft-style residences.",
        description:
          "Riverline House pairs historic character with hospitality-inspired shared spaces and a rooftop conservatory. Zuheir shaped the amenity plan and aligned the brand story.",
        location: "Portland, OR",
        status: "Stabilized",
        coverImage: "/images/project-riverline.svg",
        gallery: [
          "/images/project-riverline.svg",
          "/images/project-harborlight.svg",
        ],
        details: [
          { label: "Units", value: "140" },
          { label: "Delivery", value: "Q4 2023" },
          { label: "Positioning", value: "Boutique Loft" },
        ],
      },
      {
        id: crypto.randomUUID(),
        slug: slugify("Harborlight Commons"),
        title: "Harborlight Commons",
        summary: "A waterfront neighborhood of townhomes anchored by small-format retail.",
        description:
          "Harborlight Commons combines 96 townhomes with a retail promenade planned to feel active year-round. We advised on leasing, tenant mix, and launch strategy.",
        location: "Tacoma, WA",
        status: "Pre-Leasing",
        coverImage: "/images/project-harborlight.svg",
        gallery: [
          "/images/project-harborlight.svg",
          "/images/project-aurora.svg",
        ],
        details: [
          { label: "Homes", value: "96" },
          { label: "Delivery", value: "Q1 2026" },
          { label: "Positioning", value: "Waterfront" },
        ],
      },
    ],
    blog: [
      {
        id: crypto.randomUUID(),
        slug: slugify("Designing amenities for hybrid living"),
        title: "Designing amenities for hybrid living",
        excerpt: "How to rethink amenity floors as wellness, work, and social ecosystems.",
        content:
          "Hybrid living calls for amenity programs that flex across the day. We prioritize layered spaces, including quiet zones, social lounges, and small event areas, so residents can move naturally between focused work and downtime.",
        coverImage: "/images/blog-studio.svg",
        publishedAt: now,
      },
      {
        id: crypto.randomUUID(),
        slug: slugify("The investor update format that builds trust"),
        title: "The investor update format that builds trust",
        excerpt: "A simple cadence for communicating development progress and leasing momentum.",
        content:
          "We recommend a quarterly update that blends story, metrics, and next steps. Lead with progress highlights, follow with a dashboard of leasing KPIs, then outline the next 90-day plan. Consistency builds momentum with capital partners.",
        coverImage: "/images/blog-studio.svg",
        publishedAt: now,
      },
    ],
    news: [
      {
        id: crypto.randomUUID(),
        slug: slugify("Zuheir launches Austin studio"),
        title: "Zuheir launches Austin studio",
        excerpt: "The new office expands our advisory and placemaking services in Texas.",
        content:
          "Our Austin studio is now open, supporting mixed-use projects across the region. The team will focus on entitlement strategy, brand positioning, and leasing launch for urban infill developments.",
        coverImage: "/images/news-market.svg",
        publishedAt: now,
      },
      {
        id: crypto.randomUUID(),
        slug: slugify("Harborlight Commons wins urban design award"),
        title: "Harborlight Commons wins urban design award",
        excerpt: "The waterfront project receives the 2025 Regional Placemaking honor.",
        content:
          "The Harborlight Commons team was recognized for its people-first waterfront programming and adaptive stormwater landscape. We are proud to have guided the leasing strategy and brand narrative.",
        coverImage: "/images/news-market.svg",
        publishedAt: now,
      },
    ],
    contactSubmissions: [],
    projectInquiries: [],
  };
}

async function ensureDb(): Promise<Database> {
  if (!fs.existsSync(DB_PATH)) {
    const db = createDefaultDb();
    await fs.promises.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.promises.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }

  const raw = await fs.promises.readFile(DB_PATH, "utf-8");
  const db = JSON.parse(raw) as Database;

  let changed = false;
  if (!db.roles || db.roles.length === 0) {
    db.roles = roleTemplates.map((role) => ({ ...role, permissions: [...role.permissions] }));
    changed = true;
  }
  if (!db.pages) {
    const defaults = createDefaultDb();
    db.pages = defaults.pages;
    db.services = defaults.services;
    db.projects = defaults.projects;
    db.blog = defaults.blog;
    db.news = defaults.news;
    changed = true;
  }
  if (!db.users || db.users.length === 0) {
    const defaults = createDefaultDb();
    db.users = defaults.users;
    changed = true;
  }
  if (!db.sessions) {
    db.sessions = [];
    changed = true;
  }
  if (!db.contactSubmissions) {
    db.contactSubmissions = [];
    changed = true;
  }
  if (!db.projectInquiries) {
    db.projectInquiries = [];
    changed = true;
  }

  if (changed) {
    await fs.promises.writeFile(DB_PATH, JSON.stringify(db, null, 2));
  }

  return db;
}

export async function getDb(): Promise<Database> {
  noStore();
  return ensureDb();
}

export async function updateDb(mutator: (db: Database) => void): Promise<Database> {
  const db = await ensureDb();
  mutator(db);
  await fs.promises.writeFile(DB_PATH, JSON.stringify(db, null, 2));
  return db;
}







