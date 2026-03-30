"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { updateDb } from "./db";
import { requirePermission, signIn, signOut } from "./auth";
import { hashPassword } from "./security";
import { slugify } from "./utils";

function getString(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function getLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseKeyValueLines(lines: string[]): { label: string; value: string }[] {
  return lines
    .map((line) => line.split("|").map((item) => item.trim()))
    .filter((parts) => parts.length >= 2)
    .map(([label, value]) => ({ label, value }));
}

export async function loginAction(formData: FormData): Promise<void> {
  const email = getString(formData, "email");
  const password = getString(formData, "password");
  const user = await signIn(email, password);
  if (!user) {
    redirect("/admin/login?error=invalid");
  }
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await signOut();
  redirect("/admin/login");
}

export async function updateHomeAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("home");
  if (!allowed) redirect("/admin?error=forbidden");

  await updateDb((db) => {
    db.pages.home.heroTitle = getString(formData, "heroTitle");
    db.pages.home.heroSubtitle = getString(formData, "heroSubtitle");
    db.pages.home.heroCta = getString(formData, "heroCta");
    db.pages.home.heroCtaLink = getString(formData, "heroCtaLink");
    db.pages.home.heroNote = getString(formData, "heroNote");
    db.pages.home.featuredTitle = getString(formData, "featuredTitle");
    db.pages.home.featuredBody = getString(formData, "featuredBody");

    const metricLines = getLines(getString(formData, "metrics"));
    db.pages.home.metrics = metricLines.map((line) => {
      const [label, value] = line.split("|").map((item) => item.trim());
      return { label: label ?? "", value: value ?? "" };
    });
  });

  revalidatePath("/");
  revalidatePath("/admin/content/home");
}

export async function updateAboutAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("about");
  if (!allowed) redirect("/admin?error=forbidden");

  await updateDb((db) => {
    db.pages.about.title = getString(formData, "title");
    db.pages.about.body = getString(formData, "body");
    const highlightLines = getLines(getString(formData, "highlights"));
    db.pages.about.highlights = highlightLines.map((line) => {
      const [title, text] = line.split("|").map((item) => item.trim());
      return { title: title ?? "", text: text ?? "" };
    });
  });

  revalidatePath("/about");
  revalidatePath("/admin/content/about");
}

export async function updateServicesIntroAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("services");
  if (!allowed) redirect("/admin?error=forbidden");

  await updateDb((db) => {
    db.pages.services.title = getString(formData, "title");
    db.pages.services.body = getString(formData, "body");
  });

  revalidatePath("/services");
  revalidatePath("/admin/content/services");
}

export async function updateContactAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("contact");
  if (!allowed) redirect("/admin?error=forbidden");

  await updateDb((db) => {
    db.pages.contact.title = getString(formData, "title");
    db.pages.contact.body = getString(formData, "body");
    db.pages.contact.address = getString(formData, "address");
    db.pages.contact.email = getString(formData, "email");
    db.pages.contact.phone = getString(formData, "phone");
  });

  revalidatePath("/contact");
  revalidatePath("/admin/content/contact");
}

export async function saveServiceAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("services");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  const title = getString(formData, "title");
  const description = getString(formData, "description");
  const icon = getString(formData, "icon");

  await updateDb((db) => {
    const existing = db.services.find((service) => service.id === id);
    if (existing) {
      existing.title = title;
      existing.description = description;
      existing.icon = icon;
    } else {
      db.services.push({
        id: crypto.randomUUID(),
        title,
        description,
        icon,
      });
    }
  });

  revalidatePath("/services");
  revalidatePath("/admin/content/services");
}

export async function deleteServiceAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("services");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  await updateDb((db) => {
    db.services = db.services.filter((service) => service.id !== id);
  });

  revalidatePath("/services");
  revalidatePath("/admin/content/services");
}

export async function saveProjectAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("projects");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  const title = getString(formData, "title");
  const summary = getString(formData, "summary");
  const description = getString(formData, "description");
  const location = getString(formData, "location");
  const status = getString(formData, "status");
  const coverImage = getString(formData, "coverImage");
  const gallery = getLines(getString(formData, "gallery"));
  const detailLines = getLines(getString(formData, "details"));
  const details = parseKeyValueLines(detailLines);

  await updateDb((db) => {
    const existing = db.projects.find((project) => project.id === id);
    if (existing) {
      existing.title = title;
      existing.slug = slugify(title);
      existing.summary = summary;
      existing.description = description;
      existing.location = location;
      existing.status = status;
      existing.coverImage = coverImage;
      existing.gallery = gallery;
      existing.details = details;
    } else {
      db.projects.push({
        id: crypto.randomUUID(),
        slug: slugify(title),
        title,
        summary,
        description,
        location,
        status,
        coverImage,
        gallery,
        details,
      });
    }
  });

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("projects");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  await updateDb((db) => {
    db.projects = db.projects.filter((project) => project.id !== id);
  });

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}

export async function saveBlogAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("blog");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  const title = getString(formData, "title");
  const excerpt = getString(formData, "excerpt");
  const content = getString(formData, "content");
  const coverImage = getString(formData, "coverImage");
  const publishedAt = getString(formData, "publishedAt") || new Date().toISOString();

  await updateDb((db) => {
    const existing = db.blog.find((post) => post.id === id);
    if (existing) {
      existing.title = title;
      existing.slug = slugify(title);
      existing.excerpt = excerpt;
      existing.content = content;
      existing.coverImage = coverImage;
      existing.publishedAt = publishedAt;
    } else {
      db.blog.push({
        id: crypto.randomUUID(),
        slug: slugify(title),
        title,
        excerpt,
        content,
        coverImage,
        publishedAt,
      });
    }
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

export async function deleteBlogAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("blog");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  await updateDb((db) => {
    db.blog = db.blog.filter((post) => post.id !== id);
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

export async function saveNewsAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("news");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  const title = getString(formData, "title");
  const excerpt = getString(formData, "excerpt");
  const content = getString(formData, "content");
  const coverImage = getString(formData, "coverImage");
  const publishedAt = getString(formData, "publishedAt") || new Date().toISOString();

  await updateDb((db) => {
    const existing = db.news.find((post) => post.id === id);
    if (existing) {
      existing.title = title;
      existing.slug = slugify(title);
      existing.excerpt = excerpt;
      existing.content = content;
      existing.coverImage = coverImage;
      existing.publishedAt = publishedAt;
    } else {
      db.news.push({
        id: crypto.randomUUID(),
        slug: slugify(title),
        title,
        excerpt,
        content,
        coverImage,
        publishedAt,
      });
    }
  });

  revalidatePath("/news");
  revalidatePath("/admin/news");
}

export async function deleteNewsAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("news");
  if (!allowed) redirect("/admin?error=forbidden");

  const id = getString(formData, "id");
  await updateDb((db) => {
    db.news = db.news.filter((post) => post.id !== id);
  });

  revalidatePath("/news");
  revalidatePath("/admin/news");
}

export async function submitContactAction(formData: FormData): Promise<void> {
  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const subject = getString(formData, "subject");
  const message = getString(formData, "message");

  await updateDb((db) => {
    db.contactSubmissions.unshift({
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
  });

  revalidatePath("/contact");
  revalidatePath("/admin/submissions/contact");
}

export async function submitProjectInquiryAction(formData: FormData): Promise<void> {
  const projectId = getString(formData, "projectId");
  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const phone = getString(formData, "phone");
  const message = getString(formData, "message");

  await updateDb((db) => {
    db.projectInquiries.unshift({
      id: crypto.randomUUID(),
      projectId,
      name,
      email,
      phone,
      message,
      createdAt: new Date().toISOString(),
    });
  });

  revalidatePath("/projects");
  revalidatePath("/admin/submissions/projects");
}

export async function createUserAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("users");
  if (!allowed) redirect("/admin?error=forbidden");

  const name = getString(formData, "name");
  const email = getString(formData, "email");
  const role = getString(formData, "role");
  const password = getString(formData, "password");

  await updateDb((db) => {
    const exists = db.users.some((user) => user.email.toLowerCase() === email.toLowerCase());
    if (exists) return;
    db.users.push({
      id: crypto.randomUUID(),
      name,
      email,
      role,
      passwordHash: hashPassword(password || "welcome123"),
      createdAt: new Date().toISOString(),
    });
  });

  revalidatePath("/admin/users");
}

export async function updateUserRoleAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("users");
  if (!allowed) redirect("/admin?error=forbidden");

  const userId = getString(formData, "userId");
  const role = getString(formData, "role");

  await updateDb((db) => {
    const user = db.users.find((item) => item.id === userId);
    if (user) user.role = role;
  });

  revalidatePath("/admin/users");
}

export async function resetUserPasswordAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("users");
  if (!allowed) redirect("/admin?error=forbidden");

  const userId = getString(formData, "userId");
  const password = getString(formData, "password");

  await updateDb((db) => {
    const user = db.users.find((item) => item.id === userId);
    if (user) user.passwordHash = hashPassword(password || "welcome123");
  });

  revalidatePath("/admin/users");
}

export async function deleteUserAction(formData: FormData): Promise<void> {
  const { allowed } = await requirePermission("users");
  if (!allowed) redirect("/admin?error=forbidden");

  const userId = getString(formData, "userId");
  await updateDb((db) => {
    db.users = db.users.filter((user) => user.id !== userId);
  });

  revalidatePath("/admin/users");
}

