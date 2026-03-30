import { requirePermission } from "@/lib/auth";
import { updateHomeAction } from "@/lib/actions";

export default async function AdminHomeContentPage() {
  const { db, allowed } = await requirePermission("home");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to edit Home content.</div>;
  }

  const home = db.pages.home;

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">Home</p>
        <h1 className="text-3xl text-slate-950">Edit homepage content</h1>
      </div>
      <form action={updateHomeAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Hero Title</label>
          <textarea
            name="heroTitle"
            defaultValue={home.heroTitle}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Hero Subtitle</label>
          <textarea
            name="heroSubtitle"
            defaultValue={home.heroSubtitle}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">CTA Text</label>
            <input
              name="heroCta"
              defaultValue={home.heroCta}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">CTA Link</label>
            <input
              name="heroCtaLink"
              defaultValue={home.heroCtaLink}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Hero Note</label>
          <input
            name="heroNote"
            defaultValue={home.heroNote}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Metrics (Label | Value per line)</label>
          <textarea
            name="metrics"
            defaultValue={home.metrics.map((metric) => `${metric.label} | ${metric.value}`).join("\n")}
            className="min-h-[100px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Featured Title</label>
          <input
            name="featuredTitle"
            defaultValue={home.featuredTitle}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <div className="grid gap-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Featured Body</label>
          <textarea
            name="featuredBody"
            defaultValue={home.featuredBody}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          Save Changes
        </button>
      </form>
    </div>
  );
}
