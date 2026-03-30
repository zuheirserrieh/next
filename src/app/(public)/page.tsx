import Image from "next/image";
import Link from "next/link";
import { getDb } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function HomePage() {
  const db = await getDb();
  const { home } = db.pages;
  const projects = db.projects.slice(0, 3);
  const blogPosts = db.blog.slice(0, 2);

  return (
    <div className="space-y-20 pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-stone via-white to-sand">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-copper/10 blur-3xl" />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="section-title">Luxury Development Advisory</p>
            <h1 className="text-4xl leading-tight text-slate-950 md:text-5xl">
              {home.heroTitle.split("\n").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="text-lg text-slate-600">{home.heroSubtitle}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={home.heroCtaLink}
                className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white"
              >
                {home.heroCta}
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-900"
              >
                Schedule a Call
              </Link>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{home.heroNote}</p>
          </div>
          <div className="glass-panel relative flex h-full flex-col justify-between gap-6 p-6">
            <div className="space-y-2">
              <p className="section-title">Studio Snapshot</p>
              <p className="text-sm text-slate-600">
                We work closely with owners, investment partners, and local teams to move projects from early concept
                to a market-ready launch.
              </p>
            </div>
            <div className="grid gap-4">
              {home.metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">{metric.label}</span>
                  <span className="text-lg font-semibold text-slate-900">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <p className="section-title">Our Method</p>
            <h2 className="text-3xl text-slate-950">{home.featuredTitle}</h2>
            <p className="text-slate-600">{home.featuredBody}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 p-8 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Signature Services</p>
            <ul className="mt-6 space-y-4 text-sm">
              {db.services.map((service) => (
                <li key={service.id} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                  <div>
                    <p className="font-semibold">{service.title}</p>
                    <p className="text-slate-300">{service.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-title">Featured Projects</p>
            <h2 className="text-3xl text-slate-950">Selected work across housing and mixed-use</h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-copper">
            View all projects
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id} className="glass-panel flex h-full flex-col overflow-hidden">
              <Image
                src={project.coverImage}
                alt={project.title}
                width={1200}
                height={800}
                className="h-40 w-full object-cover"
              />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{project.location}</p>
                <h3 className="text-xl text-slate-900">{project.title}</h3>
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
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <p className="section-title">Insights</p>
            <h2 className="text-3xl text-slate-950">Notes from the field</h2>
            <p className="text-slate-600">Short essays on development, leasing, and project positioning.</p>
            <Link href="/blog" className="text-sm font-semibold text-copper">
              Read the journal
            </Link>
          </div>
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <article key={post.id} className="glass-panel flex items-center gap-4 p-4">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={320}
                  height={320}
                  className="h-20 w-20 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{formatDate(post.publishedAt)}</p>
                  <h3 className="text-lg text-slate-900">{post.title}</h3>
                  <p className="text-sm text-slate-600">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="text-xs font-semibold text-copper">
                    Read article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6">
        <div className="rounded-3xl bg-slate-900 px-10 py-12 text-white">
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="section-title text-amber-200">Next Step</p>
              <h2 className="text-3xl">Planning a project that needs sharper positioning?</h2>
              <p className="mt-4 text-slate-300">
                Share the site, timeline, and commercial goals. We will respond with a practical next-step
                recommendation.
              </p>
            </div>
            <div className="flex items-center justify-start md:justify-end">
              <Link
                href="/contact"
                className="rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-900"
              >
                Contact the Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
