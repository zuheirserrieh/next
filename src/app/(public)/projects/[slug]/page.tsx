import Image from "next/image";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { submitProjectInquiryAction } from "@/lib/actions";

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const db = await getDb();
  const project = db.projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <p className="section-title">Project</p>
          <h1 className="text-4xl text-slate-950">{project.title}</h1>
          <p className="text-lg text-slate-600">{project.description}</p>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-slate-500">
            <span>{project.location}</span>
            <span>{project.status}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.details.map((detail) => (
              <div key={detail.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{detail.label}</p>
                <p className="text-lg text-slate-900">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel space-y-4 p-6">
          <p className="section-title">Register Interest</p>
          <p className="text-sm text-slate-600">
            Submit your interest and our advisory team will share leasing packages and timelines.
          </p>
          <form action={submitProjectInquiryAction} className="space-y-4">
            <input type="hidden" name="projectId" value={project.id} />
            <div className="grid gap-3">
              <input
                name="name"
                required
                placeholder="Full name"
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
              />
              <input
                name="phone"
                placeholder="Phone"
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
              />
              <textarea
                name="message"
                required
                placeholder="Tell us what you are looking for"
                className="min-h-[120px] w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm"
              />
            </div>
            <button className="w-full rounded-full bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              Submit Interest
            </button>
          </form>
        </div>
      </section>

      <section className="space-y-4">
        <p className="section-title">Gallery</p>
        <div className="grid gap-4 md:grid-cols-3">
          {project.gallery.map((image) => (
            <Image
              key={image}
              src={image}
              alt={project.title}
              width={1200}
              height={800}
              className="h-48 w-full rounded-3xl object-cover"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
