import { requirePermission } from "@/lib/auth";
import { updateContactAction } from "@/lib/actions";

export default async function AdminContactContentPage() {
  const { db, allowed } = await requirePermission("contact");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to edit Contact content.</div>;
  }

  const contact = db.pages.contact;

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">Contact</p>
        <h1 className="text-3xl text-slate-950">Edit contact page</h1>
      </div>
      <form action={updateContactAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Title</label>
          <input
            name="title"
            defaultValue={contact.title}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Body</label>
          <textarea
            name="body"
            defaultValue={contact.body}
            className="min-h-[100px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Email</label>
            <input
              name="email"
              defaultValue={contact.email}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Phone</label>
            <input
              name="phone"
              defaultValue={contact.phone}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Address</label>
          <textarea
            name="address"
            defaultValue={contact.address}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          Save Contact Details
        </button>
      </form>
    </div>
  );
}
