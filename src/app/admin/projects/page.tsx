import Link from "next/link";
import { requirePermission } from "@/lib/auth";
import { deleteProjectAction } from "@/lib/actions";

export default async function AdminProjectsPage() {
  const { db, allowed } = await requirePermission("projects");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage Projects.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="section-title">Projects</p>
          <h1 className="text-3xl text-slate-950">Manage projects</h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
        >
          Add Project
        </Link>
      </div>
      <div className="space-y-4">
        {db.projects.map((project) => (
          <div key={project.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{project.location}</p>
                <h2 className="text-xl text-slate-900">{project.title}</h2>
                <p className="text-sm text-slate-600">{project.summary}</p>
              </div>
              <div className="flex flex-col gap-3 text-xs">
                <Link href={`/admin/projects/${project.id}`} className="text-copper">
                  Edit
                </Link>
                <form action={deleteProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <button className="text-red-500">Delete</button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
