import { getDb } from "@/lib/db";

export default async function AboutPage() {
  const db = await getDb();
  const about = db.pages.about;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 px-6 py-16">
      <section className="space-y-4">
        <p className="section-title">About</p>
        <h1 className="text-4xl text-slate-950">{about.title}</h1>
        <p className="text-lg text-slate-600">{about.body}</p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {about.highlights?.map((item) => (
          <div key={item.title} className="glass-panel h-full space-y-3 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Focus</p>
            <h3 className="text-xl text-slate-900">{item.title}</h3>
            <p className="text-sm text-slate-600">{item.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
