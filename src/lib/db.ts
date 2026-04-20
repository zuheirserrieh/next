import fs from "fs";
import path from "path";
import { unstable_noStore as noStore } from "next/cache";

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
const SEED_PATH = path.join(process.cwd(), "data", "seed.json");

async function loadSeedDb(): Promise<Database> {
  const raw = await fs.promises.readFile(SEED_PATH, "utf-8");
  return JSON.parse(raw) as Database;
}

async function ensureDb(): Promise<Database> {
  if (!fs.existsSync(DB_PATH)) {
    const db = await loadSeedDb();
    await fs.promises.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.promises.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }

  const raw = await fs.promises.readFile(DB_PATH, "utf-8");
  const db = JSON.parse(raw) as Database;
  const defaults = await loadSeedDb();

  let changed = false;
  if (!db.roles || db.roles.length === 0) {
    db.roles = defaults.roles;
    changed = true;
  }
  if (!db.pages) {
    db.pages = defaults.pages;
    db.services = defaults.services;
    db.projects = defaults.projects;
    db.blog = defaults.blog;
    db.news = defaults.news;
    changed = true;
  }
  if (!db.users || db.users.length === 0) {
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







