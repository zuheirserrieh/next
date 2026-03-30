import { getDb } from "@/lib/db";

export default async function ServicesPage() {
  const db = await getDb();
  const intro = db.pages.services;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="space-y-4">
        <p className="section-title">Services</p>
        <h1 className="text-4xl text-slate-950">{intro.title}</h1>
        <p className="text-lg text-slate-600">{intro.body}</p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {db.services.map((service) => (
          <article key={service.id} className="glass-panel h-full space-y-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {service.icon.slice(0, 2)}
            </div>
            <h3 className="text-xl text-slate-900">{service.title}</h3>
            <p className="text-sm text-slate-600">{service.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
