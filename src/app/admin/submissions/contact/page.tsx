import { requirePermission } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";

export default async function AdminContactSubmissionsPage() {
  const { db, allowed } = await requirePermission("submissions");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to view submissions.</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">Submissions</p>
        <h1 className="text-3xl text-slate-950">Contact messages</h1>
      </div>
      <div className="space-y-4">
        {db.contactSubmissions.map((item) => (
          <div key={item.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.email}</p>
              </div>
              <p className="text-xs text-slate-400">{formatDateTime(item.createdAt)}</p>
            </div>
            <p className="mt-3 text-sm text-slate-600">Subject: {item.subject}</p>
            <p className="mt-2 text-sm text-slate-600">{item.message}</p>
          </div>
        ))}
        {db.contactSubmissions.length === 0 && <p className="text-sm text-slate-600">No submissions yet.</p>}
      </div>
    </div>
  );
}
