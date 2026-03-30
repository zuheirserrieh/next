export const permissionLabels = {
  home: "Home",
  about: "About",
  services: "Services",
  projects: "Projects",
  blog: "Blog",
  news: "News",
  contact: "Contact",
  submissions: "Submissions",
  users: "User Management",
} as const;

export type Permission = keyof typeof permissionLabels;

export const roleTemplates = [
  {
    id: "admin",
    name: "Administrator",
    description: "Full access to all content and settings.",
    permissions: ["*"],
  },
  {
    id: "content_editor",
    name: "Content Editor",
    description: "Can edit site pages, services, and projects.",
    permissions: ["home", "about", "services", "projects"],
  },
  {
    id: "blog_editor",
    name: "Blog Editor",
    description: "Can manage blog posts only.",
    permissions: ["blog"],
  },
  {
    id: "news_editor",
    name: "News Editor",
    description: "Can manage news posts only.",
    permissions: ["news"],
  },
  {
    id: "projects_editor",
    name: "Projects Editor",
    description: "Can manage projects and view inquiries.",
    permissions: ["projects", "submissions"],
  },
  {
    id: "contact_manager",
    name: "Contact Manager",
    description: "Can view contact and project submissions.",
    permissions: ["submissions", "contact"],
  },
  {
    id: "marketing_manager",
    name: "Marketing Manager",
    description: "Can manage blog, news, and homepage content.",
    permissions: ["home", "blog", "news"],
  },
] as const;
