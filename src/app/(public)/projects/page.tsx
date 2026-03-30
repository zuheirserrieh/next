import Image from "next/image";
import Link from "next/link";
import { getDb } from "@/lib/db";

export default async function ProjectsPage() {
  const db = await getDb();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="space-y-4">
        <p className="section-title">Projects</p>
        <h1 className="text-4xl text-slate-950">Signature developments</h1>
        <p className="text-lg text-slate-600">
          A selection of mixed-use, waterfront, and adaptive reuse projects guided by Zuheir.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {db.projects.map((project) => (
          <article key={project.id} className="glass-panel flex h-full flex-col overflow-hidden">
            <Image
              src={project.coverImage}
              alt={project.title}
              width={1200}
              height={800}
              className="h-44 w-full object-cover"
            />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{project.location}</p>
              <h2 className="text-2xl text-slate-900">{project.title}</h2>
              <p className="text-sm text-slate-600">{project.summary}</p>
              <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
                <span>{project.status}</span>
                <Link href={`/projects/${project.slug}`} className="text-copper">
                  View details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}


