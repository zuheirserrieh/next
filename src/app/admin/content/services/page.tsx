import { requirePermission } from "@/lib/auth";
import { deleteServiceAction, saveServiceAction, updateServicesIntroAction } from "@/lib/actions";

export default async function AdminServicesContentPage() {
  const { db, allowed } = await requirePermission("services");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to edit Services content.</div>;
  }

  const servicesPage = db.pages.services;

  return (
    <div className="space-y-8">
      <div>
        <p className="section-title">Services</p>
        <h1 className="text-3xl text-slate-950">Edit services content</h1>
      </div>

      <form action={updateServicesIntroAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Title</label>
          <input
            name="title"
            defaultValue={servicesPage.title}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Body</label>
          <textarea
            name="body"
            defaultValue={servicesPage.body}
            className="min-h-[100px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          Save Intro
        </button>
      </form>

      <div className="space-y-4">
        <h2 className="text-xl text-slate-900">Service Cards</h2>
        <div className="space-y-4">
          {db.services.map((service) => (
            <div key={service.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
              <form action={saveServiceAction} className="grid gap-4 md:grid-cols-4">
                <input type="hidden" name="id" value={service.id} />
                <input
                  name="title"
                  defaultValue={service.title}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
                />
                <input
                  name="icon"
                  defaultValue={service.icon}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
                />
                <input
                  name="description"
                  defaultValue={service.description}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm md:col-span-2"
                />
                <button className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  Update
                </button>
              </form>
              <form action={deleteServiceAction} className="mt-3">
                <input type="hidden" name="id" value={service.id} />
                <button className="text-xs uppercase tracking-[0.3em] text-red-500">Delete</button>
              </form>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-6">
        <h2 className="text-lg text-slate-900">Add new service</h2>
        <form action={saveServiceAction} className="mt-4 grid gap-4 md:grid-cols-4">
          <input name="title" placeholder="Service title" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm" />
          <input name="icon" placeholder="Icon label" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm" />
          <input
            name="description"
            placeholder="Short description"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm md:col-span-2"
          />
          <button className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
            Add Service
          </button>
        </form>
      </div>
    </div>
  );
}
