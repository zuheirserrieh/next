import { requirePermission } from "@/lib/auth";
import { updateAboutAction } from "@/lib/actions";

export default async function AdminAboutContentPage() {
  const { db, allowed } = await requirePermission("about");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to edit About content.</div>;
  }

  const about = db.pages.about;

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">About</p>
        <h1 className="text-3xl text-slate-950">Edit about page</h1>
      </div>
      <form action={updateAboutAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Title</label>
          <input
            name="title"
            defaultValue={about.title}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Body</label>
          <textarea
            name="body"
            defaultValue={about.body}
            className="min-h-[120px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Highlights (Title | Text per line)</label>
          <textarea
            name="highlights"
            defaultValue={about.highlights?.map((item) => `${item.title} | ${item.text}`).join("\n")}
            className="min-h-[120px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          Save Changes
        </button>
      </form>
    </div>
  );
}
