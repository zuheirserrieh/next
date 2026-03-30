import { notFound } from "next/navigation";
import { requirePermission } from "@/lib/auth";
import { saveProjectAction } from "@/lib/actions";

export default async function AdminProjectDetailPage({ params }: { params: { id: string } }) {
  const { db, allowed } = await requirePermission("projects");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage Projects.</div>;
  }

  const isNew = params.id === "new";
  const project = db.projects.find((item) => item.id === params.id);

  if (!isNew && !project) {
    notFound();
  }

  const data =
    project ??
    ({
      id: "",
      title: "",
      summary: "",
      description: "",
      location: "",
      status: "",
      coverImage: "/images/project-aurora.svg",
      gallery: ["/images/project-aurora.svg"],
      details: [],
    } as const);

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">Projects</p>
        <h1 className="text-3xl text-slate-950">{isNew ? "Add project" : "Edit project"}</h1>
      </div>
      <form action={saveProjectAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <input type="hidden" name="id" value={project?.id ?? ""} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Title</label>
            <input
              name="title"
              defaultValue={data.title}
              required
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Location</label>
            <input
              name="location"
              defaultValue={data.location}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</label>
            <input
              name="status"
              defaultValue={data.status}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Cover Image</label>
            <input
              name="coverImage"
              defaultValue={data.coverImage}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Summary</label>
          <textarea
            name="summary"
            defaultValue={data.summary}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Description</label>
          <textarea
            name="description"
            defaultValue={data.description}
            className="min-h-[140px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Gallery (one image path per line)</label>
          <textarea
            name="gallery"
            defaultValue={data.gallery.join("\n")}
            className="min-h-[120px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Details (Label | Value per line)</label>
          <textarea
            name="details"
            defaultValue={data.details.map((item) => `${item.label} | ${item.value}`).join("\n")}
            className="min-h-[120px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          {isNew ? "Create Project" : "Save Project"}
        </button>
      </form>
    </div>
  );
}
