import Link from "next/link";
import { requireUser, hasPermission } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const { user, db } = await requireUser();

  const stats = [
    { label: "Projects", value: db.projects.length, perm: "projects" },
    { label: "Blog Posts", value: db.blog.length, perm: "blog" },
    { label: "News Posts", value: db.news.length, perm: "news" },
    { label: "Services", value: db.services.length, perm: "services" },
  ];

  const canSeeSubmissions = hasPermission(user, db, "submissions");

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="section-title">Dashboard</p>
        <h1 className="text-3xl text-slate-950">Welcome back, {user.name}</h1>
        <p className="text-sm text-slate-600">Manage your website content and submissions.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats
          .filter((item) => hasPermission(user, db, item.perm as Parameters<typeof hasPermission>[2]))
          .map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/60 bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
              <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
            </div>
          ))}
      </div>

      {canSeeSubmissions && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-slate-900">Latest Contact Messages</h2>
              <Link href="/admin/submissions/contact" className="text-sm text-copper">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              {db.contactSubmissions.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-100 bg-white p-4">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {formatDateTime(item.createdAt)}
                  </p>
                  <p className="mt-2">{item.message}</p>
                </div>
              ))}
              {db.contactSubmissions.length === 0 && <p>No contact submissions yet.</p>}
            </div>
          </div>
          <div className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-slate-900">Latest Project Inquiries</h2>
              <Link href="/admin/submissions/projects" className="text-sm text-copper">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              {db.projectInquiries.slice(0, 3).map((item) => {
                const project = db.projects.find((proj) => proj.id === item.projectId);
                return (
                  <div key={item.id} className="rounded-2xl border border-slate-100 bg-white p-4">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      {project?.title ?? "Project"} | {formatDateTime(item.createdAt)}
                    </p>
                    <p className="mt-2">{item.message}</p>
                  </div>
                );
              })}
              {db.projectInquiries.length === 0 && <p>No project inquiries yet.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

